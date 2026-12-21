
'use strict';
const planDate=(date,i=0)=>new Date(Date.parse(date)+i*86400000).toISOString().slice(0,10);
const planToday=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const won=n=>n.toLocaleString('ko-KR')+'원';
const planButton=(action,label,primary=false)=>`<button type="button" class="button ${primary?'primary':'outline'} small" data-plan="${action}">${esc(label)}</button>`;
const planInput=(key,label,value='',type='text',extra='required maxlength="80"')=>`<label>${label}<input name="${key}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const planSelect=(key,label,list,value)=>`<label>${label}<select name="${key}">${list.map(([k,v])=>`<option value="${esc(k)}" ${String(k)===String(value)?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
const planLogin=()=>`<h1>나만의 여행을 계획해 보세요</h1><p>로그인하면 여행 일정과 예약, 지출을 내 계정에 비공개로 저장할 수 있어요.</p><a class="button primary" target="_top" href="${esc(authPath())}">로그인</a>`;
function planForm(title,content,save,label='저장'){
  let box=document.querySelector('#plan-dialog');
  if(!box){box=document.createElement('dialog');box.id='plan-dialog';document.body.append(box)}
  box.setAttribute('aria-label',title);
  box.innerHTML=`<form><h2>${esc(title)}</h2>${content}<p role="alert"></p><div class="pr">${planButton('cancel','닫기')}${save?`<button class="button primary small">${label}</button>`:''}</div></form>`;
  const form=box.querySelector('form');
  box.querySelector('[data-plan=cancel]').onclick=()=>box.close();
  form.onsubmit=async e=>{
    e.preventDefault();
    if(!save||form.inert)return;
    const data=Object.fromEntries(new FormData(form));
    form.inert=true;
    try{await save(data);if(form.isConnected)box.close()}
    catch(err){form.querySelector('[role=alert]').textContent=err.message}
    finally{form.inert=false}
  };
  if(!box.open)box.showModal();
  return form;
}
const newDay=()=>({time:'10:00',stops:[],options:[]});
const dayChoices=p=>p.days.map((_,i)=>[i,`${i+1}일차 · ${planDate(p.start,i)}`]);
function planSettings(p,save,course){
  const form=planForm(p?'여행 설정':'새 여행 만들기',
    planInput('title','여행 이름',p?.title||course?.title||'')+
    planInput('start','출발일',p?.start||planToday(),'date','required min="2000-01-01" max="2099-12-31"')+
    `<div class="pr">${planInput('count','일수',p?.days.length||1,'number','required min=1 max=31')}${planInput('people','인원',p?.people||2,'number','required min=1 max=99')}</div>`+
    planInput('budget','총예산 (원)',p?.budget||0,'number','required min=0 max=999999999')+
    planSelect('image','표지',[['forest','숲길'],['water','물가'],['cafe','카페'],['coffee','커피']],p?.image||course?.image)+
    (course?'<p>선택한 코스를 첫날 일정에 담아요.</p>':''),
    async v=>{
      const count=+v.count,q=p?structuredClone(p):{items:['예약 확인하기','보조배터리','우산'].map(name=>({name,done:false})),costs:[],bookings:[],days:[]};
      if(!v.title.trim())throw Error('여행 이름을 입력해 주세요.');
      if(q.days.slice(count).some(d=>d.stops.length||d.options.length)||q.bookings.some(b=>b.day>=count))throw Error('줄이려는 날짜에 일정이나 후보, 예약이 남아 있어요.');
      q.days=Array.from({length:count},(_,i)=>q.days[i]||newDay());
      Object.assign(q,{title:v.title.trim(),start:v.start,image:v.image,people:+v.people,budget:+v.budget});
      if(course)addCourseDay(q.days[0],course);
      await save(q);
    },p?'저장':'여행 만들기');
  return form;
}
function addCourseDay(day,c){
  if(day.stops.length+c.stops.length>8)throw Error('하루에는 최대 8곳을 담을 수 있어요. 다른 날짜를 골라 주세요.');
  c.stops.forEach((s,i)=>{
    const leg=c.legs?.[i-1];
    day.stops.push({name:s.name,note:[s.kind,s.note].filter(Boolean).join(' · ').slice(0,1000),
      stay:Math.min(1440,+(s.kind?.match(/(\d+)\s*분/)?.[1]||60)),travel:Math.min(1440,Number(leg?.minutes)||0),
      mode:leg?.mode||'미정',location:s.location||null});
  });
}
async function createPlan(q){
  const id=crypto.randomUUID();
  await libraryRequest('/plans/'+id,'PUT',{plan:q,revision:0});
  window.DateTripBeta?.track('new_plan');location.hash='plans/'+id;
}
document.addEventListener('click',async e=>{
  if(!e.target.closest('[data-add-plan]'))return;
  const c=activeCourse;
  if(!member){const f=planForm('내 여행에 담기',planLogin());f.querySelector('a').onclick=()=>window.DateTripBeta?.remember('plan');return}
  try{
    const {plans}=await libraryRequest('/plans');
    if(c!==activeCourse)return;
    if(!plans.length)return planSettings(null,createPlan,c);
    const form=planForm('내 여행에 담기',`<p>${esc(c.title)} · ${c.stops.length}곳</p>`+
      planSelect('id','여행',plans.map(p=>[p.id,p.title+' · '+p.start]))+'<div id="pickday"></div>'+planButton('new','새 여행 만들기'),
      async ({id,day})=>{
        const path='/plans/'+id,{plan,revision}=await libraryRequest(path);
        if(!plan.days[day]||plan.start!==plans.find(p=>p.id===id).start)throw Error('여행 날짜가 바뀌었어요. 다시 열어 주세요.');
        addCourseDay(plan.days[day],c);
        await libraryRequest(path,'PUT',{plan,revision});
        window.DateTripBeta?.track('add_course');location.hash='plans/'+id+'/'+day;
      },'담기');
    const change=()=>{
      const p=plans.find(p=>p.id===form.elements.id.value);
      form.querySelector('#pickday').innerHTML=planSelect('day','방문일',dayChoices({start:p.start,days:Array.from({length:p.count})}));
    };
    form.elements.id.onchange=change;change();
    form.querySelector('[data-plan=new]').onclick=()=>planSettings(null,createPlan,c);
  }catch(err){toast(err.message)}
});
async function showPlans(id,turn){
  main.innerHTML='<section class="shell subpage planner"><p role="status">여행을 불러오고 있어요…</p></section>';
  const el=main.querySelector('.planner');
  if(!member){el.innerHTML=libraryUnavailable?'<p>연결을 확인하고 새로고침해 주세요.</p>':planLogin();return}
  try{
    if(id){
      if(!/^[a-f0-9-]{36}$/.test(id))throw Error('여행 주소를 확인해 주세요.');
      const data=await libraryRequest('/plans/'+id);
      if(turn===routeNumber){window.DateTripBeta?.track('open_plan');planView(el,id,data)}
      return;
    }
    const {plans}=await libraryRequest('/plans');
    if(turn!==routeNumber)return;
    el.innerHTML=`<div class="pr"><h1 class="page-title">내 여행</h1>${planButton('new','＋ 새 여행',true)}</div>
      <p>내 계정에서만 볼 수 있어요. 추천 코스에서 ‘내 여행에 담기’를 눌러 일정을 시작해 보세요.</p>
      <div class="plan-grid">${plans.map(p=>`<a href="#plans/${p.id}"><img src="/assets/${p.image}.jpg" alt=""><h2>${esc(p.title)}</h2>${p.start} · ${p.count}일</a>`).join('')}</div>
      ${!plans.length?'<a class="button outline" href="#">추천 코스 둘러보기</a>':''}`;
    el.querySelector('button').onclick=()=>planSettings(null,createPlan);
  }catch(err){el.innerHTML=`<p role="alert">${esc(err.message)}</p><a href="#plans">내 여행</a> ${planButton('retry','다시 시도')}`;el.querySelector('button').onclick=route}
}


function planView(el,id,data){
  let {plan:p,revision}=data,busy=false;
  const path='/plans/'+id,btn=planButton,field=planInput;
  const initial=location.hash.split('/')[2];
  let day=Math.min(p.days.length-1,Math.max(0,parseInt(initial)||0)),tab=initial?'일정':'요약';
  async function commit(q){
    if(busy||!el.isConnected)throw Error('저장 중이에요. 잠시 후 다시 시도해 주세요.');
    busy=true;el.inert=true;
    try{
      const result=await libraryRequest(path,q?'PUT':'DELETE',{revision,plan:q});
      if(!el.isConnected)return;
      if(!q){location.hash='plans';return}
      p=q;revision=result.revision;day=Math.min(day,p.days.length-1);
      draw();toast('내 여행에 저장했어요.');
    }finally{busy=false;el.inert=false}
  }
  function draw(){
    const d=p.days[day],spent=p.costs.reduce((s,c)=>s+c.amount,0);
    const delta=(Date.parse(p.start)-Date.parse(planToday()))/86400000;
    const done=p.items.filter(x=>x.done).length;
    const tabs=['요약','일정','플랜 B','예약','예산','준비물'];
    const dates=dayChoices(p);
    const row=(title,info,actions)=>`<div class="prow"><div><strong>${esc(title)}</strong>${info?`<p>${esc(info)}</p>`:''}</div><div class="pr">${actions}</div></div>`;
    const money=`<div class="pstats"><div>총예산<strong>${won(p.budget)}</strong></div><div>지출<strong>${won(spent)}</strong></div><div>${spent>p.budget?'초과':'남은 예산'}<strong>${won(Math.abs(p.budget-spent))}</strong></div></div><p>1인 예산 ${won(Math.round(p.budget/p.people))} · 1인 평균 지출 ${won(Math.round(spent/p.people))}</p>`;
    const booking=(b,i)=>row(`${b.time}　${b.name}`,dates[b.day][1]+(b.note?' · '+b.note:''),btn('bookings:'+i,'수정')+btn('remove:bookings:'+i,'삭제'));
    const days=`<div class="pdays">${dates.map(([i,label])=>`<button data-plan="day:${i}" aria-pressed="${i===day}">${label}</button>`).join('')}</div>`;
    let content='',map;
    if(tab==='요약'){
      content=money+`<div class="pr">${btn('tab:예약','예약 '+p.bookings.length+'건')}${btn('tab:준비물',`준비물 ${done}/${p.items.length}`)}</div><h2>날짜별 여정</h2>`+
        p.days.map((date,i)=>row(dates[i][1],date.stops.map(s=>s.name).join(' → ')||'아직 정한 장소가 없어요.',btn('open:'+i,'일정 보기'))).join('')+
        `<p>이 여행은 내 계정에만 저장돼요.</p>${btn('delete','여행 삭제')}`;
    }else if(tab==='일정'||tab==='플랜 B'){
      const alt=tab==='플랜 B',key=alt?'options':'stops';
      const [h,m]=d.time.split(':').map(Number);
      let minutes=h*60+m;
      const clock=()=> (minutes>=1440?'+'+Math.floor(minutes/1440)+'일 ':'')+String(Math.floor(minutes/60)%24).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
      content=days+`<div class="pr"><h2 id="timeline-title" tabindex="-1">${alt?'후보 장소':'방문 순서'}</h2>${alt?'':btn('time',d.time+' 출발')}${btn(key,alt?'＋ 후보 추가':'＋ 장소 추가',true)}</div>`+
        `<p>${alt?'비가 오거나 대기가 길 때 갈 곳을 담아 두세요. 교체한 기존 장소도 후보로 남아요.':'입력한 이동·체류 시간 기준이에요. 이동 시간이 미정이면 0분으로 계산해요.'}</p>`;
      if(!alt)content+=p.bookings.map((b,i)=>b.day===day?booking(b,i):'').join('');
      content+=d[key].map((s,i)=>{
        if(i)minutes+=s.travel;
        const start=clock();minutes+=s.stay;
        const action=alt?btn('use:'+i,'일정에 반영'):((i?btn('up:'+i,'앞으로'):'')+btn('park:'+i,'후보로'));
        return `<article class="pstop">${alt?'':`<b>${i+1}　${start} – ${clock()}</b>${i?`<span>이동 · ${s.mode} ${s.travel?s.travel+'분':'시간 미정'}</span>`:''}`}${row(s.name,[s.location?.address,s.note].filter(Boolean).join(' · '),action+btn(key+':'+i,'수정')+btn('remove:'+key+':'+i,'삭제'))}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.location?.address||s.name)}" target="_blank" rel="noopener noreferrer">지도에서 찾기 ↗</a></article>`;
      }).join('')||'<p>등록한 장소가 없어요.</p>';
      if(!alt){
        if(d.stops.some(s=>s.location)){
          map={stops:d.stops,legs:d.stops.slice(1).map(s=>({mode:s.mode,minutes:String(s.travel)}))};
          content+=DateTripMaps.block(map).replace('전체 코스','오늘의 일정').replace('코스 개요','여행 개요');
        }else content+='<p>국내 장소는 검색 결과에서 주소를 선택하면 지도에 표시돼요. 해외 장소는 개별 지도 링크로 확인하세요.</p>';
      }
    }else{
      const key={'예약':'bookings','예산':'costs','준비물':'items'}[tab];
      content=(key==='costs'?money+btn('settings','예산 수정'):'')+`<div class="pr"><h2>${key==='costs'?'지출 내역':key==='items'?`준비물 ${done}/${p.items.length}`:'예약 내역'}</h2>${btn(key,'＋ '+(key==='costs'?'지출':tab)+' 추가',true)}</div>`;
      content+=p[key].map((x,i)=>key==='bookings'?booking(x,i):row(x.name,key==='costs'?won(x.amount):'',(key==='items'?btn('check:'+i,x.done?'✓ 완료':'완료하기',x.done):'')+btn(key+':'+i,'수정')+btn('remove:'+key+':'+i,'삭제'))).join('')||'<p>아직 등록된 항목이 없어요.</p>';
    }
    el.innerHTML=`<div class="pr"><a href="#plans">내 여행 목록</a>${btn('settings','여행 설정')}</div>
      <div class="pcover" style="background-image:linear-gradient(90deg,#10281fdb,transparent),url('/assets/${p.image}.jpg')">
      <b>${delta>0?'D-'+delta:delta===0?'D-DAY':delta+p.days.length>0?'여행 중':'지난 여행'}</b>
      <h1 id="course-title" tabindex="-1">${esc(p.title)}</h1>${p.start} – ${planDate(p.start,p.days.length-1)} · ${p.days.length}일 · ${p.people}명</div>
      <div class="ptabs">${tabs.map(t=>`<button data-plan="tab:${t}" aria-pressed="${tab===t}">${t}</button>`).join('')}</div>${content}`;
    if(map)DateTripMaps.mount(map);
  }
  el.onclick=async e=>{
    const action=e.target.closest('[data-plan]')?.dataset.plan;
    if(!action||busy)return;
    const [key,arg,idx]=action.split(':'),i=Number(arg),q=structuredClone(p),d=q.days[day];
    const redraw=()=>{draw();el.querySelector('.ptabs').scrollIntoView({block:'nearest'})};
    try{
      if(key==='tab'){tab=arg;return redraw()}
      if(key==='day'||key==='open'){day=i;if(key==='open')tab='일정';redraw();el.querySelector('[data-plan="day:'+i+'"]').scrollIntoView({block:'nearest',inline:'nearest'});return}
      if(key==='settings')return planSettings(p,commit);
      if(key==='delete')return planForm('여행을 삭제할까요?','<p>모든 날짜의 일정, 후보, 예약과 지출이 영구 삭제돼요. 원본 코스는 유지돼요.</p>',()=>commit(null),'삭제');
      if(key==='time')return planForm('출발 시간',field('time','출발',d.time,'time','required'),v=>{d.time=v.time;return commit(q)});
      if(key==='use')return planForm('후보를 일정에 반영',planSelect('target','방문 순서',[['end','마지막에 추가'],...d.stops.map((s,j)=>[j,`${j+1}. ${s.name} 교체`])])+'<p>변경 후 앞뒤 구간의 이동 시간을 확인해 주세요.</p>',v=>{
        const s=d.options[i];
        if(v.target==='end'){if(d.stops.length>=8)throw Error('하루 최대 8곳까지 가능해요.');d.stops.push(s);d.options.splice(i,1)}
        else {d.options[i]=d.stops[v.target];d.stops[v.target]=s;resetLeg(d,+v.target+1)}
        return commit(q);
      });
      if(['stops','options'].includes(key))return placeForm(d,key,i,()=>commit(q));
      if(['bookings','costs','items'].includes(key)){
        const x=q[key][i]||{},title={bookings:'예약',costs:'지출',items:'준비물'}[key];
        let html=field('name',title+' 이름',x.name);
        if(key==='bookings')html+=planSelect('day','날짜',dayChoices(q),x.day??day)+field('time','예약 시간',x.time||d.time,'time','required')+field('note','예약 번호 및 메모 (선택)',x.note,'text','maxlength=300');
        if(key==='costs')html+=field('amount','결제 금액 (원)',x.amount,'number','min=1 max=999999999 required');
        return planForm(title+(arg?' 수정':' 추가'),html,v=>{
          const item=key==='bookings'?{...v,day:+v.day}:key==='costs'?{...v,amount:+v.amount}:{...v,done:x.done||false};
          q[key][arg?i:q[key].length]=item;return commit(q);
        });
      }
      if(key==='remove'){
        const list=d[arg]||q[arg];
        return planForm('항목 삭제',`<p>${esc(list[idx].name)} 항목을 삭제할까요?</p>`,()=>{list.splice(+idx,1);if(arg==='stops')resetLeg(d,+idx);return commit(q)},'삭제');
      }
      if(key==='up'){[d.stops[i-1],d.stops[i]]=[d.stops[i],d.stops[i-1]];[i-1,i,i+1].forEach(j=>resetLeg(d,j))}
      else if(key==='park'){d.options.push(d.stops.splice(i,1)[0]);resetLeg(d,i)}
      else if(key==='check')q.items[i].done=!q.items[i].done;
      else return;
      await commit(q);
    }catch(err){toast(err.message)}
  };
  draw();
}
function resetLeg(d,i){if(d.stops[i])Object.assign(d.stops[i],{mode:'미정',travel:0})}
function placeForm(d,key,i,save){
  const list=d[key],s=list[i]||{},alt=key==='options';
  if(!list[i]&&list.length>=(alt?20:8))return toast(alt?'후보는 하루 20곳까지 가능해요.':'하루 최대 8곳까지 가능해요.');
  let place=s.location||null;
  const form=planForm((alt?'후보 장소':'방문 장소')+(list[i]?' 수정':' 추가'),
    planInput('name','장소 이름',s.name,'text','required maxlength=100')+planButton('lookup','국내 주소 검색')+
    `<div class="place-options"></div><p class="address">${esc(place?.address||'검색 없이 이름만 저장할 수도 있어요.')}</p>`+
    planInput('stay','체류 시간 (분)',s.stay??60,'number','min=0 max=1440 required')+
    planSelect('mode','이전 장소에서 이동',transportModes.map(t=>[t,t]),s.mode||'도보')+
    planInput('travel','이동 시간 (분, 첫 장소 제외)',s.travel??0,'number','min=0 max=1440 required')+
    `<label>메모 (선택)<textarea name="note" maxlength="1000">${esc(s.note)}</textarea></label>`,
    v=>{
      const item={...v,stay:+v.stay,travel:+v.travel,location:place};
      if(!alt&&s.name&&s.name!==v.name)resetLeg(d,i+1);
      list[Number.isNaN(i)?list.length:i]=item;
      return save();
    });
  const name=form.elements.name,options=form.querySelector('.place-options'),address=form.querySelector('.address');
  name.oninput=()=>{place=null;options.searchToken=null;options.replaceChildren();address.textContent=''};
  form.querySelector('[data-plan=lookup]').onclick=()=>{
    if(!name.reportValidity())return;
    DateTripMaps.choose(options,name.value.trim(),p=>{place=p;name.value=p.name;address.textContent=p.address;options.replaceChildren()});
  };
}
