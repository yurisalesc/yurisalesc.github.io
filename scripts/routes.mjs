import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
const html=await readFile('dist/index.html','utf8');
const data=JSON.parse(await readFile('lib/generated-data.json','utf8'));
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const title=(page)=>html.replace(/<title>.*?<\/title>/,'<title>'+escape(page)+' | Yuri Costa</title>');
const routes=[['about','About / Sobre'],['projects','Projects / Projetos'],['blog','Blog'],['talks','Talks'],...data.articles.filter(a=>/^[a-z0-9-]{1,250}$/.test(a.slug)).map(a=>['blog/dev/'+a.slug,a.title])];
for (const [route,name] of routes){
 const dir=join('dist',route);
 await mkdir(dir,{recursive:true});await writeFile(join(dir,'index.html'),title(name));
}
await writeFile('dist/404.html',title('Page not found'));
await writeFile('dist/.nojekyll','');
console.log('Generated '+routes.length+' static permalink pages.');
