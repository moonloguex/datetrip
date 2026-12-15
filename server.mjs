import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
import {openLocalStorage,handleLocalLibrary} from './preview-storage.mjs';
import {routeAPI} from './route-api.mjs';
try{process.loadEnvFile(fileURLToPath(new URL('.env.local',import.meta.url)))}catch(e){if(e.code!=='ENOENT')throw e}
const root=fileURLToPath(new URL('./client/',import.meta.url)),port=Number(process.env.DATETRIP_PORT||4174);
const origin=`http://127.0.0.1:${port}`;
const storage=openLocalStorage(process.env.DATETRIP_PREVIEW_DIR||fileURLToPath(new URL('./.local-data/',import.meta.url)));
createServer(async(req,res)=>{
 try{
  // Local preview is loopback-only, including Host and cross-origin checks.
  if(req.headers.host!==`127.0.0.1:${port}`||(req.headers.origin&&req.headers.origin!==origin)||req.headers['sec-fetch-site']==='cross-site'){res.writeHead(403);res.end();return}
  const url=new URL(req.url,origin);
  if(url.origin!==origin){res.writeHead(403);res.end();return}
  if(url.pathname==='/api/library'||url.pathname.startsWith('/api/library/')||['/signin-with-chatgpt','/signout-with-chatgpt'].includes(url.pathname)){
    await handleLocalLibrary(req,res,url,storage);return;
  }
  if(req.method!=='GET'){res.writeHead(405);res.end();return}
  if(url.pathname.startsWith('/api/')){const r=await routeAPI(url,process.env);res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text());return}
  const path=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
  if(!path.startsWith(root.endsWith(sep)?root:root+sep)){res.writeHead(403);res.end();return}
  const body=await readFile(path);res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.woff2':'font/woff2'})[extname(path)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(body);
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log(`DateTrip: ${origin}`));
