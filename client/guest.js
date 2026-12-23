'use strict';
// Keep the management credential out of URLs, course exports and shared snapshots.
const deviceShareKey='datetrip-guest-management-v1';
async function deviceCredential(){
  const load=()=>{
    let key=localStorage.getItem(deviceShareKey);
    if(!key){
      key=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
      localStorage.setItem(deviceShareKey,key);
    }
    if(!/^[a-f0-9]{64}$/.test(key)||localStorage.getItem(deviceShareKey)!==key)throw Error();
    return key;
  };
  try{return navigator.locks?await navigator.locks.request(deviceShareKey,load):load()}
  catch{throw Error('관리 정보를 저장할 수 없어요. 브라우저의 사이트 저장 설정을 확인해 주세요.')}
}
async function guestCommand(action,params={}){
  const key=await deviceCredential();
  let response,data;
  try{
    response=await fetch('/api/library/guest/'+action,{method:'POST',cache:'no-store',
      headers:{'Content-Type':'application/json'},body:JSON.stringify({...params,key}),signal:AbortSignal.timeout(30000)});
    data=await response.json();
  }catch{throw Error('연결을 확인하고 공유 목록에서 처리 결과를 다시 확인해 주세요.')}
  if(!response.ok)throw Error(data.error||'공유 목록을 다시 확인해 주세요.');
  return data;
}
function guestDialog(course=null){
  const dialog=document.createElement('dialog');
  dialog.className='guest-links';
  dialog.setAttribute('aria-labelledby','guest-title');
  dialog.innerHTML='<button type="button" class="icon close" aria-label="닫기">×</button><h2 id="guest-title"></h2><div class="guest-content"></div><p role="status" aria-live="polite"></p>';
  document.body.append(dialog);
  const title=dialog.querySelector('h2'),body=dialog.querySelector('.guest-content'),status=dialog.querySelector('[role=status]');
  const close=dialog.querySelector('.close');
  close.onclick=()=>dialog.close();
  dialog.onclose=()=>dialog.remove();
  const period='<option value="1">하루</option><option value="7" selected>7일</option><option value="30">30일</option>';
  const deviceNotice='<p>이 브라우저의 나의 코스 → 비회원 공유 관리에서 변경할 수 있어요. 사이트 데이터를 지우거나 비공개 탭을 닫으면 관리 권한을 잃을 수 있어요.</p>';
  function render(heading,html){
    title.textContent=heading;
    body.innerHTML=html;
    dialog.scrollTop=0;
  }
  async function run(job){
    if(body.inert)return;
    status.textContent='처리하고 있어요…';
    body.inert=true;
    try{await job();status.textContent=''}
    catch(error){
      status.textContent=error.message;
      status.scrollIntoView({block:'nearest'});
    }finally{body.inert=false}
  }
  function create(){
    render('코스 링크 만들기',`<strong>${esc(course.title)}</strong>
      <p>소개, 장소, 주소와 이동 경로를 서버에 저장해요. 사이트에 접근할 수 있는 링크 보유자는 사본을 보관할 수 있어요.</p>
      <fieldset class="sharing"><legend>공유 범위</legend>
      ${hasPhotos(course)?'<label><input name="photos" type="checkbox"> 대표·장소 사진 포함</label>':''}
      <label><input name="notes" type="checkbox"> 장소 메모 포함</label>
      <label>유효 기간<select>${period}</select></label></fieldset>
      ${deviceNotice}
      <button class="button primary" data-create>공유 링크 만들기</button>`);
    body.querySelector('[data-create]').onclick=()=>run(async()=>{
      const photos=!!body.querySelector('[name=photos]')?.checked,notes=body.querySelector('[name=notes]').checked;
      const snapshot=photos?structuredClone(course):withoutPhotos(course);
      if(!notes)for(const stop of snapshot.stops)stop.note='';
      const result=await guestCommand('create',{course:snapshot,photos,notes,days:Number(body.querySelector('select').value)});
      view(result);
    });
  }
  function view(link){
    const url=location.origin+location.pathname+'#s/'+link.token;
    const expiry=new Date(link.expires).toLocaleString('ko-KR');
    render('공유 링크 관리',`<strong>${esc(link.title)}</strong>
      <p>사진 ${link.photos?'포함':'제외'} · 장소 메모 ${link.notes?'포함':'제외'}</p>
      <p class="guest-expiry">${esc(expiry)} 만료</p>
      <label>코스 링크<input readonly value="${esc(url)}"></label>
      <button class="button primary" data-copy>링크 복사</button>
      ${navigator.share&&!previewHost()?'<button class="button outline" data-send>다른 앱으로 공유</button>':''}
      <p>사이트 방문 권한이 있는 사람에게만 보내세요. 원본을 수정하거나 지워도 공유한 사본은 그대로예요.</p>
      <label>지금부터 유효 기간<select>${period}</select></label>
      <button class="button outline" data-change>만료일 변경</button>
      <button class="button outline danger" data-stop>공유 중지</button>
      ${deviceNotice}<button class="button outline" data-list>비회원 공유 목록</button>`);
    const field=body.querySelector('input');
    body.querySelector('[data-copy]').onclick=async()=>{
      if(Date.now()>=link.expires){status.textContent='만료된 링크예요.';return}
      try{await navigator.clipboard.writeText(url);status.textContent='링크를 복사했어요.';toast('링크를 복사했어요.');body.querySelector('[data-copy]').textContent='복사 완료'}
      catch{field.focus();field.select();status.textContent='선택한 주소를 길게 눌러 복사해 주세요.'}
    };
    const send=body.querySelector('[data-send]');
    if(send)send.onclick=async()=>{
      if(Date.now()>=link.expires){status.textContent='만료된 링크예요.';return}
      try{await navigator.share({title:link.title,url})}
      catch(e){if(e.name!=='AbortError')status.textContent='링크를 복사해 전달해 주세요.'}
    };
    body.querySelector('[data-change]').onclick=()=>run(async()=>{
      const days=Number(body.querySelector('select').value);
      const result=await guestCommand('change',{token:link.token,days});
      view({...link,...result});
      body.querySelector('.guest-expiry').prepend('변경 완료 · ');
    });
    body.querySelector('[data-stop]').onclick=()=>{
      if(!confirm('링크와 사진 공유를 중지할까요? 이미 저장한 사본은 남아요.'))return;
      run(async()=>{
        await guestCommand('stop',{token:link.token});
        render('공유를 중지했어요','<p>기존 링크로 코스와 사진을 다시 열 수 없어요.</p><button class="button primary">확인</button>');
        body.querySelector('button').onclick=()=>dialog.close();
      });
    };
    body.querySelector('[data-list]').onclick=()=>run(()=>list(false));
  }
  async function list(direct){
    const {links}=await guestCommand('list');
    if(direct&&course){
      const current=links.find(l=>l.id===course.id);
      return current?view(current):create();
    }
    render('비회원 공유 관리',`<p>이 브라우저에서 만든 유효한 링크 ${links.length}개 · 만료된 링크는 자동으로 사라져요.</p>
      ${links.map(l=>`<button class="button outline guest-item">${esc(l.title)}<small>${esc(new Date(l.expires).toLocaleString('ko-KR'))} 만료</small></button>`).join('')}`);
    body.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>view(links[i]));
  }
  render('비회원 공유 관리','<button class="button outline">목록 다시 확인</button>');
  body.querySelector('button').onclick=()=>run(()=>list(true));
  dialog.showModal();
  run(()=>list(true));
}
document.addEventListener('click',event=>{
  if(event.target.closest('[data-guest-links]'))guestDialog();
});
