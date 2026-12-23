import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import worker from '../dist/server/index.js';
import {openLocalStorage} from '../preview-storage.mjs';

const base='https://demo.test';
const photo=readFileSync('client/assets/seoul-real.jpg');
const jpeg='data:image/jpeg;base64,'+photo.toString('base64');
const course={title:'함께 걷는 성수',region:'성수',duration:'3시간',tag:'감성 카페',image:'forest',desc:'산책 후 커피',photo:jpeg,
  stops:[{name:'서울숲',kind:'산책',note:'동문',photo:jpeg,location:{x:127,y:37,name:'서울숲',address:'서울'}},
    {name:'대림창고',kind:'카페',note:'커피'}],legs:[{mode:'도보',minutes:'15'}]};
const setup=t=>{
  const dir=mkdtempSync(join(tmpdir(),'datetrip-library-'));
  const env=openLocalStorage(dir);
  t.after(()=>{env.close();rmSync(dir,{force:true,recursive:true})});
  const visitors=new Map();
  async function send(who,path='',method='GET',body,extra={}){
    const headers={};
    if(who)Object.assign(headers,{'oai-authenticated-user-id':who,'oai-authenticated-user-email':who+'@example.test'});
    if(method!=='GET')Object.assign(headers,{'Content-Type':'application/json',Origin:base,'X-Datetrip-Account':visitors.get(who)||''});
    const res=await worker.fetch(new Request(base+(path.startsWith('/api/library/')?path:'/api/library'+path),{
      method,headers:{...headers,...extra},body:body?JSON.stringify(body):undefined
    }),env);
    assert.match(res.headers.get('cache-control'),/no-store/);
    return res;
  }
  async function library(who){
    const response=await send(who);
    assert.equal(response.status,200);
    const data=await response.json();
    if(who)visitors.set(who,data.account.key);
    return data;
  }
  return {send,library,dir,env};
};
const newId=()=>'custom-'+crypto.randomUUID();

test('account separation, link access, private copies, link retirement and photo cleanup',async t=>{
  const {send,library,dir,env}=setup(t);
  const a=await library('alice'),b=await library('bob');
  assert.notEqual(a.account.key,b.account.key);
  assert.deepEqual(await library(null),{account:null});
  const id=newId(),path='/courses/'+id;
  const create={revision:0,course:{...course,owner:'bob',_share:'forged'}};
  assert.equal((await send(null,path,'PUT',create)).status,401);
  assert.equal((await send('alice',path,'PUT',create,{Origin:'https://other.test'})).status,403);
  assert.equal((await send('alice',path,'PUT',create,{'X-Datetrip-Account':b.account.key})).status,403);
  const response=await send('alice',path,'PUT',create);
  assert.equal(response.status,201);
  const first=(await response.json()).course;
  assert.equal(first._revision,1);
  assert.equal(first.owner,undefined);
  assert.equal(first._share,null);
  assert.equal((await library('bob')).courses.length,0);
  const raw=env.DB.prepare('SELECT details FROM courses WHERE id=?').bind(id).first();
  assert.ok(!raw.details.includes('base64'));
  assert.equal((await send('bob',path)).status,404);
  assert.equal((await send('bob',first.photo)).status,404);
  assert.equal((await send('bob',path,'DELETE',{revision:1})).status,409);
  assert.equal((await send('bob',path+'/share','POST',{photos:true,notes:true,signed:false,revision:1})).status,409);
  assert.equal((await send('bob','/bookmarks/'+id,'PUT')).status,404);
  assert.equal((await send('alice','/bookmarks/'+id,'PUT')).status,200);
  assert.equal((await send('alice','/bookmarks/recommended-seongsu','PUT')).status,200);
  assert.equal((await library('alice')).saved.length,2);
  const data=await (await send('alice',path+'/share','POST',{photos:true,notes:true,signed:false,revision:1})).json();
  const token=data.course._share;
  assert.ok(/^[a-f0-9]{32}$/.test(token));
  const sharedPath='/shared/'+token;
  const shared=(await (await send(null,sharedPath)).json()).course;
  assert.equal(shared._revision,undefined);
  assert.equal(shared._share,undefined);
  assert.ok(!JSON.stringify(shared).includes(id));
  const cover=await send('bob',shared.photo);
  assert.equal(cover.headers.get('content-type'),'image/jpeg');
  assert.deepEqual(Buffer.from(await cover.arrayBuffer()),photo);
  assert.deepEqual(Buffer.from(await (await send(null,shared.stops[0].photo)).arrayBuffer()),photo);
  const copy='/courses/'+newId();
  assert.equal((await send('bob',copy,'PUT',{revision:0,course})).status,201);
  assert.equal((await send('alice',path+'/share','DELETE',{revision:1,token})).status,200);
  for(const p of [sharedPath,shared.photo,shared.stops[0].photo])assert.equal((await send('bob',p)).status,404);
  const newToken=(await (await send('alice',path+'/share','POST',{photos:true,notes:true,signed:false,revision:1})).json()).course._share;
  assert.notEqual(token,newToken);
  for(const expectedShare of [null,token]){
    const stale=await send('alice',path,'PUT',{revision:1,expectedShare,course});
    assert.equal(stale.status,409);
    assert.equal((await send('bob','/shared/'+newToken)).status,200);
  }
  const edit=await send('alice',path,'PUT',{revision:1,expectedShare:newToken,course:{...course,title:'변경한 코스'}});
  assert.equal(edit.status,200);
  assert.equal((await send('alice',path,'PUT',{revision:1,course})).status,409);
  assert.equal((await send('bob','/shared/'+newToken)).status,404);
  assert.equal((await send('alice',first.photo)).status,404);
  assert.equal((await send('alice',path,'DELETE',{revision:1})).status,409);
  assert.equal((await send('alice',path,'DELETE',{revision:2})).status,200);
  assert.deepEqual((await library('alice')).saved,['recommended-seongsu']);
  const independent=(await library('bob')).courses[0];
  assert.equal(independent.title,course.title);
  assert.deepEqual(Buffer.from(await (await send('bob',independent.photo)).arrayBuffer()),photo);
  assert.equal(readdirSync(join(dir,'photos'),{recursive:true}).filter(n=>n.endsWith('.jpg')).length,2);
});

test('invalid uploads, storage failure and simultaneous writes preserve the previous version',async t=>{
  const {send,library,env}=setup(t);
  await library('alice');
  const path='/courses/'+newId();
  for(const input of [{...course,photo:'https://example.test/test.jpg'},{...course,photo:'data:image/jpeg;base64,AA=='},{...course,stops:[]},{...course,title:' '}])
    assert.equal((await send('alice',path,'PUT',{revision:0,course:input})).status,400);
  assert.equal((await send('alice',path,'PUT',{revision:0,course})).status,201);
  const put=env.BUCKET.put;
  env.BUCKET.put=async()=>{throw Error('simulated failure')};
  assert.equal((await send('alice',path,'PUT',{revision:1,course})).status,503);
  assert.equal((await library('alice')).courses[0]._revision,1);
  env.BUCKET.put=put;
  const results=await Promise.all(['A','B'].map(title=>send('alice',path,'PUT',{revision:1,course:{...course,title}})));
  assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
  const final=(await library('alice')).courses[0];
  assert.equal(final._revision,2);
  assert.deepEqual(Buffer.from(await (await send('alice',final.photo)).arrayBuffer()),photo);
});

test('a new link created during a photo write blocks replacement and keeps the original active',async t=>{
  const {send,library,env}=setup(t);
  await library('alice');
  const path='/courses/'+newId();
  await send('alice',path,'PUT',{course,revision:0});
  let link;
  const put=env.BUCKET.put;
  env.BUCKET.put=async(...args)=>{
    if(!link){
      const created=await send('alice',path+'/share','POST',{photos:true,notes:true,signed:false,revision:1});
      link=(await created.json()).course._share;
    }
    return put(...args);
  };
  const res=await send('alice',path,'PUT',{course:{...course,title:'수정'},revision:1,expectedShare:null});
  assert.equal(res.status,409);
  assert.equal((await send(null,'/shared/'+link)).status,200);
  const current=(await library('alice')).courses[0];
  assert.equal(current._revision,1);
  assert.equal(current.title,course.title);
  assert.equal((await send('alice',current.photo)).status,200);
});

test('editor recovers photos, restores deleted drafts as private copies and respects missing-photo cancellation',async t=>{
  const {send,library}=setup(t);
  const session=await library('alice');
  const {createContext,runInContext}=await import('node:vm');
  const id=newId(),path='/courses/'+id;
  const created=await send('alice',path,'PUT',{revision:0,course});
  const first=(await created.json()).course;
  const records=new Map(),nodes=new Map();
  function node(key){
    if(!nodes.has(key))nodes.set(key,{classList:{add(){},remove(){}},addEventListener(){},querySelector:node,
      focus(){},reportValidity(){return true},innerHTML:'',isConnected:true});
    return nodes.get(key);
  }
  const ctx=createContext({session,first,structuredClone,crypto,URL,AbortSignal,btoa,atob,setTimeout(){},clearTimeout(){},
    sessionStorage:{getItem:k=>records.get(k),setItem:(k,v)=>records.set(k,v),removeItem:k=>records.delete(k)},
    localStorage:{getItem:()=>null,setItem(){}},window:{addEventListener(){},scrollTo(){}},
    document:{querySelector:node,querySelectorAll:()=>[]},location:{hash:'#mine'},
    fetch:(p,init)=>send('alice',p,init.method,init.body?JSON.parse(init.body):undefined,init.headers)
  });
  const run=code=>runInContext(code,ctx);
  run(readFileSync('client/app.js','utf8'));
  run('member=session.account;mine=[first];mode="create";editor(first.id);draft.title="남길 초안"');
  // Wait for real reads from the transient photo store to finish.
  for(let i=0;i<100&&run('editorPhotos.get(draft).size')<2;i++)await new Promise(r=>setTimeout(r,5));
  run('keepDraft()');
  const pending=JSON.parse(records.get(run('draftKey')));
  assert.equal(pending.draft.photo,jpeg);
  assert.equal(pending.draft.stops[0].photo,jpeg);
  assert.equal((await send('alice',path,'DELETE',{revision:1})).status,200);
  const form=()=>{
    node('#course-form').elements=Object.fromEntries(Object.entries(run('draft')).map(([k,value])=>[k,{value}]));
    ctx.document.querySelectorAll=s=>s==='[data-leg]'?[{querySelector:k=>({value:k==='select'?'도보':'15'})}]:[];
  };
  run('leaveEditor();mine=[];editor(first.id)');
  assert.equal(run('copyOnly'),true);
  assert.equal(run('draft.title'),'남길 초안');
  assert.match(node('main').innerHTML,/편집 초안 복구/);
  form();
  await run('submitCourse()');
  const latest=(await library('alice')).courses;
  assert.equal(latest.length,1);
  assert.notEqual(latest[0].id,id);
  assert.equal(latest[0]._share,null);
  assert.equal(latest[0].title,'남길 초안');
  assert.equal((await send('alice',path)).status,404);
  assert.deepEqual(Buffer.from(await (await send('alice',latest[0].stops[0].photo)).arrayBuffer()),photo);
  assert.equal(records.size,0);

  // Previous releases only kept versioned URLs. Don't silently drop them.
  const key=run('draftPrefix()')+'edit:'+id;
  records.set(key,JSON.stringify({...pending,draft:{...first,title:'이전 초안'}}));
  run('editor(first.id)');
  form();
  let prompt='';
  ctx.confirm=message=>{prompt=message;return false};
  await run('submitCourse()');
  assert.match(prompt,/대표 사진/);
  assert.match(prompt,/서울숲/);
  assert.equal(run('draft.title'),'이전 초안');
  assert.equal((await library('alice')).courses.length,1);
  ctx.confirm=()=>true;
  await run('submitCourse()');
  const copy=(await library('alice')).courses.find(c=>c.title==='이전 초안');
  assert.ok(copy);
  assert.equal(copy.photo,undefined);
  assert.equal(copy.stops[0].photo,undefined);
  run('editor(first.id)');
  assert.match(node('main').innerHTML,/코스를 찾을 수 없어요/);
});

test('only selected browser items are copied into the signed-in account',async t=>{
  const {send,library}=setup(t);
  const session=await library('alice');
  const {createContext,runInContext}=await import('node:vm');
  const device={...course,id:newId()};
  const localData=new Map([['datetrip-courses',JSON.stringify([device])],['datetrip-saved',JSON.stringify(['recommended-seongsu',device.id])]]);
  const dummy={classList:{add(){},remove(){}},addEventListener(){},focus(){},querySelector(){return null}};
  const ctx=createContext({session,structuredClone,crypto,URL,AbortSignal,btoa,atob,
    localStorage:{getItem:k=>localData.get(k)??null,setItem:(k,v)=>localData.set(k,v)},
    window:{addEventListener(){},scrollTo(){}},document:{querySelector:()=>dummy,querySelectorAll:()=>[]},location:{hash:'#mine'},
    fetch:(path,init)=>send('alice',path,init.method,init.body?JSON.parse(init.body):undefined,init.headers)
  });
  const run=code=>runInContext(code,ctx);
  run(readFileSync('client/app.js','utf8'));
  run('member=session.account;mine=[];saved=[]');
  assert.equal(run('localCandidates().length'),2);
  assert.equal((await library('alice')).courses.length,0);
  await run('changeBookmark(localCandidates()[1].id,true)');
  assert.equal(run('localCandidates().length'),1);
  assert.deepEqual((await library('alice')).saved,['recommended-seongsu']);
  await run('copyToLibrary(localCandidates()[0],true)');
  const all=await library('alice');
  assert.equal(all.courses.length,1);
  assert.notEqual(all.courses[0].id,device.id);
  assert.equal(all.saved.length,2);
  assert.equal(localData.get('datetrip-courses'),JSON.stringify([device]));
  assert.deepEqual(JSON.parse(localData.get('datetrip-saved')),['recommended-seongsu',device.id]);
});

test('private travel plans: account isolation, validation, version conflicts, deletion',async t=>{
 const {send,library}=setup(t);
 await library('one');await library('two');
 const id=crypto.randomUUID(),path='/plans/'+id;
 const plan={title:'부산',start:'2027-04-01',people:2,budget:30000,image:'water',days:[{time:'09:00',stops:[],options:[]}],costs:[{name:'차',amount:5000}],items:[{name:'우산',done:true}],bookings:[{name:'숙소',day:0,time:'15:00',note:'private'}]};
 const put=(revision,p=plan)=>send('one',path,'PUT',{plan:p,revision});
 assert.equal((await send('',path)).status,401);
 assert.equal((await put(0)).status,200);
 assert.equal((await send('two',path)).status,404);
 assert.equal((await send('two',path,'DELETE',{revision:1})).status,409);
 assert.deepEqual((await (await send('two','/plans')).json()).plans,[]);
 assert.equal((await (await send('one','/plans')).json()).plans[0].count,1);
 assert.equal(JSON.stringify(await library('one')).includes('private'),false);
 assert.equal((await put(1,{...plan,start:'2027-02-30'})).status,400);
 assert.equal((await put(1,{...plan,budget:-1})).status,400);
 assert.equal((await put(1)).status,200);
 assert.equal((await put(1)).status,409);
 assert.deepEqual((await (await send('one',path)).json()).plan,plan);
 assert.equal((await send('one',path,'DELETE',{revision:2})).status,200);
 assert.equal((await send('one',path)).status,404);
});

test('v6 private share defaults, explicit options, legacy and expiry apply to photo reads',async t=>{
 const {send,library,env}=setup(t);await library('a');await library('b');
 const id=newId(),path='/courses/'+id;
 await send('a',path,'PUT',{revision:0,course});
 const share=async body=>(await (await send('a',path+'/share','POST',{revision:1,...body})).json()).course;
 const c=await share({});
 const url='/shared/'+c._share;
 assert.equal((await send(null,url)).status,404);
 const redacted=(await (await send('b',url)).json()).course;
 assert.equal(redacted.photo,undefined);assert.equal(redacted.stops[0].note,'');
 assert.equal((await send('b',url+'/photo/cover?v=1')).status,404);
 const full=await share({photos:true,notes:true,token:c._share,days:1});
 const link='/shared/'+full._share;
 assert.equal((await send('b',url)).status,404);
 const visible=(await (await send('b',link)).json()).course;
 assert.equal(visible.stops[0].note,'동문');
 assert.equal((await send('b',visible.photo)).status,200);
 env.DB.prepare("UPDATE courses SET sharing=json_set(sharing,'$.expires',1) WHERE id=?").bind(id).run();
 assert.equal((await send('b',visible.photo)).status,404);
 assert.equal((await send('b',link)).status,404);
 env.DB.prepare('UPDATE courses SET sharing=NULL WHERE id=?').bind(id).run();
 assert.equal((await send(null,link)).status,404);
});
test('v6 account isolation, support, consent, admin, export and erasure',async t=>{
 const {send,library,env}=setup(t);
 env.DATETRIP_ADMIN_EMAIL='manager@example.test';
 for(const u of ['a','b','manager'])await library(u);
 const post=(u,k,v)=>send(u,'/beta/'+k,'POST',v);
 const read=async(u,k='me')=>(await send(u,'/beta/'+k)).json();
 assert.equal((await send('a','/beta/admin')).status,403);
 assert.equal((await post('b','admin',{entries:[]})).status,403);
 assert.equal((await post('manager','admin',{entries:[{id:'recommended-seongsu',title:'숲',desc:'산책',visible:true}]})).status,200);
 assert.equal((await (await send(null,'/catalog')).json()).entries[0].title,'숲');
 await post('a','event',{name:'open_plan'});
 assert.deepEqual((await read('manager','admin')).stats,[]);
 await post('a','profile',{nickname:'하루',analytics:true});
 await post('a','event',{name:'open_plan'});
 assert.equal((await read('manager','admin')).stats[0].n,1);
 assert.equal((await post('a','event',{name:'private memo'})).status,400);
 for(const u of ['a','b','a'])await post(u,'place',{name:'서울숲',region:'성수'});
 assert.equal((await read('a')).places.length,1);
 await post('a','help',{message:'도움'});
 const ticket=(await read('a')).support[0].id;
 assert.equal((await read('b')).support.length,0);
 await post('manager','admin',{ticket,reply:'확인'});
 assert.equal((await read('a')).support[0].reply,'확인');
 const c=(await (await send('a','/courses/'+newId(),'PUT',{revision:0,course})).json()).course;
 await send('a','/bookmarks/recommended-seongsu','PUT');
 await send('a','/plans/'+crypto.randomUUID(),'PUT',{revision:0,plan:{title:'부산',start:'2027-01-01',people:1,budget:100,image:'water',days:[{time:'09:00',stops:[],options:[]}],costs:[],items:[],bookings:[]}});
 assert.equal((await read('a','export')).plans.length,1);
 assert.equal((await read('b','export')).plans.length,0);
 assert.equal((await send('a','/beta/account','DELETE',{confirm:''})).status,400);
 assert.equal((await send('a','/beta/account','DELETE',{confirm:'탈퇴합니다'})).status,200);
 assert.equal((await read('a','export')).plans.length,0);
 assert.equal((await read('a')).support.length,0);
 assert.equal((await read('a')).places.length,0);
 assert.equal((await read('b')).places.length,1);
 assert.equal((await library('a')).saved.length,0);
 assert.equal((await send('a',c.photo)).status,404);
 assert.equal((await read('manager','admin')).cleanup,0);
});
test('v6 map limit is enforced before upstream calls and isolated per visitor',async t=>{
 const {env}=setup(t);
 const call=user=>worker.fetch(new Request(base+'/api/route?mode=bad',{headers:{'oai-authenticated-user-id':user}}),env);
 const m=Math.floor(Date.now()/60000);
 for(let i=0;i<60;i++)await call('a');
 if(Math.floor(Date.now()/60000)===m)assert.equal((await call('a')).status,429);
 assert.notEqual((await call('b')).status,429);
});
test('v6 recommendation snapshots exclude private fields and support bookmarking',async t=>{
 const {send,env,library}=setup(t);
 env.DATETRIP_ADMIN_EMAIL='editor@example.test';
 await library('editor');await library('reader');
 const id=newId();
 await send('editor','/courses/'+id,'PUT',{course,revision:0});
 assert.equal((await send('reader','/beta/admin','POST',{feature:id})).status,403);
 assert.equal((await send('editor','/beta/admin','POST',{feature:id})).status,200);
 const item=(await (await send(null,'/catalog')).json()).additions[0];
 assert.equal(item.stops[0].note,'');assert.equal(item.photo,undefined);
 assert.equal(item.stops[0].photo,undefined);assert.notEqual(id,item.id);
 assert.equal((await send('reader','/bookmarks/'+item.id,'PUT')).status,200);
});
test('v6 blocks imported JPEGs containing embedded GPS tags',async t=>{
 const {library,send}=setup(t);await library('a');
 const gps='data:image/jpeg;base64,'+Buffer.concat([photo.subarray(0,8),Buffer.from('GPSLatitude'),photo.subarray(8)]).toString('base64');
 const res=await send('a','/courses/'+newId(),'PUT',{revision:0,course:{...course,photo:gps}});
 assert.equal(res.status,400);
 assert.match((await res.json()).error,/위치 정보/);
});

test('failed photo removal closes both links immediately and can be retried by the administrator',async t=>{
 const {send,env,library}=setup(t);
 env.DATETRIP_ADMIN_EMAIL='manager@example.test';
 for(const user of ['owner','reader','manager'])await library(user);
 const path='/courses/'+newId();
 const original=(await (await send('owner',path,'PUT',{course,revision:0})).json()).course;
 const shared=(await (await send('owner',path+'/share','POST',{revision:1,photos:true})).json()).course;
 const link='/shared/'+shared._share;
 const copy=(await (await send('reader',link)).json()).course;
 assert.equal((await send('reader',copy.photo)).status,200);
 const remove=env.BUCKET.delete;
 env.BUCKET.delete=async()=>{throw Error('temporary')};
 assert.equal((await send('owner',path,'DELETE',{revision:1})).status,200);
 for(const [user,url] of [['reader',link],['reader',copy.photo],['owner',original.photo]])
   assert.equal((await send(user,url)).status,404);
 const pending=async()=>(await (await send('manager','/beta/admin')).json()).cleanup;
 assert.equal(await pending(),1);
 env.BUCKET.delete=remove;
 assert.equal((await send('reader','/beta/admin','POST',{cleanup:true})).status,403);
 assert.equal((await send('manager','/beta/admin','POST',{cleanup:true})).status,200);
 assert.equal(await pending(),0);
});

test('guest photo links are device-managed snapshots with independent expiry and revocation',async t=>{
 const {send,env,dir,library}=setup(t);
 const key='a'.repeat(64),other='b'.repeat(64);
 const command=(action,body={},extra={})=>send(null,'/guest/'+action,'POST',{key,...body},extra);
 const input={course:{...course,id:newId()},days:7,photos:true};
 assert.equal((await command('create',input,{Origin:'https://other.test'})).status,403);
 assert.equal((await command('create',{...input,days:0})).status,400);
 const result=await command('create',input);
 assert.equal(result.status,201);
 const {token,expires}=await result.json();
 assert.match(token,/^[a-f0-9]{32}$/);
 const path='/shared/'+token;
 assert.equal((await command('create',input)).status,409);
 assert.equal((await (await command('list')).json()).links[0].token,token);
 assert.deepEqual((await (await command('list',{key:other})).json()).links,[]);
 const shared=(await (await send(null,path)).json()).course;
 assert.equal(shared.id,'received');
 assert.equal(shared.stops[0].note,'');
 assert.ok(!JSON.stringify(shared).includes(key));
 assert.equal((await library('third')).courses.length,0);
 for(const url of [shared.photo,shared.stops[0].photo]){
   assert.deepEqual(Buffer.from(await (await send(null,url)).arrayBuffer()),photo);
 }
 for(const action of ['change','stop']){
   assert.equal((await command(action,{key:other,token,days:30})).status,404);
   assert.equal((await command(action,{key:token,token,days:30})).status,403);
 }
 assert.ok((await (await command('change',{token,days:30})).json()).expires>expires);
 assert.ok((await (await command('change',{token,days:1})).json()).expires<expires);
 assert.equal((await send(null,path)).status,200);
 assert.equal((await command('stop',{token})).status,200);
 for(const url of [path,shared.photo,shared.stops[0].photo])assert.equal((await send(null,url)).status,404);
 const next=await (await command('create',{...input,notes:true,photos:false})).json();
 assert.notEqual(next.token,token);
 const redacted=(await (await send(null,'/shared/'+next.token)).json()).course;
 assert.equal(redacted.photo,undefined);
 assert.equal(redacted.stops[0].note,'동문');
 const row=env.DB.prepare('SELECT * FROM guest_links WHERE share_token=?').bind(next.token).first();
 assert.equal(row.slots,'[]');assert.notEqual(row.manager,key);
 assert.equal((await command('stop',{token:next.token})).status,200);
 const final=await (await command('create',input)).json();
 const expired='/shared/'+final.token;
 const cover=(await (await send(null,expired)).json()).course.photo;
 env.DB.prepare('UPDATE guest_links SET expires=1').bind().run();
 assert.equal((await send(null,expired)).status,404);
 assert.equal((await send(null,cover)).status,404);
 assert.equal((await command('change',{token:final.token,days:7})).status,404);
 assert.deepEqual((await (await command('list')).json()).links,[]);
 assert.equal(env.DB.prepare('SELECT count(*) AS n FROM guest_links').bind().first().n,0);
 assert.equal(readdirSync(join(dir,'photos'),{recursive:true}).filter(x=>x.endsWith('.jpg')).length,0);
});
