import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInContext,createContext} from 'node:vm';
import {webcrypto} from 'node:crypto';
const source=readFileSync('client/app.js','utf8');
const records=new Map();
const localStorage={getItem:key=>records.get(key)??null,setItem:(key,value)=>records.set(key,value)};
const read=()=>JSON.parse(records.get('datetrip-courses'));
let queue=Promise.resolve();
const locks={request:(name,fn)=>queue=queue.then(fn)};
function tab(){
  const nodes=new Map(),session=new Map(),handlers={};
  function node(key){
    if(!nodes.has(key))nodes.set(key,{classList:{add(){},remove(){}},value:'',textContent:'',innerHTML:'',isConnected:true,
      addEventListener(type,fn){handlers[key+type]=fn},querySelector:node,showModal(){},reportValidity(){return true},focus(){this.focused=true},scrollIntoView(){}});
    return nodes.get(key);
  }
  const ctx=createContext({localStorage,sessionStorage:{getItem:k=>session.get(k),setItem:(k,v)=>session.set(k,v),removeItem:k=>session.delete(k)},
    crypto:webcrypto,navigator:{locks},window:node('window'),document:{querySelector:node,querySelectorAll:()=>[]},location:{href:'https://example.test/',hash:'#trip/missing'},
    structuredClone,URL,TextEncoder,TextDecoder,btoa,atob,setTimeout(){},clearTimeout(){}});
  ctx.window.scrollTo=()=>{};
  const run=js=>runInContext(js,ctx);
  run(source);
  const navigate=hash=>{ctx.location.hash=hash;run('route()')};
  const form=(title)=>{
    node('#course-form').elements=Object.fromEntries(Object.entries({...run('draft'),title}).map(([k,value])=>[k,{value}]));
    ctx.document.querySelectorAll=s=>s==='[data-leg]'?run('draft.legs').map(x=>({querySelector:n=>({value:n==='select'?x.mode:x.minutes})})):[];
  };
  return {run,node,navigate,form,handlers,ctx};
}
const a=tab(),b=tab();
await Promise.all([a.run("shared={...samples[3],id:'custom-A'};saveCourse(shared.id)"),b.run("shared={...samples[4],id:'custom-B'};saveCourse(shared.id)")]);
assert.equal(read().length,2);
assert.equal(JSON.parse(records.get('datetrip-saved')).length,2);
await Promise.all([a.run("saveCourse('recommended-seongsu')"),b.run("saveCourse('recommended-jeongdong')")]);
assert.equal(JSON.parse(records.get('datetrip-saved')).length,4);
const recent=a.run("({...recommended[0],id:'custom-recent',title:'최근 수정본'})");
await a.run("updateLibrary(()=>storeCourse({...recommended[0],id:'custom-recent',title:'최근 수정본'}))");
b.navigate('#shared/'+b.run("encodeCourse(withoutPhotos({...recommended[0],id:'custom-recent',title:'과거 공유본'}))"));
assert.ok(!b.node('main').innerHTML.includes('data-edit='));
await b.run("saveCourse('custom-recent')");
assert.deepEqual(read().find(c=>c.id===recent.id),structuredClone(recent));
assert.notEqual(read()[0].id,recent.id);assert.equal(read()[0].title,'과거 공유본');
a.navigate('#edit/custom-recent');b.navigate('#edit/custom-recent');a.form('A 수정');b.form('B 수정');
await a.run('submitCourse()');await b.run('submitCourse()');
assert.equal(read().find(c=>c.id===recent.id).title,'A 수정');
assert.match(b.node('#form-error').textContent,/다른 탭/);
await b.run('submitCourse({copy:true})');
assert.equal(read()[0].title,'B 수정');assert.notEqual(read()[0].id,recent.id);
assert.equal(read().find(c=>c.id===recent.id).title,'A 수정');
a.navigate('#edit/custom-recent');a.run("draft.title='수정 중'");a.navigate('#create');
assert.notEqual(a.run('draft.id'),recent.id);assert.equal(a.run('draft.title'),'');
a.run("draft.title='신규 초안'");a.navigate('#edit/custom-recent');assert.equal(a.run('draft.title'),'수정 중');
a.navigate('#create');assert.equal(a.run('draft.title'),'신규 초안');
a.run("draft.region='성수'; draft.desc='설명'; draft.stops[0].name='서울숲'; draft.stops[1].name='카페'");
a.form('신규 코스');const before=read().length;await a.run('submitCourse()');assert.equal(read().length,before);
assert.match(a.node('#form-error').textContent,/서울숲, 카페/);
await a.run('submitCourse({incomplete:true})');assert.equal(read().length,before+1);
a.run("shared={...newDraft(),title:'긴 한글 코스',region:'성수',desc:'가'.repeat(250),legs:Array.from({length:7},()=>({mode:'도보',minutes:'10'})),stops:Array.from({length:8},()=>({name:'가'.repeat(70),kind:'산책',note:'가'.repeat(300),location:{name:'가'.repeat(100),address:'가'.repeat(200),x:127,y:37}}))};shareCourse(shared.id)");
assert.ok(a.run('validCourse(shared)'));assert.ok(a.node('#copy-link').hidden);assert.equal(a.node('#share-url').value,'');
assert.equal(typeof a.node('#export-course').onclick,'function');
a.ctx.location.href='https://example.test/?source=private#mine';
a.run("shared=null;shareCourse('custom-recent')");assert.equal(a.node('#copy-link').hidden,false);
const address=a.node('#share-url').value;
assert.equal(new URL(address).search,'');
b.navigate(new URL(address).hash);assert.equal(b.run('shared.title'),'A 수정');assert.ok(!b.run('hasPhotos(shared)'));
const initialHash=b.ctx.location.hash;b.handlers['.skipclick']({preventDefault(){}});assert.equal(b.ctx.location.hash,initialHash);assert.ok(b.node('main').focused);
records.set('datetrip-courses','broken');assert.equal(await a.run("updateLibrary(()=>storeCourse(samples[3]))"),false);
assert.equal(records.get('datetrip-courses'),'broken');
console.log('PASS: cross-tab records and bookmarks, old links, conflicting edits, draft separation, location warnings, long and normal shares, keyboard skip and unreadable storage.');
