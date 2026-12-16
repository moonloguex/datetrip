// build.mjs appends the frontend asset table and bundles route-api.mjs into this module.
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',jpg:'image/jpeg',woff2:'font/woff2',txt:'text/plain; charset=utf-8'};
const binaryAssets=new Map();
export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    const path=url.pathname==='/'?'/index.html':url.pathname;
    if(path==='/api/library'||path.startsWith('/api/library/'))return observe('library',libraryAPI(request,env));
    if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    if(path.startsWith('/api/')){
      if(request.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET'}});
      const origin=request.headers.get('origin');
      if((origin&&origin!==url.origin)||request.headers.get('sec-fetch-site')==='cross-site')return new Response(null,{status:403});
      return observe(path==='/api/route'?'route':'map',routeAPI(url,env));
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
async function observe(area,pending){
  const start=Date.now();
  let status=500;
  try{
    const response=await pending;
    status=response.status;
    return response;
  }finally{
    const ms=Date.now()-start;
    if(status>=500||status===429||ms>=5000){
      console.warn(JSON.stringify({event:'datetrip_api',area,status,ms}));
    }
  }
}
