// Only imported by Node preview and tests. Never bundled into the hosted Worker.
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync,mkdirSync} from 'node:fs';
import {readFile,writeFile,rm,mkdir} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {libraryAPI} from './library-api.mjs';

export function openLocalStorage(dir){
  mkdirSync(dir,{recursive:true,mode:0o700});
  const sqlite=new DatabaseSync(join(dir,'library.sqlite'));
  sqlite.exec('PRAGMA busy_timeout=5000');
  sqlite.exec('CREATE TABLE IF NOT EXISTS local_migrations (name TEXT PRIMARY KEY)');
  const folder=fileURLToPath(new URL('./drizzle/',import.meta.url));
  for(const name of readdirSync(folder).filter(s=>s.endsWith('.sql')).sort()){
    if(sqlite.prepare('SELECT 1 FROM local_migrations WHERE name=?').get(name))continue;
    sqlite.exec('BEGIN IMMEDIATE');
    try{
      sqlite.exec(readFileSync(join(folder,name),'utf8'));
      sqlite.prepare('INSERT INTO local_migrations VALUES (?)').run(name);
      sqlite.exec('COMMIT');
    }catch(e){sqlite.exec('ROLLBACK');throw e}
  }
  const DB={
    prepare(sql){
      const stmt=sqlite.prepare(sql);
      return {bind(...args){return {
        first:()=>stmt.get(...args)??null,run:()=>stmt.run(...args),
        all:()=>({results:stmt.all(...args)})
      }}};
    },
    batch(statements){return statements.map(s=>s.all())}
  };
  const BUCKET={
    async put(key,bytes){
      const dest=join(dir,key);
      await mkdir(dirname(dest),{recursive:true});
      await writeFile(dest,bytes,{mode:0o600});
    },
    async get(key){
      try{return {body:await readFile(join(dir,key))}}
      catch(e){if(e.code==='ENOENT')return null;throw e}
    },
    async delete(keys){await Promise.all(keys.map(key=>rm(join(dir,key),{force:true})))}
  };
  return {DB,BUCKET,DATETRIP_ADMIN_EMAIL:'seedy@sites.test',close:()=>sqlite.close()};
}
export async function handleLocalLibrary(req,res,url,env){
  const login=url.pathname==='/signin-with-chatgpt',logout=url.pathname==='/signout-with-chatgpt';
  if(login||logout){
    if(req.method!=='GET'||req.headers.purpose==='prefetch'||req.headers['sec-purpose']?.includes('prefetch')){
      res.writeHead(405);res.end();return;
    }
    const back=url.searchParams.get('return_to')||'/';
    const location=/^\/(?:#[^\s\\]*)?$/.test(back)?back:'/';
    res.writeHead(302,{Location:location,'Cache-Control':'no-store',
      'Set-Cookie':'datetrip_preview='+(login?'1':'0; Max-Age=0')+'; Path=/; HttpOnly; SameSite=Lax'});
    res.end();return;
  }
  const headers=new Headers();
  for(const key of ['origin','sec-fetch-site','content-type','content-length','x-datetrip-account']){
    if(req.headers[key])headers.set(key,req.headers[key]);
  }
  if((req.headers.cookie||'').split(';').some(s=>s.trim()==='datetrip_preview=1')){
    headers.set('oai-authenticated-user-id','local_seedy');
    headers.set('oai-authenticated-user-email','seedy@sites.test');
  }
  const init={headers,method:req.method};
  if(!['GET','HEAD'].includes(req.method))Object.assign(init,{body:Readable.toWeb(req),duplex:'half'});
  const result=await libraryAPI(new Request(url,init),env);
  res.writeHead(result.status,Object.fromEntries(result.headers));
  res.end(Buffer.from(await result.arrayBuffer()));
}
