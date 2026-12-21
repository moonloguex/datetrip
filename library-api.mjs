// The Sites gateway owns identity. Never take an owner or a storage key from JSON.
const libraryHeaders={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const libraryJSON=(value,status=200)=>Response.json(value,{status,headers:libraryHeaders});
const builtins=new Set(['recommended-seongsu','recommended-seochon','recommended-jeongdong','seongsu-slow','yeonnam-walk','seoul-forest','bukchon-art','hangang-evening','seochon-coffee']);
const uuidPattern=/^custom-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
const tokenPattern=/^[0-9a-f]{32}$/;
const conflictMessage='다른 탭이나 기기에서 코스가 변경됐어요. 새로고침한 뒤 확인해 주세요.';
class LibraryError extends Error {
  constructor(status,message){super(message);this.status=status}
}
function checkLibrary(ok,message='코스 정보를 확인해 주세요.',status=400){
  if(!ok)throw new LibraryError(status,message);
}
async function accountKey(id){
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));
  return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
}
async function readLibraryBody(request){
  const limit=1600000;
  checkLibrary(request.headers.get('content-type')?.split(';')[0]==='application/json','JSON 형식이 필요해요.',415);
  checkLibrary(!(Number(request.headers.get('content-length'))>limit),'코스 파일이 너무 커요.',413);
  const reader=request.body?.getReader();
  checkLibrary(reader);
  const decoder=new TextDecoder();
  let text='',length=0;
  for(;;){
    const {done,value}=await reader.read();
    if(done)break;
    length+=value.byteLength;
    if(length>limit){await reader.cancel();throw new LibraryError(413,'코스 파일이 너무 커요.')}
    text+=decoder.decode(value,{stream:true});
  }
  try{return JSON.parse(text+decoder.decode())}catch{throw new LibraryError(400,'코스 파일을 읽을 수 없어요.')}
}
function courseRecord(input){
  function field(value,limit,required=false){
    checkLibrary(typeof value==='string'&&value.length<=limit&&(!required||value.trim()));
    return value;
  }
  const pictures=new Map();
  function takePhoto(value,slot){
    if(value==null)return;
    checkLibrary(typeof value==='string'&&value.length<=160000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+={0,2}$/.test(value),'JPG 사진을 다시 선택해 주세요.');
    let data;
    try{data=atob(value.slice(23))}catch{throw new LibraryError(400,'사진을 읽을 수 없어요.')}
    checkLibrary(data.startsWith('\xff\xd8\xff')&&data.endsWith('\xff\xd9'),'손상된 JPG 사진이에요.');
    pictures.set(slot,Uint8Array.from(data,ch=>ch.charCodeAt(0)));
  }
  checkLibrary(input&&Array.isArray(input.stops)&&input.stops.length>=2&&input.stops.length<=8);
  checkLibrary(['forest','coffee','cafe','water'].includes(input.image));
  takePhoto(input.photo,'cover');
  const course={
    title:field(input.title,70,true),region:field(input.region,30,true),desc:field(input.desc,250,true),
    duration:field(input.duration,30,true),tag:field(input.tag,30,true),image:input.image,
    stops:input.stops.map((s,i)=>{
      checkLibrary(s);
      const stop={name:field(s.name,70,true),kind:field(s.kind,30),note:field(s.note,300)};
      takePhoto(s.photo,String(i));
      if(s.location!==undefined){
        const l=s.location;
        checkLibrary(l&&Number.isFinite(l.x)&&Number.isFinite(l.y)&&Math.abs(l.x)<=180&&Math.abs(l.y)<=90);
        stop.location={name:field(l.name,100),address:field(l.address,200),x:l.x,y:l.y};
        if(typeof l.id==='string'&&/^\d{1,30}$/.test(l.id))stop.location.id=l.id;
      }
      return stop;
    })
  };
  if(input.legs!==undefined){
    checkLibrary(Array.isArray(input.legs)&&input.legs.length===input.stops.length-1);
    course.legs=input.legs.map(l=>{
      checkLibrary(l&&['미정','도보','자동차','택시','대중교통','자전거'].includes(l.mode)&&typeof l.minutes==='string'&&/^(?:[1-9]\d{0,3})?$/.test(l.minutes)&&Number(l.minutes)<=1440);
      return {mode:l.mode,minutes:l.minutes};
    });
  }
  if(Array.isArray(input.sources)){
    course.sources=input.sources.slice(0,12).map(s=>{
      checkLibrary(s&&/^https:\/\//.test(s.url));
      return {label:field(s.label,120),url:field(s.url,1200)};
    });
    course.sourceNote=field(input.sourceNote??'',2000);
  }
  return {details:JSON.stringify(course),pictures};
}
function presentCourse(row,isShared=false){
  const course=JSON.parse(row.details);
  const path=isShared?'shared/'+row.share_token:'courses/'+row.id;
  course.id=isShared?'received':row.id;
  if(!isShared){
    course._revision=row.revision;
    course._share=row.share_token;
  }
  for(const slot of JSON.parse(row.slots)){
    const target=slot==='cover'?course:course.stops[Number(slot)];
    target.photo='/api/library/'+path+'/photo/'+slot+'?v='+row.revision;
  }
  return course;
}
const pictureKey=(set,slot)=>'photos/'+set+'/'+slot+'.jpg';
async function discardSet(bucket,set,slots){
  if(!slots.length)return;
  try{await bucket.delete(slots.map(slot=>pictureKey(set,slot)))}
  catch{console.warn('Unreferenced course photo cleanup failed.')}
}
async function putCourse(env,owner,id,body){
  const db=env.DB, revision=body?.revision;
  checkLibrary(Number.isSafeInteger(revision)&&revision>=0);
  const previous=await db.prepare('SELECT * FROM courses WHERE owner=? AND id=?').bind(owner,id).first();
  checkLibrary((previous?.revision??0)===revision,conflictMessage,409);
  // A link may have been created or rotated without changing the content revision.
  const expectedShare=body.expectedShare??null;
  checkLibrary((previous?.share_token??null)===expectedShare,conflictMessage,409);
  const {details,pictures}=courseRecord(body.course);
  const set=crypto.randomUUID(),slots=[...pictures.keys()];
  // Write to a fresh namespace, then atomically switch the visible revision.
  try{
    for(const [slot,bytes] of pictures){
      await env.BUCKET.put(pictureKey(set,slot),bytes,{httpMetadata:{contentType:'image/jpeg'}});
    }
  }catch(e){await discardSet(env.BUCKET,set,slots);throw e}
  let row;
  try{
    const query=previous?
      db.prepare('UPDATE courses SET details=?,photo_set=?,slots=?,updated=?,revision=revision+1,share_token=NULL WHERE owner=? AND id=? AND revision=? AND share_token IS ? RETURNING *')
        .bind(details,set,JSON.stringify(slots),Date.now(),owner,id,revision,expectedShare):
      db.prepare('INSERT INTO courses (id,owner,details,photo_set,slots,updated) VALUES (?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING RETURNING *')
        .bind(id,owner,details,set,JSON.stringify(slots),Date.now());
    row=await query.first();
  }catch(error){
    // A network error may follow a committed write. Only discard confirmed unreferenced photos.
    const current=await db.prepare('SELECT photo_set FROM courses WHERE id=? AND owner=?').bind(id,owner).first();
    if(current?.photo_set!==set)await discardSet(env.BUCKET,set,slots);
    throw error;
  }
  if(!row){await discardSet(env.BUCKET,set,slots);throw new LibraryError(409,conflictMessage)}
  if(previous)await discardSet(env.BUCKET,previous.photo_set,JSON.parse(previous.slots));
  return libraryJSON({course:presentCourse(row)},previous?200:201);
}

export async function libraryAPI(request,env){
  try{
    const url=new URL(request.url),method=request.method,headers=request.headers;
    const origin=headers.get('origin');
    checkLibrary((!origin||origin===url.origin)&&!['cross-site','same-site'].includes(headers.get('sec-fetch-site')),'사이트 안에서 다시 시도해 주세요.',403);
    const [, , ,area,id,action,slot,extra]=url.pathname.split('/');
    const userId=headers.get('oai-authenticated-user-id'),email=headers.get('oai-authenticated-user-email');
    const session=userId&&email;
    const owner=session?await accountKey(userId):null;
    const missing='존재하지 않거나 공유가 끝난 코스예요.';
    const db=env.DB;
    if(!area&&method==='GET'){
      if(!owner)return libraryJSON({account:null});
      checkLibrary(db&&env.BUCKET,'계정 저장소를 연결할 수 없어요.',503);
      const [courses,marks]=await db.batch([
        db.prepare('SELECT * FROM courses WHERE owner=? ORDER BY updated DESC,id').bind(owner),
        db.prepare('SELECT course FROM bookmarks WHERE owner=? ORDER BY created DESC').bind(owner)
      ]);
      return libraryJSON({account:{key:owner,email},courses:courses.results.map(r=>presentCourse(r)),saved:marks.results.map(r=>r.course)});
    }
    const sharing=area==='shared';
    if(!sharing)checkLibrary(owner,'로그인 후 이용해 주세요.',401);
    checkLibrary(db&&env.BUCKET,'계정 저장소를 연결할 수 없어요.',503);
    if(method!=='GET'){
      checkLibrary(!sharing&&origin===url.origin&&headers.get('x-datetrip-account')===owner,'계정이 바뀌었어요. 새로고침해 주세요.',403);
    }
    if(area==='plans'&&!action)return await plansAPI(request,db,owner,id);
    if(area==='bookmarks'&&id&&!action){
      checkLibrary(['PUT','DELETE'].includes(method),'지원하지 않는 요청이에요.',405);
      checkLibrary(builtins.has(id)||uuidPattern.test(id));
      if(method==='DELETE'){
        await db.prepare('DELETE FROM bookmarks WHERE owner=? AND course=?').bind(owner,id).run();
      }else{
        const row=await db.prepare('INSERT INTO bookmarks(owner,course,created) SELECT ?,?,? WHERE ?=1 OR EXISTS (SELECT 1 FROM courses WHERE owner=? AND id=?) ON CONFLICT(owner,course) DO UPDATE SET created=excluded.created RETURNING course')
          .bind(owner,id,Date.now(),builtins.has(id)?1:0,owner,id).first();
        checkLibrary(row,missing,404);
      }
      return libraryJSON({saved:method==='PUT'});
    }
    checkLibrary(!extra&&id&&(sharing?tokenPattern.test(id):area==='courses'&&uuidPattern.test(id)),missing,404);
    if(method==='GET'){
      const row=sharing?await db.prepare('SELECT * FROM courses WHERE share_token=?').bind(id).first():
        await db.prepare('SELECT * FROM courses WHERE owner=? AND id=?').bind(owner,id).first();
      checkLibrary(row,missing,404);
      if(!action)return libraryJSON({course:presentCourse(row,sharing)});
      checkLibrary(action==='photo'&&slot&&JSON.parse(row.slots).includes(slot)&&url.searchParams.get('v')===String(row.revision),missing,404);
      const object=await env.BUCKET.get(pictureKey(row.photo_set,slot));
      checkLibrary(object,missing,404);
      return new Response(object.body,{headers:{...libraryHeaders,'Content-Type':'image/jpeg','Cross-Origin-Resource-Policy':'same-origin'}});
    }
    checkLibrary(!slot&&(!action||action==='share'),missing,404);
    const body=await readLibraryBody(request);
    if(!action&&method==='PUT')return await putCourse(env,owner,id,body);
    const rev=body?.revision;
    checkLibrary(Number.isSafeInteger(rev)&&rev>0);
    if(action==='share'&&['POST','DELETE'].includes(method)){
      const token=method==='POST'?crypto.randomUUID().replaceAll('-',''):null;
      const row=await db.prepare('UPDATE courses SET share_token=? WHERE owner=? AND id=? AND revision=? AND share_token IS ? RETURNING *')
        .bind(token,owner,id,rev,body.token??null).first();
      checkLibrary(row,conflictMessage,409);
      return libraryJSON({course:presentCourse(row)});
    }
    if(!action&&method==='DELETE'){
      const row=await db.prepare('DELETE FROM courses WHERE owner=? AND id=? AND revision=? RETURNING *').bind(owner,id,rev).first();
      checkLibrary(row,conflictMessage,409);
      await discardSet(env.BUCKET,row.photo_set,JSON.parse(row.slots));
      return libraryJSON({deleted:true});
    }
    throw new LibraryError(405,'지원하지 않는 요청이에요.');
  }catch(error){
    return error instanceof LibraryError?libraryJSON({error:error.message},error.status):
      libraryJSON({error:'계정 저장소에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.'},503);
  }
}

// A plan is a private snapshot. Never join this table from the shared course API.
function validatePlan(p){
  const ok=v=>checkLibrary(v,'여행 정보나 항목 수를 확인해 주세요.');
  const str=(s,n=100,required=false)=>ok(typeof s==='string'&&s.length<=n&&(!required||s.trim()));
  const num=(v,max,min=0)=>ok(Number.isSafeInteger(v)&&v>=min&&v<=max);
  const list=(v,max,each)=>{ok(Array.isArray(v)&&v.length<=max);for(const item of v){ok(item&&typeof item==='object');each(item)}};
  const time=t=>ok(typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t));
  ok(p&&typeof p==='object');
  str(p.title,80,true);str(p.start,10,true);
  ok(/^20\d\d-\d\d-\d\d$/.test(p.start)&&Number.isFinite(Date.parse(p.start))&&new Date(p.start).toISOString().startsWith(p.start));
  num(p.people,99,1);num(p.budget,999999999);
  ok(['forest','water','cafe','coffee'].includes(p.image));
  const place=s=>{
    str(s.name,100,true);str(s.note,1000);num(s.stay,1440);num(s.travel,1440);
    ok(['미정','도보','자전거','자동차','대중교통','택시'].includes(s.mode));
    if(s.location!=null){
      const {x,y,address}=s.location;
      ok(Number.isFinite(x)&&Math.abs(x)<=180&&Number.isFinite(y)&&Math.abs(y)<=90);
      str(address,300);
    }
  };
  list(p.days,31,d=>{
    time(d.time);list(d.stops,8,place);list(d.options,20,place);
  });
  ok(p.days.length);
  list(p.costs,300,c=>{str(c.name,80,true);num(c.amount,999999999,1)});
  list(p.bookings,100,b=>{str(b.name,80,true);str(b.note,300);num(b.day,p.days.length-1);time(b.time)});
  list(p.items,150,i=>{str(i.name,80,true);ok(typeof i.done==='boolean')});
  const value=JSON.stringify(p);
  checkLibrary(new TextEncoder().encode(value).length<=256000,'여행 데이터가 너무 커요. 메모를 줄여 주세요.',413);
  return value;
}
async function plansAPI(request,db,owner,id){
  const method=request.method;
  if(!id&&method==='GET'){
    const rows=await db.prepare("SELECT id, json_extract(details,'$.title') AS title, json_extract(details,'$.start') AS start, json_extract(details,'$.image') AS image, json_array_length(details,'$.days') AS count FROM plans WHERE owner=? ORDER BY updated DESC").bind(owner).all();
    return libraryJSON({plans:rows.results});
  }
  checkLibrary(typeof id==='string'&&uuidPattern.test('custom-'+id));
  if(method==='GET'){
    const row=await db.prepare('SELECT details,revision FROM plans WHERE owner=? AND id=?').bind(owner,id).first();
    checkLibrary(row,'여행을 찾지 못했어요.',404);
    return libraryJSON({plan:JSON.parse(row.details),revision:row.revision});
  }
  checkLibrary(['PUT','DELETE'].includes(method),'지원하지 않는 요청이에요.',405);
  const body=await readLibraryBody(request),rev=body?.revision;
  checkLibrary(Number.isSafeInteger(rev)&&rev>=0);
  let row;
  if(method==='DELETE'){
    row=await db.prepare('DELETE FROM plans WHERE owner=? AND id=? AND revision=? RETURNING revision').bind(owner,id,rev).first();
  }else{
    const value=validatePlan(body.plan);
    row=rev?await db.prepare('UPDATE plans SET details=?,updated=?,revision=revision+1 WHERE owner=? AND id=? AND revision=? RETURNING revision').bind(value,Date.now(),owner,id,rev).first():
      await db.prepare('INSERT INTO plans(owner,id,updated,details) SELECT ?,?,?,? WHERE (SELECT COUNT(*) FROM plans WHERE owner=?)<200 ON CONFLICT DO NOTHING RETURNING revision').bind(owner,id,Date.now(),value,owner).first();
  }
  checkLibrary(row,rev?'다른 기기에서 여행이 변경됐어요. 새로고침 후 다시 시도해 주세요.':'여행은 계정당 200개까지 만들 수 있어요.',409);
  return libraryJSON({revision:row.revision});
}
