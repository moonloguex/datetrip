'use strict';
window.DateTripMaps=(()=>{
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const modes={'도보':'walk','자전거':'bicycle','대중교통':'traffic','자동차':'car','택시':'car'};
 let sdk;
 // Keep the number of active route lookups bounded even for eight-stop courses.
 const pendingRoutes=new Map(),waiting=[];
 let running=0;
 function drain(){
   while(running<3&&waiting.length){
     const job=waiting.shift();
     running++;
     job().finally(()=>{running--;drain()});
   }
 }
 function routeFor(params,el){
   const key=new URLSearchParams(params).toString();
   const existing=pendingRoutes.get(key);
   if(existing){existing.panels.add(el);return existing.promise}
   const panels=new Set([el]);
   const promise=new Promise((resolve,reject)=>{
     waiting.push(async()=>{
       try{
         if(!Array.from(panels).some(panel=>panel.isConnected))throw Error('화면이 바뀌었어요.');
         resolve(await api('/api/route',params));
       }catch(error){reject(error)}
       finally{pendingRoutes.delete(key)}
     });
   });
   pendingRoutes.set(key,{promise,panels});
   drain();
   return promise;
 }
 async function api(path,params={}){
  if(location.protocol==='file:')throw Error('경로 지도는 서버에서 실행한 데이트립에서 볼 수 있어요.');
  let r;
  try{r=await fetch(path+'?'+new URLSearchParams(params),{signal:AbortSignal.timeout(15000)})}
  catch(error){throw Error(error.name==='TimeoutError'?'지도 응답이 늦어지고 있어요. 다시 시도해 주세요.':'네트워크 연결을 확인하고 다시 시도해 주세요.')}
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
   return `<section class="course-map" aria-labelledby="course-map-title">
    <div class="map-heading"><h2 id="course-map-title" tabindex="-1">한눈에 보는 전체 코스</h2><button data-jump="timeline-title">방문 순서로</button></div>
    <ol class="map-itinerary">${c.stops.map((s,i)=>`<li><strong>${i+1}. ${escape(s.name)}</strong>${i<c.stops.length-1?`<span>→ ${escape(c.legs?.[i]?.mode||'미정')}</span>`:''}</li>`).join('')}</ol>
    <p class="map-status note" role="status">전체 코스 경로를 불러오고 있어요…</p>
    <div class="route-map-canvas" role="group" aria-label="방문 순서와 구간별 경로 지도" hidden></div><ol class="map-directions"></ol>
    <button class="button outline" data-retry hidden>경로 다시 불러오기</button>
    <button class="button outline" data-jump="course-title">코스 개요로 돌아가기</button>
   </section>`;
 }
 async function choose(container,query,onSelect,fallback){
  const token=Symbol();container.searchToken=token;
  const active=()=>container.isConnected&&container.searchToken===token;
  container.textContent='장소를 찾고 있어요…';
  try{
   let {places}=await api('/api/places',{q:query});
   if(!active())return;
   if(!places.length&&fallback&&fallback!==query){
    ({places}=await api('/api/places',{q:fallback}));
    if(!active())return;
   }
   if(!places.length){container.textContent='검색 결과가 없어요. 장소 이름을 조금 더 구체적으로 입력해 주세요.';return}
   container.innerHTML=`<p>주소를 확인하고 장소를 선택해 주세요.</p>${places.map((p,i)=>`<button type="button" data-place="${i}"><strong>${escape(p.name)}</strong><span>${escape(p.address)}</span></button>`).join('')}`;
   container.querySelectorAll('button').forEach((button,i)=>button.addEventListener('click',()=>{
    if(active())onSelect(places[i]);
   }));
  }catch(e){if(active())container.textContent=e.message}
 }
 async function mount(c,editable=false){
  const el=document.querySelector('.course-map');if(!el)return;
  const status=el.querySelector('.map-status'),canvas=el.querySelector('.route-map-canvas'),list=el.querySelector('.map-directions');
  const retry=el.querySelector('[data-retry]');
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
   const results=[];
   async function drawRoutes(){
   if(retry)retry.hidden=true;
   await Promise.all(c.stops.slice(0,-1).map(async(_,i)=>{
    const previous=results[i];
    if(previous?.data&&!previous.retry)return;
    const mode=c.legs?.[i]?.mode,code=modes[mode];
    if(!places[i]||!places[i+1])return results[i]={error:'위치 미등록'};
    if(!code)return results[i]={error:'이동 수단 미정'};
    try{
      const data=await routeFor({mode:code,from:[places[i].x,places[i].y].join(','),to:[places[i+1].x,places[i+1].y].join(',')},el);
      if(!el.isConnected)return;
      previous?.lines?.forEach(line=>line.setMap(null));
      results[i]={data,retry:!!data.missingWalks?.length};
    }catch(e){results[i]=previous?.data?previous:{error:e.message,retry:true}}
   }));if(!el.isConnected)return;
   list.replaceChildren?.();
   let minutes=0,distance=0,failed=0,partial=0;
   results.forEach((r,i)=>{
    const li=document.createElement('li');li.style.borderLeftColor=colors[i];
    const label=`${i+1} → ${i+2} · ${c.legs?.[i]?.mode||'미정'}`;
    if(r.error){failed++;li.textContent=label+' · '+r.error;list.append(li);return}
    const d=r.data;minutes+=Math.max(1,Math.ceil(d.seconds/60));distance+=d.distance;
    const summary=el.closest?.('.subpage')?.querySelector('[data-travel-summary="'+i+'"]');
    if(summary)summary.textContent='다음 장소까지 · '+c.legs[i].mode+' · 약 '+Math.max(1,Math.ceil(d.seconds/60))+'분 · 지도 기준';
    if(!r.lines)r.lines=d.segments.map(s=>{
      const path=s.points.map(p=>new k.LatLng(p[1],p[0]));
      path.forEach(p=>bounds.extend(p));
      return new k.Polyline({map,path,strokeWeight:5,strokeColor:colors[i],strokeOpacity:.9,strokeStyle:s.type==='WALKING'?'shortdash':'solid'});
    });
    li.textContent=label+` · 약 ${Math.max(1,Math.ceil(d.seconds/60))}분 · ${(d.distance/1000).toFixed(1)}km`+(c.legs[i].mode==='택시'?' (자동차 경로)':'');
    if(c.legs[i].mode==='대중교통'&&d.segments.some(s=>s.type==='WALKING'))li.textContent+=' · 점선은 도보';
    if(d.missingWalks?.length){
      partial++;
      const note=d.missingWalks.join('·')+' 도보 경로 미표시';
      li.textContent+=' · '+note;
      if(summary)summary.textContent+=' · '+note;
    }
    list.append(li);
   });map.setBounds(bounds,55,55,55,55);
   status.textContent=failed?missingNote+(missingNote?' ':'')+`전체 ${results.length}개 구간 중 ${failed}개 구간의 경로를 표시하지 못했어요. 아래 구간 안내를 확인해주세요.`:`총 이동 약 ${minutes}분 · ${(distance/1000).toFixed(1)}km · 머무는 시간 제외, 조회 시점 기준`;
   if(partial)status.textContent+=' · 일부 도보 경로를 표시하지 못했어요. 아래 구간 안내를 확인해 주세요.';
   if(retry&&results.some(r=>r.retry)){
     retry.hidden=false;
     retry.onclick=()=>{status.textContent='실패한 구간을 다시 조회하고 있어요…';return drawRoutes()};
   }
   }
   await drawRoutes();
   if(!el.isConnected)return;
   const observer=new ResizeObserver(()=>{if(!el.isConnected){observer.disconnect();return}map.relayout();map.setBounds(bounds,55,55,55,55)});observer.observe(canvas);
  }catch(e){
    if(!el.isConnected)return;
    status.textContent=e.message;
    if(retry&&location.protocol!=='file:'){
      retry.hidden=false;
      retry.onclick=()=>{el.outerHTML=block(c);mount(c,editable)};
    }
  }
 }
 return {block,mount,choose};
})();
