import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
import {readFileSync} from 'node:fs';
const config={KAKAO_REST_API_KEY:'server-only-example',KAKAO_JAVASCRIPT_KEY:'public-example'};
const get=(path,init)=>worker.fetch(new Request('https://demo.test'+path,init),config);
for(const name of ['index.html','maps.js','app.js','style.css','assets/DateTripUI.woff2','assets/forest.jpg','assets/seoul-walk.jpg','assets/seoul-real.jpg','assets/tongin-real.jpg','assets/deoksu-real.jpg']){
  const res=await get(name==='index.html'?'/':'/'+name);
  assert.equal(res.status,200);
  assert.ok(Buffer.from(await res.arrayBuffer()).equals(readFileSync('client/'+name)));
  const tag=res.headers.get('etag');
  assert.ok(tag);
  const cached=await get('/'+name,{headers:{'If-None-Match':tag}});
  assert.equal(cached.status,304);
  assert.equal(cached.body,null);
  assert.equal((await get('/'+name,{headers:{'If-None-Match':'"old"'}})).status,200);
}
assert.equal((await get('/assets/PretendardVariable.woff2')).status,404);
assert.equal((await get('/api/map-config',{method:'POST'})).status,405);
assert.equal((await get('/api/map-config',{headers:{Origin:'https://other.test'}})).status,403);
assert.deepEqual(await (await get('/api/map-config')).json(),{enabled:true,javascriptKey:'public-example'});
assert.equal((await get('/api/places?q=')).status,400);
assert.equal((await get('/api/route?mode=unknown')).status,400);
assert.equal((await get('/unknown')).status,404);
console.log('PASS: Worker serves the frontend and validated map endpoints without exposing server credentials.');
