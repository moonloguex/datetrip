
'use strict';
const betaRequest=(path,body,method=body?'POST':'GET')=>libraryRequest('/beta/'+path,method,body);
const betaLabels={places:'저장한 장소',settings:'계정 설정',help:'문의·신고',privacy:'개인정보 처리방침',terms:'이용약관',manage:'운영 관리'};
const betaButton=(action,text,primary=false)=>`<button type="button" data-beta="${action}" class="button ${primary?'primary':'outline'} small">${esc(text)}</button>`;
const betaState={profile:{},places:[],support:[],admin:false};
const betaGuide={
 terms:`<p>비공개 베타 · 2026년 12월 21일 시행</p>
 <h2>이용 범위</h2><p>초대된 사용자가 데이트립에서 코스를 발견하고 여행을 계획할 수 있어요. 현재 이용료는 없으며 예약 탭은 직접 기록하는 메모장입니다. 결제나 실제 예약은 진행되지 않습니다.</p>
 <h2>사진과 글</h2><p>직접 만들었거나 이용 권한을 가진 자료만 올려 주세요. 타인의 얼굴, 주소, 연락처, 저작물을 허락 없이 공유하거나 불법 콘텐츠를 등록하는 행위, 자동 대량 요청은 금지합니다. 권리는 작성자에게 있으며 서비스는 보관과 요청한 공유를 위해 자료를 처리합니다.</p>
 <h2>공유와 신고</h2><p>공유받은 사람은 사본을 보관할 수 있습니다. 공유를 중지해도 이미 보관한 사본은 삭제되지 않습니다. 권리 침해가 의심되면 문의함으로 알려 주세요. 확인을 위해 공유나 이용을 제한할 수 있습니다.</p>
 <h2>일정과 서비스 변경</h2><p>이동 시간은 예상치이며 영업 여부와 실제 교통 상황은 방문 전에 확인하세요. 베타 기간 중 기능이 변경되거나 점검이 있을 수 있습니다. 중요한 기록은 계정 설정에서 백업하세요. 탈퇴 시 데이트립에 저장한 기록을 삭제합니다.</p>`,
 privacy:`<p>비공개 베타 · 2026년 12월 21일 시행</p>
 <h2>어떤 정보를 사용하나요?</h2><p>ChatGPT 로그인 시 사이트 전용 식별자와 이메일을 받아 계정을 구분하고 로그인 상태와 운영 권한을 확인합니다. 기록은 식별자를 변환한 값으로 구분합니다. 닉네임, 코스와 사진, 위치·장소, 여행 일정, 예약 메모와 지출, 준비물, 문의 내용은 입력한 경우에만 저장합니다. 결제 수단, 여권이나 인증 정보는 입력하지 마세요.</p>
 <h2>처리와 공유</h2><p>ChatGPT Sites와 Cloudflare의 데이터베이스 및 파일 저장소를 사용합니다. 국내 검색어와 경로 좌표는 지도 제공을 위해 카카오 또는 카카오모빌리티로 전송됩니다. 외부 지도 링크를 열면 해당 서비스로 장소명 또는 주소가 전달됩니다. 여행은 비공개이며 코스 공유 시 장소, 주소, 소개와 활동을 포함합니다. 사진과 장소 메모는 선택 사항입니다.</p>
 <h2>보관 및 삭제</h2><p>계정 기록은 항목 삭제 또는 탈퇴까지 유지합니다. 문의는 답변을 위해 운영자가 확인하며 문의함에서 지울 수 있습니다. 사진 삭제가 지연되면 접근을 먼저 차단한 뒤 다시 처리합니다. 비회원 코스와 북마크는 해당 브라우저에, 작성 중 초안은 해당 탭에 남을 수 있습니다. 공용 기기에서는 브라우저의 사이트 데이터를 삭제하세요.</p>
 <h2>통계와 운영 기록</h2><p>선택 동의한 경우에만 코스 열람·저장, 검색 결과 유무, 여행 생성 등 행동을 날짜와 종류별 건수로 집계합니다. 검색어, 주소, 계정과 메모는 행동 통계에 담지 않습니다. 동의를 철회하면 이후 참여가 중단됩니다. 기존 합계에는 개인 구분이 없습니다. 장애 집계와 과도한 요청 방지용 임시 카운터는 별도로 사용합니다.</p>
 <h2>열람·정정·삭제 요청</h2><p>계정 설정에서 기록을 내보내거나 탈퇴하고, 각 화면에서 항목을 수정·삭제할 수 있습니다. 추가 요청은 데이트립 운영자에게 문의함으로 보내 주세요. 외부 공개 전 운영 주체, 위탁 및 국외 처리 세부 사항과 인프라 로그 보관 기간을 확정할 예정입니다.</p>`
};
function betaTrack(name){
 if(member&&betaState.profile.analytics)betaRequest('event',{name}).catch(()=>{});
}
function betaCatalog(entries,additions=[]){
 for(const course of additions){
   if(!recommended.some(c=>c.id===course.id)){recommended.push(course);samples.push(course)}
 }
 const visible=[];
 for(const entry of entries){
   const c=recommended.find(c=>c.id===entry.id);
   if(!c)continue;
   if(entry.title)c.title=entry.title;
   if(entry.desc)c.desc=entry.desc;
   if(entry.visible)visible.push(c);
 }
 betaState.entries=entries;
 betaState.featured=visible.concat(recommended.filter(c=>!entries.some(e=>e.id===c.id)));
}
async function betaInit(){
 const [catalog,me]=await Promise.all([libraryRequest('/catalog').catch(()=>null),member?betaRequest('me').catch(()=>null):null]);
 if(me)Object.assign(betaState,me);
 if(catalog)betaCatalog(catalog.entries,catalog.additions);
 if(member&&!me)toast('계정 설정을 불러오지 못했어요. 잠시 후 새로고침해 주세요.');
}
function rememberBeta(action){
 try{sessionStorage.setItem('dt-return',JSON.stringify({action,hash:location.hash,at:Date.now()}))}catch{}
}
function resumeBeta(){
 if(!member)return;
 try{
   const r=JSON.parse(sessionStorage.getItem('dt-return'));
   sessionStorage.removeItem('dt-return');
   if(!r||r.hash!==location.hash||Date.now()-r.at>900000)return;
   const selector=r.action==='plan'?'[data-add-plan]':`[data-keep="${Number(r.action)}"]`;
   const run=()=>{const button=main.querySelector(selector);if(button)button.click();return !!button};
   if(!run()){
     const observer=new MutationObserver(()=>{if(location.hash!==r.hash||run())observer.disconnect()});
     observer.observe(main,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),5000);
   }
 }catch{}
}
function betaRoute(hash){
 const account=document.querySelector('#account-dialog');
 if(account.open)account.close();
 if(!Object.hasOwn(betaLabels,hash))return false;
 mode=hash;updateNavigation();window.scrollTo(0,0);
 document.title=betaLabels[hash]+' — 데이트립';
 main.innerHTML=`<section class="shell subpage beta"><a href="#">코스 발견</a><h1 class="page-title">${betaLabels[hash]}</h1><div class="beta-body" aria-live="polite">불러오고 있어요…</div><div class="support-links"><a href="#help">문의·신고</a><a href="#settings">계정 설정</a><a href="#privacy">개인정보 처리방침</a></div></section>`;
 const el=main.querySelector('.beta-body');
 betaRender(hash,el).catch(err=>{el.innerHTML=`<p role="alert">${esc(err.message)}</p>${betaButton('reload','다시 시도')}`});
 main.focus({preventScroll:true});return true;
}
async function betaRender(hash,el){
 if(betaGuide[hash]){el.innerHTML=betaGuide[hash];return}
 if(!member){
   el.innerHTML=`<p>이 기능은 로그인 후 사용할 수 있어요. 로그인하면 이 화면으로 돌아옵니다.</p><a class="button primary" href="${esc(authPath())}" target="_top">ChatGPT로 로그인</a>`;return;
 }
 const me=await betaRequest('me');
 if(!el.isConnected)return;
 Object.assign(betaState,me);
 const {places,profile,support}=me;
 if(hash==='places'){
   el.innerHTML=`<p>코스에서 저장한 장소를 선택한 순서대로 이어 보세요. 최대 8곳까지 선택할 수 있어요.</p>
    <div class="pr">${betaButton('find','＋ 장소 검색')}${betaButton('compose','선택한 장소로 코스 만들기',true)}</div>
    ${places.map((s,i)=>`<div class="prow"><label><input type="checkbox" data-pick="${i}"><b></b> ${esc(s.name)}<small>${esc(s.location?.address||s.region)}</small></label>${betaButton('forget:'+i,'저장 해제')}</div>`).join('')||'<p>아직 저장한 장소가 없어요. 코스의 방문 순서에서 ‘장소 저장’을 눌러 보세요.</p><a href="#" class="button outline">추천 코스 둘러보기</a>'}`;
   const order=[];el.order=order;
   el.onchange=e=>{
     const i=Number(e.target.dataset.pick);
     if(e.target.checked&&order.length>=8){e.target.checked=false;toast('최대 8곳까지 선택할 수 있어요.');return}
     if(e.target.checked)order.push(i);else order.splice(order.indexOf(i),1);
     el.querySelectorAll('[data-pick]').forEach(x=>{x.nextElementSibling.textContent=x.checked?String(order.indexOf(+x.dataset.pick)+1)+'.':''});
     el.querySelector('[data-beta=compose]').textContent=`선택한 ${order.length}곳으로 코스 만들기`;
   };
 }
 if(hash==='settings'){
   el.innerHTML=`<p>${esc(member.email)}</p>
   <form class="beta-form" data-form="profile">${planInput('nickname','닉네임 (선택)',profile.nickname||'','text','maxlength="24"')}
    <label><input type="checkbox" name="analytics" ${profile.analytics?'checked':''}> 사용 통계 제공에 동의합니다 (선택)</label>
    <p>화면 이용과 저장 등 행동별 건수만 합산합니다. 언제든 해제할 수 있어요.</p>
    <button class="button primary small">설정 저장</button></form>
    <h2>공유 관리</h2>${mine.filter(c=>c._share).map(c=>`<p><a href="#trip/${c.id}">${esc(c.title)} · ${!c._policy?'기존 링크':c._policy.expires<Date.now()?'만료':'공유 중'} · 관리</a></p>`).join('')||'<p>공유 링크가 없어요.</p>'}
    <h2>내 기록 백업</h2><p>코스 사진과 메모, 여행, 예약, 지출, 장소와 저장 목록, 닉네임과 문의 내역이 포함됩니다. 닉네임과 문의는 열람용입니다. 개인 파일을 안전하게 보관하세요. 복원할 때는 선택한 항목을 새 사본으로 추가합니다.</p>
    ${betaButton('export','백업 다운로드')} <label class="button outline small">백업에서 복원<input class="sr-only" type="file" id="restore-beta" accept=".json,application/json"></label>
    ${me.admin?'<h2>운영자</h2><a class="button outline small" href="#manage">운영 관리</a>':''}
    <h2>데이트립 탈퇴</h2><p>데이트립 계정 기록과 공유 링크를 삭제합니다. ChatGPT 계정, 기기에 따로 저장한 기록, 다른 사람이 보관한 사본은 유지됩니다.</p>${betaButton('leave','탈퇴 안내 보기')}`;
 }
 if(hash==='help'){
   el.innerHTML=`<p>오류·권리 침해·개인정보 관련 문의를 남겨 주세요. 답변은 이 화면에서 확인할 수 있어요. 민감한 정보나 공유 링크는 적지 마세요.</p>
   <form class="beta-form" data-form="help"><label>문의 내용<textarea name="message" required maxlength="800"></textarea></label><button class="button primary small">문의 등록</button></form>
   <h2>내 문의</h2>${support.map((s,i)=>`<article><small>${new Date(s.updated).toLocaleDateString('ko-KR')}</small><p>${esc(s.message)}</p><strong>${esc(s.reply||'답변 대기 중')}</strong> ${betaButton('removeHelp:'+i,'문의 삭제')}</article>`).join('')||'<p>등록된 문의가 없어요.</p>'}`;
 }
 if(hash==='manage'){
   const {stats,tickets,cleanup}=await betaRequest('admin');
   const {entries,additions}=await libraryRequest('/catalog');betaCatalog(entries,additions);
   const sorted=entries.map(e=>recommended.find(c=>c.id===e.id)).filter(Boolean).concat(recommended.filter(c=>!entries.some(e=>e.id===c.id)));
   const labels={open_course:'코스 조회',save_course:'코스 저장',save_place:'장소 저장',open_plan:'여행 조회',new_plan:'여행 생성',add_course:'코스 담기',share:'링크 생성',search:'검색',no_results:'검색 결과 없음',limited:'요청 제한',ui_error:'화면 오류'};
   el.innerHTML=`<h2>최근 7일 이용과 장애</h2>
   ${stats.some(s=>s.name.includes('error')||s.name.includes('limited'))?'<p role="alert">오류 또는 요청 제한이 감지됐어요. 아래 집계와 Sites 운영 로그를 확인하세요.</p>':''}<p>UTC 날짜 기준 · 이용 통계는 동의한 사용자의 행동 건수입니다. 서버 오류와 5초 이상 지연은 별도 집계합니다.</p>
   ${stats.map(s=>`<div class="prow"><span>${esc(labels[s.name]||s.name)}</span><strong>${s.n}건</strong></div>`).join('')||'<p>집계된 기록이 없어요.</p>'}
   <p>삭제 대기 사진 묶음 ${cleanup}개</p>${cleanup?betaButton('cleanup','사진 삭제 재시도'):''}
   <h2>홈 추천 코스</h2>
   ${mine.length?'<form class="beta-form" data-form="feature">'+planSelect('feature','내 코스에서 새 추천 등록',mine.map(c=>[c.id,c.title]))+'<p>제목, 소개, 장소, 활동과 주소·경로가 모든 사이트 방문자에게 표시됩니다. 사진과 장소 메모는 제외합니다. 추천본은 별도 보관되며 원본 삭제나 탈퇴 이후에도 유지됩니다.</p><button class="button outline small">추천 코스 등록</button></form>':'<a href="#create">새 추천 코스 작성하기</a>'}<p>제목과 소개, 노출 순서를 조정하세요. 숨겨도 기존 링크와 저장 내역은 유지됩니다.</p>
   <form class="beta-form" data-form="catalog">${sorted.map(c=>`<fieldset data-catalog="${c.id}"><legend>${esc(c.region)}</legend><label><input type="checkbox" name="visible" ${entries.find(e=>e.id===c.id)?.visible===false?'':'checked'}> 홈에 표시</label>
   ${betaButton('raise','위로 이동')}${planInput('title','제목',c.title,'text','maxlength=70 required')}<label>소개<textarea name="desc" maxlength="250" required>${esc(c.desc)}</textarea></label></fieldset>`).join('')}<button class="button primary">추천 변경 저장</button></form>
   <h2>최근 문의</h2>${tickets.map(t=>`<form class="beta-form" data-form="reply" data-ticket="${t.id}"><p>${esc(t.message)}</p><label>답변<textarea name="reply" maxlength="800" required>${esc(t.reply)}</textarea></label><button class="button outline small">답변 저장</button></form>`).join('')||'<p>접수된 문의가 없어요.</p>'}`;
 }
}


async function exportBeta(){
 const {plans}=await betaRequest('export');
 const courses=[];
 for(const c of mine)courses.push(await resolvePhotos(c));
 const file={format:'datetrip-backup-1',courses,plans,places:betaState.places,saved,profile:{nickname:betaState.profile.nickname||''},support:betaState.support};
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));
 a.download='datetrip-'+planToday()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='restore-beta'||!e.target.files.length)return;
 const file=e.target.files[0];e.target.value='';
 try{
   const data=JSON.parse(await file.text());
   if(data.format!=='datetrip-backup-1')throw Error();
   const choices=[];
   for(const [kind,label] of [['courses','코스'],['plans','여행'],['places','장소']]){
     for(const item of data[kind])choices.push({kind,item,label:label+' · '+(item.title||item.name)});
   }
   for(const c of samples.filter(c=>data.saved.includes(c.id)))choices.push({kind:'bookmark',item:c,label:'북마크 · '+c.title});
   if(!choices.length){toast('복원할 항목이 없어요.');return}
   planForm('백업에서 복원',planSelect('index','복원할 항목',choices.map((x,i)=>[i,x.label]))+'<p>선택한 항목만 추가합니다. 기존 공유 링크는 복원하지 않아요.</p>',async v=>{
     const {kind,item}=choices[+v.index];
     if(kind==='courses'){
       if(!validCourse(item))throw Error('코스 파일을 확인해 주세요.');
       const original=item.id;
       const created=await putMemberCourse({...item,id:'custom-'+crypto.randomUUID()});
       if(data.saved.includes(original))await changeBookmark(created.id,true);
     }else if(kind==='plans')await libraryRequest('/plans/'+crypto.randomUUID(),'PUT',{revision:0,plan:item});
     else if(kind==='places')await betaRequest('place',item);
     else await changeBookmark(item.id,true);
     toast('복원했어요.');
   },'복원');
 }catch{toast('데이트립 백업 파일을 확인해 주세요.')}
});
document.addEventListener('submit',async e=>{
 const form=e.target,kind=form.dataset.form;
 if(!kind)return;
 e.preventDefault();
 if(form.inert)return;
 const data=Object.fromEntries(new FormData(form));form.inert=true;
 try{
   if(kind==='profile'){
     await betaRequest('profile',{nickname:data.nickname,analytics:!!data.analytics});
     betaState.profile.analytics=!!data.analytics;
   }else if(kind==='help')await betaRequest('help',data);
   else if(kind==='reply')await betaRequest('admin',{ticket:form.dataset.ticket,reply:data.reply});
   else if(kind==='feature'){
     if(!confirm('개인 정보가 없는지 확인하셨나요? 추천 코스 사본을 홈에 등록합니다.'))return;
     await betaRequest('admin',{feature:data.feature});
   }else if(kind==='catalog'){
     const entries=[...form.querySelectorAll('fieldset')].map(f=>({id:f.dataset.catalog,visible:f.querySelector('input[type=checkbox]').checked,title:f.querySelector('[name=title]').value.trim(),desc:f.querySelector('[name=desc]').value.trim()}));
     if(!entries.some(c=>c.visible)||entries.some(c=>!c.title||!c.desc))throw Error('문구를 입력하고 한 코스 이상 표시해 주세요.');
     await betaRequest('admin',{entries});betaCatalog(entries);
   }
   if(form.isConnected){toast('저장했어요.');betaRoute(mode)}
 }catch(err){toast(err.message)}finally{form.inert=false}
});
function composeBeta(){
 const list=main.querySelector('.beta-body').order.map(i=>betaState.places[i]);
 if(list.length<2)throw Error('두 곳 이상 선택해 주세요.');
 const key=draftPrefix()+'new';
 if(restoreDraft(key)&&!confirm('기존 코스 작성 초안을 선택한 장소로 교체할까요?'))return;
 const course=newDraft();
 course.region=list[0].region.slice(0,30);
 course.stops=list.map(s=>({name:s.name.slice(0,70),kind:'방문',note:'',...(s.location?{location:s.location}:{})}));
 course.legs=list.slice(1).map(()=>({mode:'도보',minutes:''}));
 sessionStorage.setItem(key,JSON.stringify({draft:course,editBase:null}));
 location.hash='create';
}
function findPlaceBeta(){
 let selected;
 const f=planForm('장소 검색',planInput('name','국내 장소 이름','','text','maxlength=100 required')+betaButton('lookup','주소 검색')+'<div class="place-options"></div><p class="address"></p>',async()=>{
   if(!selected)throw Error('검색 결과에서 장소를 선택해 주세요.');
   await betaRequest('place',{name:selected.name,region:'',location:selected});
   betaTrack('save_place');betaRoute('places');
 },'장소 저장');
 const box=f.querySelector('.place-options'),name=f.elements.name;
 name.oninput=()=>{selected=null;box.searchToken=null;box.replaceChildren();f.querySelector('.address').textContent=''};
 f.querySelector('[data-beta=lookup]').onclick=()=>{
   if(name.reportValidity())DateTripMaps.choose(box,name.value.trim(),p=>{
     selected=p;name.value=p.name;box.replaceChildren();f.querySelector('.address').textContent=p.address;
   });
 };
 name.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();f.querySelector('[data-beta=lookup]').click()}};
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-beta],[data-keep]');
 if(!b||b.disabled)return;
 const [action,i]=(b.dataset.beta||'keep').split(':');
 if(action==='lookup')return;
 b.disabled=true;
 try{
   if(action==='keep'){
     if(!member){
       const f=planForm('장소 저장',planLogin());
       f.querySelector('a').onclick=()=>rememberBeta(b.dataset.keep);
       return;
     }
     const s=activeCourse.stops[+b.dataset.keep];
     const result=await betaRequest('place',{name:s.name,region:activeCourse.region,location:s.location||null});
     betaState.places=result.places;
     b.textContent='✓ 장소 저장됨';betaTrack('save_place');toast('저장한 장소에 담았어요.');
   }else if(action==='forget'){
     if(!confirm('저장 목록에서 이 장소를 뺄까요? 기존 코스와 여행은 유지돼요.'))return;
     await betaRequest('place/'+betaState.places[i].id,{},'DELETE');if(b.isConnected)betaRoute('places');
   }else if(action==='removeHelp'){
     if(!confirm('문의와 답변을 영구 삭제할까요?'))return;
     await betaRequest('help/'+betaState.support[i].id,{},'DELETE');if(b.isConnected)betaRoute('help');
   }else if(action==='compose')composeBeta();
   else if(action==='find')findPlaceBeta();
   else if(action==='raise'){
     const field=b.closest('fieldset');if(field.previousElementSibling)field.previousElementSibling.before(field);
   }else if(action==='reload')location.reload();
   else if(action==='export')await exportBeta();
   else if(action==='cleanup'){await betaRequest('admin',{cleanup:true});if(b.isConnected)betaRoute('manage')}
   else if(action==='leave')planForm('데이트립 탈퇴',`<p>${esc(member.email)} 계정의 코스, 사진, 여행, 장소, 문의와 설정을 영구 삭제합니다. 복구할 수 없어요. 다른 탭의 작업을 종료하고 필요한 기록을 백업하세요. 다시 로그인하면 빈 상태에서 시작합니다.</p>`+planInput('confirm','확인 문구 ‘탈퇴합니다’ 입력'),async v=>{
     if(v.confirm!=='탈퇴합니다')throw Error('확인 문구를 정확히 입력해 주세요.');
     await betaRequest('account',v,'DELETE');
     try{for(const key of Object.keys(sessionStorage))if(key.startsWith(draftPrefix())||key==='dt-return')sessionStorage.removeItem(key)}catch{}
     syncOtherTabs();location.replace(authPath(true));
   },'영구 삭제 후 탈퇴');
 }catch(err){toast(err.message)}finally{b.disabled=false}
});
let reported=false;
window.addEventListener('error',()=>{if(!reported){reported=true;betaTrack('ui_error')}});
window.DateTripBeta=Object.assign(betaState,{init:betaInit,track:betaTrack,route:betaRoute,remember:rememberBeta,resume:resumeBeta});

