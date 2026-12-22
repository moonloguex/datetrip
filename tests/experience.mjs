import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';

const nodes=new Map(),records=new Map(),history={state:null,replaceState(s){this.state=s}};
let download,accept=false;
function node(key){
  if(!nodes.has(key))nodes.set(key,{innerHTML:'',classList:{add(){},remove(){}},addEventListener(){},click(){},focus(){this.focused=true}});
  return nodes.get(key);
}
class LocalUrl extends URL{
  static createObjectURL(blob){download=blob;return 'blob:download'}
}
const ctx=createContext({
  window:{history,scrollY:0,scrollTo({top}){this.scrollY=top},addEventListener(){}},
  location:{hash:''},document:{querySelector:node,querySelectorAll:()=>[],createElement:node},
  localStorage:{getItem:k=>records.get(k)??null,setItem:(k,v)=>records.set(k,v)},
  setTimeout(){},clearTimeout(){},URL:LocalUrl,Blob,btoa,structuredClone,confirm:()=>accept,
  fetch:async url=>new Response(readFileSync('client'+url))
});
const run=js=>runInContext(js,ctx);
run(readFileSync('client/app.js','utf8'));
const list=()=>node('#results').innerHTML;
assert.equal(node('#result-count').textContent,'30개');
assert.doesNotMatch(list(),/trip\/seongsu-slow/);
run("showExamples=true;renderCards()");
assert.match(list(),/trip\/seongsu-slow/);
run("category='감성 카페';region='성수';query='서울 숲';durationFilter='4시간';renderCards()");
assert.match(list(),/trip\/recommended-seongsu/);
assert.doesNotMatch(list(),/trip\/recommended-seochon/);
run("window.scrollY=491;rememberListing(recommended[0].id)");
const initial=history.state;
function go(hash,state=null){ctx.location.hash=hash;history.state=state;run('route()')}
go('#trip/recommended-seongsu');
assert.match(node('main').innerHTML,/서울숲카페거리/);
assert.equal(node('main').innerHTML.match(/seoul-real.jpg/g).length,1);
assert.match(node('main').innerHTML,/Christian Bolz/);
go('#');
assert.equal(ctx.window.scrollY,491);
assert.equal(run('query'),'서울 숲');
assert.equal(run('durationFilter'),'4시간');
go('#trip/recommended-seongsu');
go('',initial);
assert.equal(run('category'),'감성 카페');
assert.equal(run('region'),'성수');
run("durationFilter='2시간';renderCards()");
assert.match(list(),/검색 조건 초기화/);
go('#saved');
assert.equal(run('query'),'');
run("rememberListing(recommended[0].id)");
go('#trip/recommended-seongsu');
assert.match(node('main').innerHTML,/저장한 코스로 돌아가기/);

for(let i=0;i<30;i++){
  await run('exportCourse(recommended['+i+'])');
  const file=JSON.parse(await download.text());
  assert.equal(file.course.photo,file.course.stops.find(s=>s.photo)?.photo);
  assert.equal(file.course.photo,'data:image/jpeg;base64,'+readFileSync('client'+run('coursePhoto(recommended['+i+'])'),'base64'));
  ctx.imported=file.course;
  assert.ok(run('validCourse(imported)'));
  assert.equal(run('hasPhotos(recommended['+i+'])'),false);
}
run("storeCourse({...imported,id:'custom-one'});storeCourse({...imported,id:'custom-two'});storeBookmarks(['custom-one','custom-two'])");
go('#mine');go('#trip/custom-one');
assert.match(node('main').innerHTML,/나의 코스로 돌아가기/);
assert.match(node('main').innerHTML,/링크 공유 · 사진 제외/);
assert.match(node('main').innerHTML,/사진 포함 파일/);
await run('deleteCourse(activeCourse)');
assert.equal(run('mine.length'),2);
accept=true;
await run('deleteCourse(activeCourse)');
assert.deepEqual(JSON.parse(records.get('datetrip-courses')).map(c=>c.id),['custom-two']);
assert.deepEqual(JSON.parse(records.get('datetrip-saved')),['custom-two']);
console.log('PASS: filters, list and scroll restoration, credits, standalone photo export, and confirmed course removal.');

const calls=[];
const search=createContext({window:{},location:{protocol:'http:'},URLSearchParams,AbortSignal,
  fetch:async url=>{
    const q=new URL(url,'http://local').searchParams.get('q');
    calls.push(q);
    return Response.json({places:q==='성수 서울숲'?[]:[{name:q,address:'<address>'}]});
  }
});
runInContext(readFileSync('client/maps.js','utf8'),search);
let picked,select;
const options={isConnected:true,querySelectorAll(){return [{addEventListener(event,cb){select=cb}}]}};
const choose=search.window.DateTripMaps.choose;
await choose(options,'성수 서울숲',p=>picked=p,'서울숲');
assert.deepEqual(calls,['성수 서울숲','서울숲']);
assert.match(options.innerHTML,/&lt;address&gt;/);
select();assert.equal(picked.name,'서울숲');
const pending=choose(options,'old',p=>picked=p);
options.searchToken=null;
await pending;
assert.doesNotMatch(options.innerHTML,/old/);
console.log('PASS: location fallback, safe rendering, and stale search cancellation.');
