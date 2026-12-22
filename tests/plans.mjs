import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import worker from '../dist/server/index.js';

test('day view imports a snapshot, redraws the selected map, swaps a candidate and retains costs',async()=>{
 const source=readFileSync('client/app.js','utf8');
 const code=readFileSync('client/plans.js','utf8');
 const res=await worker.fetch(new Request('https://test.local/plans.js'),{});
 assert.equal(await res.text(),code);
 let map,save,stored;
 const ctx={document:{addEventListener(){}},structuredClone,location:{hash:'#plans/example'},toast(){},
  DateTripMaps:{block:c=>{map=c;return '<section></section>'},mount(){}},
  libraryRequest:async(path,method,body)=>{stored=body.plan;return {revision:body.revision+1}}};
 runInNewContext(source.slice(source.indexOf('const esc='),source.indexOf('const coverCredits'))+code+
  '\nthis.course=recommended[0];this.days=[newDay(),newDay()];addCourseDay(days[1],course)',ctx);
 ctx.planForm=(title,html,cb)=>{save=cb};
 const el={isConnected:true,querySelector:()=>({scrollIntoView(){}})};
 const plan={title:'서울',start:'2027-01-31',people:2,image:'forest',days:ctx.days,items:[],budget:10000,costs:[{name:'커피',amount:3000}],bookings:[]};
 ctx.planView(el,'example',{plan,revision:1});
 const click=action=>el.onclick({target:{closest:()=>({dataset:{plan:action}})}});
 assert.match(el.innerHTML,/7,000원/);
 await click('open:1');
 assert.equal(map.stops.length,3);
 assert.match(el.innerHTML,/11:12/);
 assert.match(el.innerHTML,/2027-02-01/);
 await click('park:0');
 assert.equal(map.stops.length,2);
 await click('tab:플랜 B');
 await click('use:0');
 await save({target:'0'});
 assert.equal(stored.days[1].options[0].name,'서울숲카페거리');
 assert.equal(stored.days[1].stops[0].name,'서울숲');
 assert.equal(stored.days[0].stops.length,0);
 assert.equal(ctx.course.stops.length,3);
 ctx.planView(el,'example',{plan:stored,revision:3});
 await click('tab:예산');
 assert.match(el.innerHTML,/커피/);
});
