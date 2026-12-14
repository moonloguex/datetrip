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
const config=await (await routeAPI(new URL('http://local/api/map-config'),{KAKAO_REST_API_KEY:'test-secret',KAKAO_JAVASCRIPT_KEY:'public-key'})).text();assert.ok(!config.includes('test-secret'));
const failure=await routeAPI(new URL('http://local/api/places?q=test'),{KAKAO_REST_API_KEY:'test-secret'},async()=>new Response('',{status:403}));assert.equal(failure.status,502);
console.log('PASS: walking, bicycle, transit and driving normalization; taxi mapping; missing keys, invalid coordinates, provider failure and secret exclusion.');
