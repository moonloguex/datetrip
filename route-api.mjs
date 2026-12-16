// Kakao REST credentials stay on the server; never include them in static exports.
export const modeCode = mode => ({'도보':'walk','자전거':'bicycle','대중교통':'traffic','자동차':'car','택시':'car'})[mode];
const point = p => Array.isArray(p) && p.length===2 && p.every(Number.isFinite) && Math.abs(p[0])<=180 && Math.abs(p[1])<=90;
export function normalizeRoute(data, mode) {
 let distance,seconds,segments;
 if(mode==='car') {
  const r=data.routes?.find(r=>r.result_code===0);if(!r)throw Error('선택한 교통수단의 경로를 찾지 못했어요.');
  distance=r.summary.distance;seconds=r.summary.duration;
  segments=r.sections.flatMap(s=>s.roads.map(road=>({type:'CAR',points:Array.from({length:Math.floor(road.vertexes.length/2)},(_,i)=>road.vertexes.slice(i*2,i*2+2))})));
 } else {
  if(data.status!=='OK')throw Error('선택한 교통수단의 경로를 찾지 못했어요.');
  const r=mode==='traffic'?data.routes?.[0]:data.route;if(!r)throw Error('경로가 없습니다.');
  distance=r.properties.totalDistance;seconds=r.properties.totalTime;
  const steps=mode==='traffic'?r.steps:r.legs.flatMap(l=>l.steps);
  segments=steps.map(s=>({type:s.properties.type||mode,guidance:s.properties.guidance||'',points:s.path?.points||[]}));
 }
 segments=segments.filter(s=>s.points.length>1 && s.points.every(point));
 if(!segments.length||!Number.isFinite(distance)||!Number.isFinite(seconds))throw Error('경로 좌표를 불러오지 못했어요.');
 return {distance,seconds,segments};
}
function directionsURL(mode,from,to){
  const driving=mode==='car';
  const api=mode==='traffic'?'publictraffic':mode;
  const url=new URL(driving?'https://apis-navi.kakaomobility.com/v1/directions':'https://dapi.kakao.com/v2/routing/'+api);
  url.search=new URLSearchParams(driving?{origin:from.join(','),destination:to.join(','),summary:'false'}:{
    start_x:from[0],start_y:from[1],end_x:to[0],end_y:to[1],input_coord:'WGS84',output_coord:'WGS84'
  });
  return url;
}
// Nearby route endpoints can be snapped to opposite sides of a street or an entrance.
function gapMeters(a,b){
  const x=(a[0]-b[0])*Math.cos((a[1]+b[1])*Math.PI/360);
  return Math.hypot(x,a[1]-b[1])*111200;
}
async function connectTransit(route,from,to,request){
  const segments=route.segments,between=[],missing=new Set();
  const tolerance=45;
  let remaining=4;
  const gaps=Array.from({length:segments.length+1},(_,i)=>i);
  // Reserve the first two requests for boarding and alighting.
  await Promise.all([0,segments.length,...gaps.slice(1,-1)].map(async i=>{
    const start=i?segments[i-1].points.at(-1):from;
    const end=i<segments.length?segments[i].points[0]:to;
    const distance=gapMeters(start,end);
    if(distance<=tolerance)return;
    const label=!i?'승차 전':i===segments.length?'하차 후':'환승';
    if(distance>2000||remaining<=0){missing.add(label);return}
    remaining--;
    try{
      const response=await request(directionsURL('walk',start,end));
      if(!response.ok){missing.add(label);return}
      const walk=normalizeRoute(await response.json(),'walk').segments;
      const connected=walk.every((leg,j)=>gapMeters(j?walk[j-1].points.at(-1):start,leg.points[0])<=tolerance);
      if(!connected||gapMeters(walk.at(-1).points.at(-1),end)>tolerance){missing.add(label);return}
      between[i]=walk.map(s=>({...s,type:'WALKING'}));
    }catch{missing.add(label)}
  }));
  // Public transport totals already include walking. Only supplement the geometry.
  route.segments=gaps.flatMap(i=>[...(between[i]||[]),...(segments[i]?[segments[i]]:[])]);
  if(missing.size)route.missingWalks=['승차 전','환승','하차 후'].filter(x=>missing.has(x));
  return route;
}

export async function routeAPI(url, env, fetcher=fetch) {
 const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
 if(url.pathname==='/api/map-config')return json({enabled:!!(env.KAKAO_REST_API_KEY&&env.KAKAO_JAVASCRIPT_KEY),javascriptKey:env.KAKAO_JAVASCRIPT_KEY||''});
 if(!['/api/places','/api/route'].includes(url.pathname))return json({error:'Not found'},404);
 if(!env.KAKAO_REST_API_KEY)return json({error:'지도 연결 설정이 아직 완료되지 않았어요.'},503);
 let upstream,from,to;
 if(url.pathname==='/api/places'){
  const q=url.searchParams.get('q')?.trim();if(!q||q.length>100)return json({error:'장소 이름을 입력해주세요.'},400);
  upstream=new URL('https://dapi.kakao.com/v2/local/search/keyword.json');upstream.search=new URLSearchParams({query:q,size:'5'});
 }else{
  const m=url.searchParams.get('mode');if(!['walk','bicycle','traffic','car'].includes(m))return json({error:'이동 수단을 선택해주세요.'},400);
  const coords=name=>url.searchParams.get(name)?.split(',').map(v=>v.trim()?Number(v):NaN);
  from=coords('from');
  to=coords('to');
  if(!point(from)||!point(to))return json({error:'출발지와 도착지 위치를 선택해주세요.'},400);
  upstream=directionsURL(m,from,to);
 }
 try{
  const signal=AbortSignal.timeout(12000);
  const request=target=>fetcher(target,{headers:{Authorization:`KakaoAK ${env.KAKAO_REST_API_KEY}`},signal});
  const r=await request(upstream);
  if(r.status===429)return json({error:'지도 요청이 많아요. 잠시 후 다시 시도해 주세요.'},429);
  if(!r.ok)return json({error:[401,403].includes(r.status)?'카카오 앱 키 또는 지도·길찾기 API 사용 권한을 확인해주세요.':'지도 서비스에 연결하지 못했어요.'},502);
  const data=await r.json();
  if(url.pathname==='/api/places')return json({places:(data.documents||[]).map(p=>({id:p.id,name:p.place_name,address:p.road_address_name||p.address_name,x:Number(p.x),y:Number(p.y)})).filter(p=>point([p.x,p.y]))});
  const mode=url.searchParams.get('mode'),route=normalizeRoute(data,mode);
  return json(mode==='traffic'?await connectTransit(route,from,to,request):route);
 }catch(e){return json({error:e.name==='TimeoutError'?'지도 응답이 늦어지고 있어요. 다시 시도해주세요.':e.message.startsWith('선택한')||e.message.startsWith('경로')?e.message:'지도 서비스에 연결하지 못했어요.'},502)}
}
