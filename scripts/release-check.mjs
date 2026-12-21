// Exercise the exact build with independent simulated sessions and isolated local storage.
import {mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {openLocalStorage} from '../preview-storage.mjs';
import worker from '../dist/server/index.js';

const base='https://qa.test',prefix='/api/library';
const photo=readFileSync('client/assets/seoul-real.jpg');
const jpeg='data:image/jpeg;base64,'+photo.toString('base64');
const dir=mkdtempSync(join(tmpdir(),'datetrip-verification-'));
const env=openLocalStorage(dir),times=[];
const clients=10,cycles=3;
let retired=0;
async function session(n){
  const user='visitor-'+n;
  const headers={origin:base,'content-type':'application/json',
    'oai-authenticated-user-id':user,'oai-authenticated-user-email':user+'@example.test'};
  async function send(path='',method='GET',body,expected=200,guest=false){
    const req=new Request(base+(path.startsWith(prefix)?'':prefix)+path,{
      method,headers:guest?{}:headers,body:body&&JSON.stringify(body)
    });
    const started=performance.now();
    const response=await worker.fetch(req,env);
    const value=response.headers.get('content-type')==='image/jpeg'?
      Buffer.from(await response.arrayBuffer()):await response.json();
    times.push(performance.now()-started);
    assert.equal(response.status,expected);
    assert.match(response.headers.get('cache-control'),/no-store/);
    if(expected===404)retired++;
    return value;
  }
  const {account,courses}=await send();
  assert.deepEqual(courses,[]);
  headers['x-datetrip-account']=account.key;
  for(let i=0;i<cycles;i++){
    const id='custom-'+crypto.randomUUID(),path='/courses/'+id;
    const course={id,title:'성수 산책 '+n+'-'+i,desc:'서울숲과 카페',tag:'산책',duration:'2시간',image:'forest',region:'성수',photo:jpeg,
      stops:[{name:'서울숲',note:'산책',kind:'공원',photo:jpeg},{name:'서울숲카페거리',kind:'카페',note:'커피'}],
      legs:[{mode:'도보',minutes:'12'}]};
    const {course:created}=await send(path,'PUT',{revision:0,course},201);
    assert.equal(created._revision,1);
    await send('/bookmarks/'+id,'PUT');
    const view=await send();
    assert.deepEqual(view.saved,[id]);
    assert.deepEqual(view.courses.map(c=>c.id),[id]);
    const {course:live}=await send(path+'/share','POST',{photos:true,notes:true,signed:false,revision:1,token:null});
    const token=live._share;
    assert.match(token,/^[a-f0-9]{32}$/);
    const shared='/shared/'+token;
    const {course:copy}=await send(shared,'GET',null,200,true);
    assert.equal(copy.title,course.title);
    for(const url of [copy.photo,copy.stops[0].photo]){
      assert.ok(photo.equals(await send(url,'GET',null,200,true)));
    }
    await send(path+'/share','DELETE',{revision:1,token});
    for(const url of [shared,copy.photo,copy.stops[0].photo])await send(url,'GET',null,404,true);
    await send(path,'DELETE',{revision:1});
    const cleaned=await send();
    assert.deepEqual(cleaned.saved,[]);
    assert.deepEqual(cleaned.courses,[]);
  }
}
try{
  const results=await Promise.allSettled(Array.from({length:clients},(_,i)=>session(i)));
  for(const result of results)if(result.status==='rejected')throw result.reason;
  assert.equal(retired,clients*cycles*3);
  assert.equal(readdirSync(dir,{recursive:true,withFileTypes:true}).filter(d=>d.isFile()&&!d.name.startsWith('library.sqlite')).length,0);
  times.sort((a,b)=>a-b);
  const pct=p=>Number(times[Math.ceil(times.length*p)-1].toFixed(2));
  console.log('Local Worker + SQLite, simulated sessions',JSON.stringify({
    clients,cycles,requests:times.length,expectedRetired404:retired,p50ms:pct(.5),p95ms:pct(.95),maxMs:pct(1)
  }));
}finally{
  env.close();
  rmSync(dir,{recursive:true,force:true});
}
