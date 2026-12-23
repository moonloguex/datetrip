import {readFile,writeFile,mkdir,copyFile,readdir,cp} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const manifest=JSON.parse(await readFile('.openai/hosting.json','utf8'));
assert.ok(manifest.project_id&&!manifest.static);
const files={};
const assets=(await readdir('client/assets')).filter(name=>/^[\w.-]+\.(jpg|woff2|txt)$/.test(name)).sort();
for(const name of ['index.html','app.js','guest.js','plans.js','beta.js','icon.svg','maps.js','style.css',...assets.map(name=>'assets/'+name)]){
  files['/'+name]=await readFile('client/'+name,/\.(jpg|woff2)$/.test(name)?'base64':'utf8');
}
await cp('drizzle','dist/drizzle',{recursive:true});
const tags=Object.fromEntries(Object.entries(files).map(([path,data])=>
  [path,'W/"'+createHash('sha256').update(data).digest('hex').slice(0,24)+'"']));
const code=[await readFile('library-api.mjs','utf8'),await readFile('route-api.mjs','utf8'),await readFile('worker/index.js','utf8'),
  'const tags='+JSON.stringify(tags)+';','const files='+JSON.stringify(files)+';'].join('\n');
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
await writeFile('dist/server/index.js',code);
console.log('Worker built with '+Object.keys(files).length+' frontend files.');
