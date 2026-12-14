'use strict';
window.DateTripMaps=(()=>{
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const modes={'도보':'walk','자전거':'bicycle','대중교통':'traffic','자동차':'car','택시':'car'};
 let sdk;
 async function api(path,params={}){
  if(location.protocol==='file:')throw Error('경로 지도는 서버에서 실행한 데이트립에서 볼 수 있어요.');
  const r=await fetch(path+'?'+new URLSearchParams(params),{signal:AbortSignal.timeout(15000)});
  let d;try{d=await r.json()}catch{throw Error('지도 연결 설정이 아직 완료되지 않았어요.')}
  if(!r.ok)throw Error(d.error||'지도를 불러오지 못했어요.');return d;
 }
 function loadSDK(){
  if(sdk)return sdk;
  sdk=(async()=>{
   const c=await api('/api/map-config');if(!c.enabled)throw Error('지도 연결 설정이 아직 완료되지 않았어요.');
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script');const timer=setTimeout(()=>reject(Error('지도 로딩 시간이 초과됐어요.')),15000);
    script.src='https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey='+encodeURIComponent(c.javascriptKey);
    script.onload=()=>{if(!window.kakao?.maps){clearTimeout(timer);reject(Error('카카오 지도 키와 등록 도메인을 확인해주세요.'));return}window.kakao.maps.load(()=>{clearTimeout(timer);resolve()})};
    script.onerror=()=>{clearTimeout(timer);reject(Error('카카오 지도를 불러오지 못했어요.'))};document.head.append(script);
   });return window.kakao.maps;
  })().catch(e=>{sdk=null;throw e});return sdk;
 }
 function block(c){
  return `<section class="course-map" aria-labelledby="course-map-title"><h2 id="course-map-title">한눈에 보는 전체 코스</h2><p class="note">등록한 순서와 구간별 이동 수단으로 이어지는 경로예요. 번호는 방문 순서입니다.</p><ol class="map-itinerary">${c.stops.map((s,i)=>`<li><strong>${i+1}. ${escape(s.name)}</strong>${i<c.stops.length-1?`<span>→ ${escape(c.legs?.[i]?.mode||'미정')}</span>`:''}</li>`).join('')}</ol><p class="map-status note" role="status">전체 코스 경로를 불러오고 있어요…</p><div class="route-map-canvas" hidden></div><ol class="map-directions"></ol></section>`;
 }
 async function choose(container,query,onSelect){
  const token=Symbol();container.searchToken=token;
  container.textContent='장소를 찾고 있어요…';
  try{
   const {places}=await api('/api/places',{q:query});if(!container.isConnected||container.searchToken!==token)return;
   container.innerHTML='<label>정확한 장소 선택<select><option value="">주소를 확인하고 선택해주세요</option>'+places.map((p,i)=>`<option value="${i}">${escape(p.name)} · ${escape(p.address)}</option>`).join('')+'</select></label>';
   if(!places.length){container.textContent='검색 결과가 없어요. 장소 이름을 구체적으로 입력해주세요.';return}
   container.querySelector('select').addEventListener('change',e=>{onSelect(e.target.value===''?null:places[Number(e.target.value)])});
  }catch(e){if(container.isConnected&&container.searchToken===token)container.textContent=e.message}
 }
 async function mount(c,editable=false){
  const el=document.querySelector('.course-map');if(!el)return;
  const status=el.querySelector('.map-status'),canvas=el.querySelector('.route-map-canvas'),list=el.querySelector('.map-directions');
  const colors=['#234f3f','#b55c32','#3e65a0','#9060a3','#947328','#267b81','#a64260'];
  try{
   const places=c.stops.map(s=>s.location);
   const missing=c.stops.filter((s,i)=>!places[i]);
   const missingNote=missing.length?'위치 미등록 · '+missing.map(s=>s.name).join(', ')+(editable?'. 코스 수정에서 위치를 선택해주세요.':'. 등록된 위치만 표시할 수 있어요.'):'';
   const first=places.find(Boolean);
   if(!first){status.textContent=editable?missingNote:'이 코스에는 등록된 위치가 없어요. 각 장소의 지도 검색을 이용해주세요.';return}
   const k=await loadSDK();if(!el.isConnected)return;
   canvas.hidden=false;
   const map=new k.Map(canvas,{center:new k.LatLng(first.y,first.x),level:5}),bounds=new k.LatLngBounds();
   places.forEach((p,i)=>{if(!p)return;const position=new k.LatLng(p.y,p.x);bounds.extend(position);new k.CustomOverlay({map,position,yAnchor:1,content:`<div class="map-stop-label"><b>${i+1}</b><span>${escape(c.stops[i].name)}</span></div>`})});map.setBounds(bounds);
   const results=await Promise.all(c.stops.slice(0,-1).map(async(_,i)=>{
    const mode=c.legs?.[i]?.mode,code=modes[mode];
    if(!places[i]||!places[i+1])return {error:'위치 미등록'};
    if(!code)return {error:'이동 수단 미정'};
    try{return {data:await api('/api/route',{mode:code,from:[places[i].x,places[i].y].join(','),to:[places[i+1].x,places[i+1].y].join(',')})}}catch(e){return {error:e.message}}
   }));if(!el.isConnected)return;
   let seconds=0,distance=0,failed=0;
   results.forEach((r,i)=>{
    const li=document.createElement('li');li.style.borderLeftColor=colors[i];
    const label=`${i+1} → ${i+2} · ${c.legs?.[i]?.mode||'미정'}`;
    if(r.error){failed++;li.textContent=label+' · '+r.error;list.append(li);return}
    const d=r.data;seconds+=d.seconds;distance+=d.distance;
    const summary=el.closest?.('.subpage')?.querySelector('[data-travel-summary="'+i+'"]');
    if(summary)summary.textContent='다음 장소까지 · '+c.legs[i].mode+' · 약 '+Math.max(1,Math.ceil(d.seconds/60))+'분 · 지도 기준';
    d.segments.forEach(s=>{const path=s.points.map(p=>new k.LatLng(p[1],p[0]));path.forEach(p=>bounds.extend(p));new k.Polyline({map,path,strokeWeight:5,strokeColor:colors[i],strokeOpacity:.9,strokeStyle:s.type==='WALKING'?'shortdash':'solid'})});
    li.textContent=label+` · 약 ${Math.max(1,Math.ceil(d.seconds/60))}분 · ${(d.distance/1000).toFixed(1)}km`+(c.legs[i].mode==='택시'?' (자동차 경로)':'');list.append(li);
   });map.setBounds(bounds,55,55,55,55);
   status.textContent=failed?missingNote+(missingNote?' ':'')+`전체 ${results.length}개 구간 중 ${failed}개 구간의 경로를 표시하지 못했어요. 아래 구간 안내를 확인해주세요.`:`총 이동 약 ${Math.ceil(seconds/60)}분 · ${(distance/1000).toFixed(1)}km · 머무는 시간 제외, 조회 시점 기준`;
   const observer=new ResizeObserver(()=>{if(!el.isConnected){observer.disconnect();return}map.relayout();map.setBounds(bounds,55,55,55,55)});observer.observe(canvas);
  }catch(e){if(el.isConnected)status.textContent=e.message}
 }
 return {block,mount,choose};
})();
