import assert from 'node:assert/strict';
import {routeAPI,normalizeRoute,modeCode} from '../route-api.mjs';
const points=[[127,37],[127.01,37.01]],step={properties:{guidance:'걷기',type:'WALKING'},path:{points}},props={totalDistance:1000,totalTime:600};
const walk={status:'OK',route:{properties:props,legs:[{steps:[step]}]}},traffic={status:'OK',routes:[{properties:props,steps:[step]}]},car={routes:[{result_code:0,summary:{distance:1000,duration:600},sections:[{roads:[{vertexes:points.flat()}]}]}]};
for(const [mode,payload] of [['walk',walk],['bicycle',walk],['traffic',traffic],['car',car]]){
 const result=await routeAPI(new URL(`http://local/api/route?mode=${mode}&from=127,37&to=127.01,37.01`),{KAKAO_REST_API_KEY:'test-secret'},async(url,opts)=>{assert.equal(opts.headers.Authorization,'KakaoAK test-secret');assert.equal(url.hostname,mode==='car'?'apis-navi.kakaomobility.com':'dapi.kakao.com');if(mode==='traffic')assert.equal(url.pathname,'/v2/routing/publictraffic');return Response.json(payload)});
 assert.equal(result.status,200);const data=await result.json();assert.equal(data.seconds,600);assert.deepEqual(data.segments[0].points,points);assert.ok(!JSON.stringify(data).includes('test-secret'));
}
assert.equal(modeCode('택시'),'car');assert.equal(modeCode('미정'),undefined);
assert.throws(()=>normalizeRoute({status:'NO_RESULTS'},'traffic'));
assert.equal((await routeAPI(new URL('http://local/api/route?mode=walk&from=oops&to=127,37'),{KAKAO_REST_API_KEY:'test'})).status,400);
assert.equal((await routeAPI(new URL('http://local/api/places?q=test'),{})).status,503);
let calls=0;
for(const from of [',37','127, ',' , ', '127,37,1']){
 const url=new URL('https://demo.test/api/route?mode=walk&to=127,37');
 url.searchParams.set('from',from);
 assert.equal((await routeAPI(url,{KAKAO_REST_API_KEY:'fixture'},async()=>{calls++})).status,400);
}
assert.equal(calls,0);
const limited=await routeAPI(new URL('https://demo.test/api/route?mode=walk&from=127,37&to=128,38'),{KAKAO_REST_API_KEY:'test'},async()=>{
  calls++;
  return new Response('',{status:429});
});
assert.equal(limited.status,429);
assert.match((await limited.json()).error,/잠시 후/);
assert.equal(calls,1);
const config=await (await routeAPI(new URL('http://local/api/map-config'),{KAKAO_REST_API_KEY:'test-secret',KAKAO_JAVASCRIPT_KEY:'public-key'})).text();assert.ok(!config.includes('test-secret'));
const failure=await routeAPI(new URL('http://local/api/places?q=test'),{KAKAO_REST_API_KEY:'test-secret'},async()=>new Response('',{status:403}));assert.equal(failure.status,502);
console.log('PASS: walking, bicycle, transit and driving normalization; taxi mapping; missing keys, invalid coordinates, provider failure and secret exclusion.');

// First and last transit points are stops, not the user's endpoints.
const board=[127.002,37],alight=[127.008,37.01];
const bus={properties:{type:'BUS'},path:{points:[board,alight]}};
async function transitCase(steps,fail=false){
 const requests=[];
 const url=new URL('http://local/api/route?mode=traffic&from=127,37&to=127.01,37.01');
 const res=await routeAPI(url,{KAKAO_REST_API_KEY:'mock'},async u=>{
   if(u.pathname.endsWith('publictraffic'))return Response.json({status:'OK',routes:[{steps,properties:props}]});
   assert.ok(u.pathname.endsWith('/walk'));
   const coords=['start','end'].map(p=>['x','y'].map(axis=>Number(u.searchParams.get(p+'_'+axis))));
   requests.push(coords);
   if(fail&&coords[0][0]===alight[0])return new Response('',{status:503});
   return Response.json({status:'OK',route:{properties:props,legs:[{steps:[{properties:{type:'road'},path:{points:coords}}]}]}});
 });
 assert.equal(res.status,200);
 const data=await res.json();
 assert.equal(data.seconds,600);
 assert.equal(data.distance,1000);
 return {data,requests};
}
const linked=await transitCase([bus]);
assert.deepEqual(linked.requests,[[points[0],board],[alight,points[1]]]);
assert.deepEqual(linked.data.segments.map(s=>s.type),['WALKING','BUS','WALKING']);
assert.equal(linked.data.missingWalks,undefined);
const partial=await transitCase([bus],true);
assert.deepEqual(partial.data.missingWalks,['하차 후']);
assert.deepEqual(partial.data.segments.map(s=>s.type),['WALKING','BUS']);
const transfer=[{...bus,path:{points:[points[0],board]}},{...bus,path:{points:[alight,points[1]]}}];
const via=await transitCase(transfer);
assert.deepEqual(via.requests,[[board,alight]]);
assert.deepEqual(via.data.segments.map(s=>s.type),['BUS','WALKING','BUS']);
const complete=await transitCase([{...step,path:{points:[points[0],board]}},bus,{...step,path:{points:[alight,points[1]]}}]);
assert.equal(complete.requests.length,0);
console.log('PASS: transit access, transfer and exit walks, partial results, no duplicate walking or totals.');
