// Supplementary full-course and cross-account scenarios. Run as part of npm run verify.
import {createContext,runInContext} from 'node:vm';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {openLocalStorage} from '../preview-storage.mjs';
import worker from '../dist/server/index.js';
const code=readFileSync('client/app.js','utf8');
const dir=mkdtempSync(join(tmpdir(),'datetrip-preflight-'));
let db=openLocalStorage(dir);
const origin='https://datetrip.test',checks=[];
const mark=(name,result,detail='')=>{checks.push({name,result:!!result,detail});console.log(result?'PASS':'FAIL',name,detail)};
const jpg='data:image/jpeg;base64,'+readFileSync('client/assets/tongin-real.jpg','base64');
function device(name){
  const storage=new Map(),session=new Map(),nodes=new Map(),requests=[];
  let blob;
  class Files extends URL{static createObjectURL(file){blob=file;return 'blob:qa'}}
  const node=k=>{
    if(!nodes.has(k))nodes.set(k,{value:'',textContent:'',hidden:false,innerHTML:'',isConnected:true,
      addEventListener(){},focus(){},click(){},close(){},showModal(){},reportValidity(){return true},
      classList:{add(){},remove(){}},querySelector:node,replaceChildren(){}});
    return nodes.get(k);
  };
  const local=store=>({getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)});
  const send=async(path,opts={})=>{
    const headers=new Headers(opts.headers);
    if(name){
      headers.set('oai-authenticated-user-id',name);
      headers.set('oai-authenticated-user-email',name+'@example.test');
    }
    headers.set('origin',origin);
    const res=await worker.fetch(new Request(new URL(path,origin),{...opts,headers}),db);
    requests.push([opts.method||'GET',path.split('?')[0].split('/').at(-1),res.status]);
    return res;
  };
  const context=createContext({structuredClone,URL:Files,AbortSignal,btoa,atob,crypto,Blob,Uint8Array,TextEncoder,TextDecoder,
    location:{hash:'#mine',href:origin+'/#mine',origin,pathname:'/'},
    window:{scrollTo(){},addEventListener(){}},document:{querySelector:node,querySelectorAll:()=>[],createElement:node},
    localStorage:local(storage),sessionStorage:local(session),fetch:send,setTimeout(){},clearTimeout(){},confirm:()=>true});
  const run=text=>runInContext(text,context);
  run(code);
  const login=async()=>{
    const json=await (await send('/api/library')).json();
    context.json=json;
    run('member=json.account;mine=json.courses||[];saved=json.saved||[]');
  };
  const editor=id=>{context.edit=id;run('mode="create";editor(edit)')};
  const save=async(options={})=>{
    const draft=run('draft');
    const form=node('#course-form');
    form.elements=Object.fromEntries(Object.entries(draft).map(([k,value])=>[k,{value}]));
    context.document.querySelectorAll=s=>s==='[data-leg]'?draft.legs.map(l=>({querySelector:k=>({value:k==='select'?l.mode:l.minutes})})):[];
    await run('submitCourse('+JSON.stringify(options)+')');
    return {error:node('#form-error').textContent,canCopy:!node('#save-options').hidden&&!node('[data-save-copy]').hidden};
  };
  return {run,login,node,send,editor,save,context,storage,requests,getFile:()=>blob};
}
const uid=()=> 'custom-'+crypto.randomUUID();
try{
 const a=device('qa-a'),b=device('qa-b'),guest=device(null);
 await Promise.all([a.login(),b.login()]);
 const basic=structuredClone(a.run('recommended[0]'));
 const photoCourse={...basic,id:uid(),photo:jpg,stops:basic.stops.map(s=>({...s,photo:jpg}))};
 const large={...basic,id:uid(),photo:jpg,stops:Array.from({length:8},(_,i)=>({...basic.stops[i%3],photo:jpg})),legs:['도보','자전거','자동차','대중교통','택시','도보','자전거'].map(mode=>({mode,minutes:'15'}))};
 a.context.large=large;
 const uploaded=await a.run('putMemberCourse(large)');
 mark('8 stops, 9 photos, 7 legs saved',uploaded.stops.length===8&&uploaded.stops.every(s=>s.photo)&&uploaded.legs.length===7&&uploaded.photo,JSON.stringify(large).length+' chars');
 db.close();db=openLocalStorage(dir);await a.login();
 const current=a.run('mine[0]');
 mark('SQLite and object files survive restart',current.id===large.id&&(await a.send(current.photo)).status===200);
 await a.run('exportCourse(mine[0])');
 const file=JSON.parse(await a.getFile().text());
 mark('portable export with all 9 photos and no account references',file.course.photo===jpg&&file.course.stops.every(s=>s.photo===jpg)&&!JSON.stringify(file).includes('/api/library')&&!file.course._revision&&!file.course._share&&a.getFile().size<=2000000,a.getFile().size+' bytes');
 b.context.imported=file.course;
 const imported=await b.run('copyToLibrary(imported,true)');
 mark('reimport under another account has fresh ID and bookmark',imported.id!==current.id&&b.run('saved[0]===mine[0].id'));
 const ac=await a.run('libraryRequest("/courses/"+mine[0].id+"/share","POST",{photos:true,notes:true,signed:false,revision:1,token:null})');
 const share='/api/library/shared/'+ac.course._share;
 const incoming=(await (await guest.send(share)).json()).course;
 guest.context.source=incoming;
 await guest.run('copyToLibrary(source,true)');
 mark('guest saves shared course locally',guest.run('mine[0].stops.length===8 && saved[0]===mine[0].id')&&guest.run('mine[0].photo')===jpg && guest.run('mine[0].stops').every(s=>s.photo===jpg) && guest.run('mine[0].legs').length===7);
 await a.run('libraryRequest("/courses/"+mine[0].id,"DELETE",{revision:1})');
 mark('deletion closes link and shared photo', (await guest.send(share)).status===404&&(await guest.send(incoming.photo)).status===404);
 mark('independent guest and account copies remain',guest.run('mine[0].photo')===jpg&&(await b.send(b.run('mine[0].photo'))).status===200);
 for(const withPhoto of [false,true]){
   const source=withPhoto?photoCourse:{...basic,id:uid()};
   a.context.source=source;
   const stored=await a.run('putMemberCourse(source)');
   const old=device('qa-a');await old.login();old.editor(stored.id);
   old.run("draft.title='두 번째 탭의 메모';keepDraft()");
   a.context.latest={...source,title:'첫 탭에서 수정'};
   await a.run('putMemberCourse(latest,1)');
   const result=await old.save();
   mark('stale edit offers independent copy ('+(withPhoto?'photos':'text')+')',result.canCopy,JSON.stringify(result)+' '+JSON.stringify(old.requests.slice(-2)).replace(/custom-[a-f0-9-]+/g,'custom-test'));
   if(result.canCopy)await old.save({copy:true});
   await a.login();
   mark('original remains current ('+(withPhoto?'photos':'text')+')',a.run('mine.find(c=>c.id===source.id).title')==='첫 탭에서 수정' && (!result.canCopy || a.run(`mine.some(c=>c.id!==source.id && c.title==='두 번째 탭의 메모')`)));
   if(withPhoto){
     old.run('leaveEditor()');await old.login();old.editor(stored.id);
     const restored=await old.save();
     mark('restored stale photo draft has a working recovery choice',restored.canCopy||!restored.error,JSON.stringify(restored));
   }
 }
 const noPhoto={...basic,id:uid()};a.context.source=noPhoto;
 await a.run('putMemberCourse(source)');
 const stale=device('qa-a');await stale.login();stale.editor(noPhoto.id);
 stale.run("draft.desc='작성 중인 메모';keepDraft()");
 await a.run('libraryRequest("/courses/"+source.id,"DELETE",{revision:1})');
 stale.run("leaveEditor()");await stale.login();stale.editor(noPhoto.id);
 mark('editing draft can be recovered after deletion in a second tab',!!stale.run('draft')||stale.node('main').innerHTML.includes('새 사본'),stale.node('main').innerHTML.includes('코스를 찾을 수 없어요')?'draft unreachable':'');
 const changed={...basic,id:uid()};a.context.source=changed;
 await a.run('putMemberCourse(source)');
 const before=device('qa-a');await before.login();before.editor(changed.id);
 const active=await a.run('libraryRequest("/courses/"+source.id+"/share","POST",{photos:true,notes:true,signed:false,revision:1,token:null})');
 let warnings=0;
 before.context.confirm=()=>{warnings++;return false};
 before.run("draft.title='수정한 이름'");
 const res=await before.save();
 const after=(await guest.send('/api/library/shared/'+active.course._share)).status;
 mark('editing from another tab warns before terminating newly shared link',warnings>0||res.canCopy||after===200,JSON.stringify({warnings,after}));
 const over={...basic,id:uid(),title:' ',photo:jpg};
 a.context.invalid=over;
 let status;
 try{await a.run('putMemberCourse(invalid)')}catch(e){status=e.status}
 mark('blank title rejected by account service',status===400);
 const partial=structuredClone(basic);
 delete partial.stops[1].location;partial.id=uid();
 b.context.partial=partial;
 const rec=await b.run('putMemberCourse(partial)');
 mark('partial location persists without inventing coordinates',!rec.stops[1].location&&rec.stops[2].location.x===basic.stops[2].location.x);
 const anon=device(null);anon.context.fixture={...basic,id:uid()};
 anon.run('storeCourse(fixture);storeBookmarks([fixture.id]);editor(fixture.id);draft.title="변경";keepDraft();leaveEditor();editor(fixture.id)');
 mark('device draft restored',anon.run('draft.title')==='변경');
 anon.run('leaveEditor();editor(null);draft.title="게스트 초안";keepDraft();leaveEditor();member={key:"qa-b"};mine=[];saved=[];editor(null)');
 const blank=anon.run('draft.title')==='';
 anon.run('draft.title="회원 초안";keepDraft();leaveEditor();member=null;editor(null)');
 mark('guest and member drafts isolated',blank&&anon.run('draft.title')==='게스트 초안');
 const total=checks.length,failed=checks.filter(c=>!c.result);
 console.log(JSON.stringify({total,passed:total-failed.length,failed}));
 if(failed.length)process.exitCode=1;
}finally{db.close();rmSync(dir,{force:true,recursive:true})}
