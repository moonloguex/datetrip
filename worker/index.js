// build.mjs appends the frontend asset table and bundles route-api.mjs into this module.
const types={svg:'image/svg+xml',html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',jpg:'image/jpeg',woff2:'font/woff2',txt:'text/plain; charset=utf-8'};
const binaryAssets=new Map();
export default {
  async fetch(request,env,ctx) {
    const url=new URL(request.url);
    const path=url.pathname==='/'?'/index.html':url.pathname;
    if(path==='/favicon.ico')return Response.redirect(new URL('/icon.svg',url),302);
    const library=path==='/api/library'||path.startsWith('/api/library/');
    const map=path==='/api/places'||path==='/api/route';
    if((map||library)&&(request.headers.get('sec-fetch-site')==='cross-site'||(request.headers.get('origin')&&request.headers.get('origin')!==url.origin)))return libraryJSON({error:'사이트에서 다시 시도해 주세요.'},403);
    if(env.DB&&(map||library&&request.method!=='GET')){
      try{
        const ok=await allowBeta(request,env.DB,map?'maps':'write',map?60:90,map?900:1500);
        if(!ok){ctx?.waitUntil(countBeta(env.DB,dayUTC(),'limited'));return libraryJSON({error:'요청이 많아요. 1분 후 다시 시도해 주세요.'},429)}
      }catch{return libraryJSON({error:'잠시 후 다시 시도해 주세요.'},503)}
    }
    if(env.DB&&env.BUCKET&&library&&(path==='/api/library'||path==='/api/library/guest/list')){
      const cleanup=sweepGuests(env).catch(()=>console.warn('Pending guest cleanup'));
      if(ctx)ctx.waitUntil(cleanup);else await cleanup;
    }
    if(library)return observe('library',libraryAPI(request,env),env,ctx);
    if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    if(path.startsWith('/api/')){
      if(request.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET'}});
      const origin=request.headers.get('origin');
      if((origin&&origin!==url.origin)||request.headers.get('sec-fetch-site')==='cross-site')return new Response(null,{status:403});
      return observe(path==='/api/route'?'route':'map',routeAPI(url,env),env,ctx);
    }
    if(!Object.hasOwn(files,path))return new Response('Not found',{status:404});
    const ext=path.split('.').pop();
    const headers={'Content-Type':types[ext],'Cache-Control':path.startsWith('/assets/')?'public, max-age=86400':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'};
    headers.ETag=tags[path];
    const match=request.headers.get('If-None-Match');
    if(match?.split(',').some(v=>v.trim()==='*'||v.trim().replace(/^W\//,'')===tags[path].slice(2))){
      return new Response(null,{status:304,headers});
    }
    if(request.method==='HEAD')return new Response(null,{headers});
    if(ext==='jpg'||ext==='woff2'){
      if(!binaryAssets.has(path)){
        const binary=atob(files[path]), bytes=new Uint8Array(binary.length);
        for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);
        binaryAssets.set(path,bytes);
      }
      return new Response(binaryAssets.get(path),{headers});
    }
    return new Response(files[path],{headers});
  }
};

// Only aggregate categories, never request URLs, tokens, identities or provider errors.
async function observe(area,pending,env,ctx){
  const start=Date.now();
  let status=500;
  try{
    const response=await pending;
    status=response.status;
    return response;
  }finally{
    const ms=Date.now()-start;
    if(status>=500||status===429||ms>=5000){
      if(env.DB&&ctx)ctx.waitUntil(countBeta(env.DB,dayUTC(),area+(status>=500?'_error':status===429?'_limited':'_slow')));
      console.warn(JSON.stringify({event:'datetrip_api',area,status,ms}));
    }
  }
}
