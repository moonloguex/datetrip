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
export async function routeAPI(url, env, fetcher=fetch) {
 const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
 if(url.pathname==='/api/map-config')return json({enabled:!!(env.KAKAO_REST_API_KEY&&env.KAKAO_JAVASCRIPT_KEY),javascriptKey:env.KAKAO_JAVASCRIPT_KEY||''});
 if(!['/api/places','/api/route'].includes(url.pathname))return json({error:'Not found'},404);
 if(!env.KAKAO_REST_API_KEY)return json({error:'지도 연결 설정이 아직 완료되지 않았어요.'},503);
 let upstream;
 if(url.pathname==='/api/places'){
  const q=url.searchParams.get('q')?.trim();if(!q||q.length>100)return json({error:'장소 이름을 입력해주세요.'},400);
  upstream=new URL('https://dapi.kakao.com/v2/local/search/keyword.json');upstream.search=new URLSearchParams({query:q,size:'5'});
 }else{
  const m=url.searchParams.get('mode');if(!['walk','bicycle','traffic','car'].includes(m))return json({error:'이동 수단을 선택해주세요.'},400);
  const from=url.searchParams.get('from')?.split(',').map(Number),to=url.searchParams.get('to')?.split(',').map(Number);
  if(!point(from)||!point(to))return json({error:'출발지와 도착지 위치를 선택해주세요.'},400);
  upstream=new URL(m==='car'?'https://apis-navi.kakaomobility.com/v1/directions':`https://dapi.kakao.com/v2/routing/${m==='traffic'?'publictraffic':m}`);
  upstream.search=new URLSearchParams(m==='car'?{origin:from.join(','),destination:to.join(','),summary:'false'}:{start_x:from[0],start_y:from[1],end_x:to[0],end_y:to[1],input_coord:'WGS84',output_coord:'WGS84'});
 }
 try{
  const r=await fetcher(upstream,{headers:{Authorization:`KakaoAK ${env.KAKAO_REST_API_KEY}`},signal:AbortSignal.timeout(12000)});
  if(!r.ok)return json({error:r.status===429?'지도 요청이 많아요. 잠시 후 다시 시도해주세요.':[401,403].includes(r.status)?'카카오 앱 키 또는 지도·길찾기 API 사용 권한을 확인해주세요.':'지도 서비스에 연결하지 못했어요.'},502);
  const data=await r.json();
  if(url.pathname==='/api/places')return json({places:(data.documents||[]).map(p=>({id:p.id,name:p.place_name,address:p.road_address_name||p.address_name,x:Number(p.x),y:Number(p.y)})).filter(p=>point([p.x,p.y]))});
  return json(normalizeRoute(data,url.searchParams.get('mode')));
 }catch(e){return json({error:e.name==='TimeoutError'?'지도 응답이 늦어지고 있어요. 다시 시도해주세요.':e.message.startsWith('선택한')||e.message.startsWith('경로')?e.message:'지도 서비스에 연결하지 못했어요.'},502)}
}
