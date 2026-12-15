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
  assert.equal((await send('bob',path+'/share','POST',{revision:1})).status,409);
  assert.equal((await send('bob','/bookmarks/'+id,'PUT')).status,404);
  assert.equal((await send('alice','/bookmarks/'+id,'PUT')).status,200);
  assert.equal((await send('alice','/bookmarks/recommended-seongsu','PUT')).status,200);
  assert.equal((await library('alice')).saved.length,2);
  const data=await (await send('alice',path+'/share','POST',{revision:1})).json();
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
  const newToken=(await (await send('alice',path+'/share','POST',{revision:1})).json()).course._share;
  assert.notEqual(token,newToken);
  const edit=await send('alice',path,'PUT',{revision:1,course:{...course,title:'변경한 코스'}});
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
