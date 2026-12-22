const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('client/app.js','utf8');
const dummy={textContent:'',value:'',classList:{add(){},remove(){}},addEventListener(){},innerHTML:''};
const ctx={structuredClone,TextEncoder,TextDecoder,URL,btoa,atob,crypto:require('node:crypto').webcrypto,localStorage:{getItem(){return null}},document:{querySelector(){return dummy},querySelectorAll(){return []}},window:{addEventListener(){},scrollTo(){}},location:{hash:'#trip/missing'},setTimeout(){},clearTimeout(){}};
vm.createContext(ctx);vm.runInContext(source,ctx);
vm.runInContext(`
for(const course of samples){if(!validCourse(course))throw Error('Invalid sample');if(JSON.stringify(decodeCourse(encodeCourse(withoutPhotos(course))))!==JSON.stringify(withoutPhotos(course)))throw Error('Share roundtrip failed')}
for(const payload of ['bad', 'A'.repeat(18001),btoa(JSON.stringify({id:'unsafe'}))]){let rejected=false;try{decodeCourse(payload)}catch{rejected=true}if(!rejected)throw Error('Malformed share accepted')}
if(esc('<img onerror="x">').includes('<'))throw Error('HTML escape failed');
location.hash='#trip/%';route();
`,ctx);
for(const asset of ['cafe.jpg','coffee.jpg','forest.jpg','water.jpg','DateTripUI.woff2'])assert.ok(fs.statSync('client/assets/'+asset).size>1000);
console.log('PASS: all provided course schemas, Unicode share round-trips, invalid/oversized payload rejection, HTML escaping, malformed route recovery, local assets.');
vm.runInContext(`
const photoCourse=structuredClone(samples.find(c=>!c.photo));photoCourse.stops=photoCourse.stops.slice(0,3);photoCourse.photo='data:image/jpeg;base64,/9j/';photoCourse.stops[0].photo=photoCourse.photo;photoCourse.legs=[{mode:'도보',minutes:'15'},{mode:'대중교통',minutes:'20'}];
if(!validCourse(photoCourse))throw Error('Valid photo and transport rejected');
if(!card(photoCourse).includes(photoCourse.photo))throw Error('Cover not rendered');
detail(photoCourse);if(!document.querySelector('main').innerHTML.includes('약 15분'))throw Error('Transport detail missing');
if(hasPhotos(withoutPhotos(photoCourse))||!hasPhotos(photoCourse))throw Error('Share photo stripping mutated source');
for(const invalid of ['data:image/svg+xml;base64,PHN2Zz4=','https://evil.test/x','data:image/jpeg;base64,'+'A'.repeat(160000)]){if(validPhoto(invalid))throw Error('Unsafe photo accepted')}
const invalidLeg=structuredClone(photoCourse);invalidLeg.legs[0].minutes='1500';if(validCourse(invalidLeg))throw Error('Oversized duration accepted');
const original=[...photoCourse.stops];photoCourse.stops=[original[1],original[2],original[0]];remapLegs(photoCourse,original);
if(photoCourse.legs[0].mode!=='대중교통'||photoCourse.legs[1].mode!=='미정')throw Error('Edge remap failed');
const restored=JSON.parse(JSON.stringify({format:'datetrip-course-v1',course:photoCourse}));if(!validCourse(restored.course)||restored.course.photo!==photoCourse.photo)throw Error('Photo export roundtrip failed');
`,ctx);
console.log('PASS: photo validation, cover/detail rendering, transport bounds, edge remapping, photo-free link preserves source, photo file round-trip.');
vm.runInContext(`
if(recommended.length!==30)throw Error('Missing recommendations');
if(new Set(recommended.map(c=>c.id)).size!==30 || new Set(recommended.map(coursePhoto)).size!==30)throw Error('Duplicate course or cover');
if(new Set(recommended.flatMap(c=>c.stops.map(s=>s.location.id))).size!==150)throw Error('Duplicate or missing place');
for(const c of recommended){
 if(c.stops.length!==5||!c.stops.some(s=>s.kind.startsWith("식사"))||!c.stops.some(s=>s.kind.startsWith("카페"))||c.sources.length>20||c.legs.some(l=>l.mode!=='도보'||!Number(l.minutes))||!c.stops.every(s=>c.sources.some(x=>x.url==='https://place.map.kakao.com/'+s.location.id)))throw Error(c.id);
 if(!validCourse(c)||!coursePhoto(c).startsWith('/assets/')||c.photo||c.stops[0].photo||c.legs.length!==c.stops.length-1)throw Error('Expected one local photo per recommendation');
 detail(c);const html=document.querySelector('main').innerHTML;
 if(!html.includes('코스와 사진 출처')||!html.includes('추천 코스')||html.includes('서비스 체험을 위한 예시'))throw Error('Wrong course provenance');
 if(JSON.stringify(JSON.parse(JSON.stringify(c)))!==JSON.stringify(c))throw Error('Photo export changed data');
}
if(sourcePanel({sources:[{label:'Bad',url:'javascript:alert(1)'}]}).includes('javascript:'))throw Error('Unsafe source link');
`,ctx);
console.log('PASS: all 30 researched courses render real photos, estimated walking legs, sources and license credits; unsafe source links excluded.');
const media=vm.runInContext(`recommended.flatMap(c=>c.stops.map(s=>({html:stopMedia(c,s),photo:placePhotos[s.location.id],location:s.location})))`,ctx);
assert.equal(media.length,150);
assert.equal(new Set(media.filter(x=>x.photo).map(x=>x.photo.url)).size,73);
for(const {photo,html,location} of media){
 if(!photo){
  assert.ok(html.includes(encodeURIComponent(location.name+' '+location.address))&&!html.includes('<img'));
  continue;
 }
 assert.ok(html.includes('loading="lazy"')&&html.includes(photo.source)&&html.includes(photo.terms));
 assert.match(photo.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
 assert.match(photo.license,/^(CC BY(-SA)? [1-4]\.\d( kr)?|Public domain|CC0|KOGL Type 1)$/);
 assert.ok(photo.author&&fs.statSync('client'+photo.url).size>1000);
}
