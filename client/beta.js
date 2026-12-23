
'use strict';
const betaRequest=(path,body,method=body?'POST':'GET')=>libraryRequest('/beta/'+path,method,body);
const betaLabels={places:'저장한 장소',settings:'계정 설정',help:'문의·신고',privacy:'개인정보 처리방침',terms:'이용약관',manage:'운영 관리'};
const betaButton=(action,text,primary=false)=>`<button type="button" data-beta="${action}" class="button ${primary?'primary':'outline'} small">${esc(text)}</button>`;
const betaState={profile:{},places:[],support:[],admin:false};
const contactLink='<a href="mailto:moonloguex@gmail.com">moonloguex@gmail.com</a>';
const contactInfo=`<p>데이트립 운영·개인정보 담당자에게 이메일(${contactLink})로 문의할 수 있습니다. 로그인한 경우 <a href="#help">문의·신고</a>에서도 답변을 확인할 수 있습니다. 비밀번호, 신분증, 사진 원본이나 공유 링크는 보내지 마세요.</p>`;
const betaGuide={
 terms:`<p>2026년 12월 23일 시행 · 현재 초대된 사용자에게 무료로 제공됩니다.</p>
 <h2>이용 범위와 계정</h2><p>추천 코스를 탐색하고 장소와 여행 일정을 기록할 수 있습니다. ChatGPT로 로그인하면 계정에 저장됩니다. 비회원 원본은 브라우저에 보관하며 공유 링크를 만들면 별도 사본을 서버에 저장합니다. 계정을 다른 사람과 함께 사용하지 마세요.</p>
 <h2>방문과 예약</h2><p>예약 탭은 직접 입력하는 메모장입니다. 실제 예약이나 결제는 진행되지 않습니다. 이동 시간은 예상치입니다. 영업 여부와 교통 상황은 출발 전에 확인하세요.</p>
 <h2>사진과 글</h2><p>권리는 작성자에게 있습니다. 데이트립은 저장, 화면 표시, 형식 변환과 요청한 공유를 위해 자료를 처리합니다. 직접 만들었거나 사용할 권한이 있는 자료만 올려 주세요. 타인의 얼굴, 주소, 연락처 등을 허락 없이 올리거나 불법 콘텐츠를 게시하지 마세요.</p>
 <h2>링크를 보내기 전에</h2><p>계정 코스는 처음에는 나만 볼 수 있습니다. 링크를 만들 때 사진과 장소 메모 포함 여부, 로그인 조건과 기간을 확인하세요. 특정 수신자만 볼 수 있는 링크가 아니므로 전달에 주의하세요. 사이트 접근 제한은 별도로 적용됩니다.</p>
 <p>계정 코스는 수정·삭제하거나 공유를 중지하면 원래 링크가 닫힙니다. 이미 열어 본 내용, 저장한 사본과 내려받은 파일은 회수할 수 없습니다. 기존에 내용이 주소에 직접 담긴 링크는 철회할 수 없습니다.</p>
 <p>비회원 링크는 원본 수정·삭제와 별개로 유지됩니다. 같은 브라우저의 <a href="#mine">나의 코스</a>에서 비회원 공유 관리를 열어 만료일을 바꾸거나 공유를 중지하세요.</p>
 <h2>신고와 이용 제한</h2><p>권리 침해, 무단 접근이나 자동 대량 요청 등으로 다른 이용자에게 피해가 발생하면 공유나 서비스 이용을 제한할 수 있습니다. 신고와 이의 신청은 아래 연락처로 접수합니다.</p>
 <h2>변경과 탈퇴</h2><p>점검 중에는 일부 기능이 중단될 수 있습니다. 약관 변경 시 이 화면에 변경 내용과 시행일을 안내합니다. <a href="#settings">계정 설정</a>에서 필요한 기록을 백업하고 탈퇴할 수 있습니다. 탈퇴해도 ChatGPT 계정은 유지됩니다.</p>
 <h2>문의</h2>${contactInfo}<p><a href="#privacy">개인정보 처리방침 읽기</a></p>`,
 privacy:`<p>2026년 12월 23일 시행 · 초대 운영 기간에 적용됩니다.</p>
 <h2>운영 및 개인정보 문의</h2>${contactInfo}
 <h2>계정과 직접 입력한 정보</h2><p>로그인 시 ChatGPT에서 사이트 전용 식별자와 이메일을 받아 계정과 운영 권한을 확인합니다. 저장된 기록은 변환한 식별자로 구분합니다.</p>
 <p>코스, 사진, 장소와 좌표, 메모, 북마크, 여행 일정, 예약 기록, 지출과 준비물은 입력한 기능을 제공하기 위해 저장합니다. 닉네임은 프로필에, 문의와 답변은 상담에 사용합니다. 결제 정보, 여권이나 인증 정보는 입력하지 마세요.</p>
 <h2>공유되는 정보</h2><p>계정 코스 링크에는 코스명, 소개, 장소와 주소, 위치, 할 일과 이동 경로가 포함됩니다. 사진과 장소 메모는 선택한 경우에만 포함됩니다. 새 링크는 기본적으로 로그인이 필요하며 7일간 유효합니다. 하루 또는 30일을 선택할 수 있습니다. 로그인 제한을 해제하면 사이트에 접근할 수 있는 링크 보유자가 열 수 있습니다.</p>
 <p>공유를 중지해도 상대방의 사본은 남습니다. 이전에 발급된 긴 기기 링크는 사진을 제외한 메모와 장소 등이 주소에 담겨 회수할 수 없습니다. 백업과 코스 파일에는 사진이나 개인 기록이 포함될 수 있습니다.</p>
 <h2>비회원 공유 링크</h2>
 <p>링크를 만들면 코스 사본, 선택한 사진과 메모, 만료일과 관리 키의 변환값을 서버에 저장합니다. 사이트에 접근할 수 있는 링크 보유자는 열람하고 사본을 저장할 수 있습니다.</p>
 <p>관리 키는 이 브라우저에 보관합니다. 공용 기기에서는 다른 사람도 관리할 수 있습니다. 사이트 데이터를 지우면 관리 권한을 잃을 수 있습니다. 원본 삭제와 계정 탈퇴만으로는 비회원 링크가 중지되지 않습니다.</p>
 <p>생성·변경 시점부터 하루, 7일 또는 30일 동안 유효합니다. 중지 또는 만료 즉시 새 접근을 차단합니다. 만료된 사본과 사진은 이후 서비스 접속 시 순차적으로 삭제하며 실패 시 재시도합니다.</p>
 <h2>지도와 외부 서비스</h2><p>ChatGPT Sites에서 로그인과 서비스 실행을 처리하며 Cloudflare D1과 R2에 기록과 사진을 저장합니다. 장소 검색어와 경로 좌표는 검색 및 경로 안내를 위해 카카오 또는 카카오모빌리티로 전송됩니다. 외부 지도·검색 링크를 열면 해당 서비스로 장소명이나 주소가 전달될 수 있습니다.</p>
 <p>사이트 인프라의 계약상 처리 국가, 위탁 범위, 로그와 백업의 보관 기간은 아직 확인되지 않았습니다. 일반 공개를 보류하고 있습니다.</p>
 <h2>보관과 삭제</h2><p>계정에 저장한 기록은 항목 삭제 또는 탈퇴 때까지 보관합니다. 문의는 문의함에서 삭제할 수 있습니다. 삭제 시 서비스의 해당 기록과 사진 접근을 차단하고 저장소에서 삭제합니다. 사진 삭제가 지연되면 운영자가 재시도합니다. 인프라 백업의 삭제 시점은 별도입니다.</p>
 <p>기기 코스와 북마크는 해당 브라우저에, 작성 중인 초안은 해당 탭에 저장될 수 있습니다. 계정 탈퇴만으로 기기 기록이나 내려받은 파일이 모두 지워지지는 않습니다. 공용 기기에서는 로그아웃하고 탭을 닫은 뒤 사이트 데이터와 다운로드 파일을 삭제하세요.</p>
 <h2>선택 통계와 운영 기록</h2><p>계정 설정에서 동의한 경우에만 코스 열람·저장, 검색 결과 유무 등 행동을 날짜와 유형별 건수로 합산합니다. 거부해도 기능을 이용할 수 있습니다. 동의를 해제하고 저장하면 이후 집계가 중단됩니다. 이미 합산된 건수에는 계정 구분이 없습니다.</p>
 <p>오류와 지연은 별도로 집계합니다. 과도한 요청을 제한하기 위해 계정 식별자 또는 접속 IP를 분 단위로 변환해 임시 요청 수를 계산합니다. 오래된 제한 기록은 후속 요청 때 정리합니다.</p>
 <h2>열람·정정·삭제·처리정지 요청</h2><p><a href="#settings">계정 설정</a>에서 기록을 내려받거나 탈퇴할 수 있습니다. 각 화면에서 기록을 수정·삭제할 수 있습니다. 직접 처리하기 어려운 요청이나 동의 철회는 로그인 없이도 ${contactLink}로 보내 주세요. 필요한 경우 본인 확인 절차를 안내합니다.</p>`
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
 betaRender(hash,el).catch(err=>{el.innerHTML=`<p role="alert">${esc(err.message)}</p>${hash==='help'?contactInfo:''}${betaButton('reload','다시 시도')}`});
 main.focus({preventScroll:true});return true;
}
async function betaRender(hash,el){
 if(betaGuide[hash]){el.innerHTML=betaGuide[hash];return}
 if(hash==='help')el.innerHTML=`<p>로그인 없이도 ${contactLink}로 문의할 수 있어요. 비밀번호나 공유 링크를 보내지 마세요.</p>`;
 if(!member){
   el.innerHTML=(hash==='help'?el.innerHTML:'')+`<p>이 기능은 로그인 후 사용할 수 있어요. 로그인하면 이 화면으로 돌아옵니다.</p><a class="button primary" href="${esc(authPath())}" target="_top">ChatGPT로 로그인</a>`;return;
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
   el.innerHTML=`<p>이메일 문의 · ${contactLink}</p><p>오류·권리 침해·개인정보 관련 문의를 남겨 주세요. 답변은 이 화면에서 확인할 수 있어요. 민감한 정보나 공유 링크는 적지 마세요.</p>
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

