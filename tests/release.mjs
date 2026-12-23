import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
import worker from '../dist/server/index.js';

function page(overrides={}){
  const nodes=new Map(),events={};
  function node(key){
    if(!nodes.has(key))nodes.set(key,{
      innerHTML:'',classList:{add(){},remove(){}},querySelector:node,querySelectorAll:()=>[],
      addEventListener(type,fn){(events[key+type]??=[]).push(fn)},focus(){},scrollIntoView(){},isConnected:true
    });
    return nodes.get(key);
  }
  const ctx=createContext({
    window:{history:{replaceState(){}},scrollTo(){},addEventListener(){}},navigator:{},
    location:{hash:'',hostname:'qa.test'},document:{querySelector:node,querySelectorAll:()=>[],createElement:node,addEventListener(){}},
    localStorage:{getItem:()=>null,setItem(){}},setTimeout(){},clearTimeout(){},URL,structuredClone,btoa,crypto,...overrides
  });
  const run=js=>runInContext(js,ctx);
  run(readFileSync('client/app.js','utf8'));
  return {ctx,node,events,run};
}

test('mobile photos are resized, temporary resources released and invalid inputs rejected',async()=>{
  const {ctx,node}=page();
  const file={type:'image/jpeg',size:2048};
  const released=[],sizes=[];
  ctx.URL={createObjectURL:()=>'blob:test',revokeObjectURL:u=>released.push(u)};
  ctx.Image=class{naturalWidth=4000;naturalHeight=3000;async decode(){}};
  const canvas=node('canvas');
  canvas.getContext=()=>({drawImage(){},fillRect(){}});
  const small='data:image/jpeg;base64,/9j/2Q==';
  canvas.toDataURL=()=>{sizes.push([canvas.width,canvas.height]);return canvas.width>800?'data:image/jpeg;base64,'+'A'.repeat(160000):small};
  assert.equal(await ctx.compressPhoto(file),small);
  assert.deepEqual(sizes[0],[1000,750]);
  assert.deepEqual(sizes.at(-1),[760,570]);
  assert.equal(canvas.width+canvas.height,0);
  await assert.rejects(ctx.compressPhoto({...file,size:0}),/내용이 없는/);
  await assert.rejects(ctx.compressPhoto({...file,size:10485761}),/10MB/);
  assert.equal(await ctx.compressPhoto({...file,type:'image/heic'}),small);
  assert.equal(await ctx.compressPhoto({...file,type:'',name:'IMG.HEIF'}),small);
  await assert.rejects(ctx.compressPhoto({...file,type:'image/gif'}),/JPG/);
  ctx.Image=class{naturalWidth=8000;naturalHeight=6000;async decode(){}};
  await assert.rejects(ctx.compressPhoto(file),/화소/);
  ctx.Image=class{async decode(){throw Error('decode')}};
  await assert.rejects(ctx.compressPhoto(file),/읽지 못했/);
  await assert.rejects(ctx.compressPhoto({...file,type:'image/heic'}),/JPG로 변환/);
  assert.equal(released.length,6);
});

test('processing a photo locks competing changes and cannot update a different draft',async()=>{
  const {ctx,node,run,events}=page();
  const input={dataset:{photo:'cover'},files:[{}],value:'sample.jpg'};
  const submit={disabled:false};
  node('#course-form').querySelectorAll=()=>[input,submit];
  let ready,count=0;
  ctx.compressPhoto=()=>{count++;return new Promise(resolve=>{ready=resolve})};
  const change=events.mainchange.at(-1);
  run('draft=newDraft()');
  const original=run('draft');
  const first=change({target:input});
  assert.ok(submit.disabled&&input.disabled);
  await change({target:input});
  assert.equal(count,1);
  run('draft=newDraft()');
  ready('data:image/jpeg;base64,/9j/2Q==');
  await first;
  assert.ok(!original.photo&&!run('draft.photo'));
  assert.ok(!submit.disabled&&!input.disabled);
  assert.equal(input.value,'');
});

test('device share handles feature checks, cancel, copy fallback and local-only links',async()=>{
  const {ctx,node}=page();
  const send=node('#device-share'),message=node('#share-feedback');
  const url='https://qa.test/#trip/recommended-seongsu';
  const setup=()=>ctx.prepareDeviceShare('성수 산책',url);
  setup();assert.ok(send.hidden);
  let shared;
  ctx.navigator.share=async data=>{shared=data};
  ctx.navigator.canShare=()=>{throw Error()};
  setup();assert.ok(send.hidden);
  ctx.navigator.canShare=()=>true;
  setup();assert.equal(send.hidden,false);
  await send.onclick();
  assert.equal(shared.url,url);assert.equal(shared.title,'성수 산책');
  ctx.navigator.share=async()=>{throw Object.assign(Error(),{name:'AbortError'})};
  await send.onclick();
  assert.equal(message.textContent,'');
  ctx.navigator.share=async()=>{throw Error('unavailable')};
  await send.onclick();
  assert.match(message.textContent,/복사/);
  assert.equal(send.disabled,false);
  ctx.location.hostname='127.0.0.1';setup();
  assert.equal(send.hidden,true);assert.match(message.textContent,/이 기기/);
});

test('slow account lookup falls back to local content with reconnect and preserves write timeout',async()=>{
  const timeouts=[];
  const {ctx,run,node}=page({
    location:{hash:'',protocol:'https:'},AbortSignal:{timeout:n=>{timeouts.push(n)}},
    fetch:async()=>{throw Object.assign(Error(),{name:'TimeoutError'})}
  });
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(run('libraryUnavailable'),true);
  assert.match(node('#account-access').innerHTML,/다시 연결/);
  assert.match(node('#results').innerHTML,/recommended-seongsu/);
  run('member={key:"test"}');
  await assert.rejects(ctx.libraryRequest('/courses/test','PUT',{}),/다시 시도/);
  assert.deepEqual(timeouts,[8000,25000]);
});

test('home shows recommendations immediately, preserving the typed filter when the library arrives',async()=>{
  let ready;
  const {run,node,events}=page({
    location:{hash:'',protocol:'https:'},AbortSignal,fetch:()=>new Promise(resolve=>{ready=resolve}),
    localStorage:{getItem:k=>k==='datetrip-saved'?'["recommended-seongsu"]':null}
  });
  assert.ok(run('libraryBusy'));
  assert.match(node('#results').innerHTML,/recommended-seongsu/);
  assert.match(node('#results').innerHTML,/class="save" disabled/);
  assert.equal(run('saved.length'),0);
  events['#searchinput'][0]({target:{value:'성수'}});
  const content=node('main').innerHTML;
  ready(Response.json({account:{key:'one'},courses:[],saved:['recommended-seochon']}));
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(run('libraryBusy'),false);
  assert.equal(run('query'),'성수');
  assert.equal(node('main').innerHTML,content);
  assert.doesNotMatch(node('#results').innerHTML,/recommended-seochon|class="save" disabled/);
  assert.equal(run('saved.join()'),'recommended-seochon');
});

test('shared links lead back to discovery and expired links get their own heading and page title',async()=>{
  const {run,node,ctx}=page({
    location:{protocol:'https:',hash:'#mine',pathname:'/'},AbortSignal,
    fetch:async()=>Response.json({account:null})
  });
  await new Promise(resolve=>setImmediate(resolve));
  ctx.fetch=async()=>Response.json({course:run('recommended[0]')});
  await run("openShared('a'.repeat(32),routeNumber)");
  assert.match(node('main').innerHTML,/코스 발견으로 돌아가기/);
  ctx.fetch=async()=>Response.json({error:'공유가 끝난 코스예요.'},{status:404});
  ctx.location.hash='#s/'+'b'.repeat(32);
  run('route()');
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(node('main').innerHTML,/공유가 끝난 코스/);
  assert.match(ctx.document.title,/공유 코스를 열 수 없어요/);
  assert.ok(node('main').innerHTML.includes('signin-with-chatgpt?return_to='+encodeURIComponent('/'+ctx.location.hash)));
  run("member={key:'demo'}");
  await run("openShared('b'.repeat(32),routeNumber)");
  assert.doesNotMatch(node('main').innerHTML,/로그인 후 다시 열기/);
});

test('degraded storage logs only a category, response status and timing',async t=>{
  const messages=[];
  t.mock.method(console,'warn',line=>messages.push(JSON.parse(line)));
  const req=new Request('https://qa.test/api/library',{headers:{
    'oai-authenticated-user-id':'fixture','oai-authenticated-user-email':'fixture@example.test'
  }});
  const res=await worker.fetch(req,{});
  assert.equal(res.status,503);
  assert.equal(messages.length,1);
  assert.deepEqual(messages[0],{event:'datetrip_api',area:'library',status:503,ms:messages[0].ms});
  assert.ok(Number.isFinite(messages[0].ms));
});

test('guest access to privacy, terms and email support works without an account',async()=>{
  const {run,node}=page();
  run(readFileSync('client/beta.js','utf8'));
  for(const key of ['privacy','terms','help']){
    await run("betaRender('"+key+"',document.querySelector('main'))");
    assert.match(node('main').innerHTML,/mailto:moonloguex@gmail\.com/);
    if(key==='privacy')assert.match(node('main').innerHTML,/확인되지 않았습니다/);
  }
});

test('returning to a revoked link removes the visible shared content',async()=>{
  const {ctx,run,node}=page({
    location:{protocol:'https:',hash:'',pathname:'/'},AbortSignal,
    fetch:async()=>Response.json({account:null})
  });
  await new Promise(resolve=>setImmediate(resolve));
  ctx.location.hash='#s/'+'e'.repeat(32);
  ctx.fetch=async()=>Response.json({course:run('recommended[0]')});
  await run("openShared('e'.repeat(32),routeNumber)");
  assert.match(node('main').innerHTML,/서울숲/);
  node('#share-dialog').close=()=>{};
  ctx.fetch=async path=>path.endsWith('/library')?Response.json({account:null}):Response.json({error:'공유 종료'},{status:404});
  await run('refreshMember()');
  await new Promise(resolve=>setImmediate(resolve));
  assert.doesNotMatch(node('main').innerHTML,/서울숲/);
  assert.match(node('main').innerHTML,/공유 종료/);
});
