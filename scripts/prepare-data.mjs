import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
const file='lib/generated-data.json';
const snap=JSON.parse(await readFile('lib/public-data.json','utf8'));
const known={
 'missas-perto-de-mim':{description:'Aplicação web para encontrar horários de missas próximas.',language:'Python',homepage:'https://missaspertodemim.com.br'},
 'skill-aggregator':{description:'Organize blocos Markdown para compor skills reutilizáveis.',homepage:'https://skill-aggregator-omega.vercel.app/'},
 'my-next-contrib':{description:'Descubra sua próxima contribuição no GitHub.'},
 'minicurso-python-para-engenharia-e-ia':{description:'Minicurso de Python para engenharia e inteligência artificial.',language:'Python'},
 'go-api':{language:'Go'},'go-crud-api':{language:'Go'}
};
let data={articles:snap.articles,repos:snap.repos.map(r=>({...r,description:'',language:null,stars:null,homepage:null,updated:null,fork:false,...known[r.name]})),devLive:false,githubLive:false,syncedAt:null};
try{data=JSON.parse(await readFile(file,'utf8'))}catch{}
const slugOk=v=>typeof v==='string'&&/^[a-z0-9-]{1,250}$/.test(v);
const validAuthor=v=>['yurisales','yuricosta'].includes(String(v??'').toLowerCase());
const safeDevUrl=u=>{try{const x=new URL(u);return x.protocol==='https:'&&x.hostname==='dev.to'&&validAuthor(x.pathname.split('/')[1])&&slugOk(x.pathname.split('/')[2])}catch{return false}};
async function get(url,kind='json'){
 const github=url.startsWith('https://api.github.com/');
 const headers={Accept:github?'application/vnd.github+json':kind==='text'?'application/rss+xml, application/xml, text/xml':'application/json','User-Agent':'Yuri-Costa-Portfolio/1.0'};
 if(github&&process.env.GITHUB_TOKEN)headers.Authorization='Bearer '+process.env.GITHUB_TOKEN;
 // DEV's CDN can keep a gzip variant of the public article listing for up to 48h.
 const r=await fetch(url,{headers,cache:'no-store',signal:AbortSignal.timeout(12000)});
 if(!r.ok)throw new Error(new URL(url).hostname+' HTTP '+r.status);
 return kind==='text'?r.text():r.json();
}
async function list(url){
 const result=[];
 for(let page=1;page<=10;page++){
  const items=await get(url+'&page='+page);
  if(!Array.isArray(items))throw new Error('Invalid upstream data');
  result.push(...items);
  if(items.length<100)return result;
 }
 return result;
}
async function fetchDevArticles(){
 // The username listing is the cache key that went stale; /latest and the RSS
 // feed are fetched as well so a newly published post is not dropped.
 const pages=await Promise.allSettled([
  list('https://dev.to/api/articles?username=yurisales&per_page=100'),
  list('https://dev.to/api/articles/latest?username=yurisales&per_page=100')
 ]);
 const rows=[], known=new Set();
 for(const page of pages){
  if(page.status!=='fulfilled'){console.warn('DEV list:',String(page.reason)); continue}
  for(const a of page.value){
   if(!a?.slug||known.has(a.slug))continue;
   rows.push(a); known.add(a.slug);
  }
 }
 try{
  const xml=await get('https://dev.to/feed/yurisales','text');
  for(const m of xml.matchAll(/<item>[\s\S]*?<link>(https:\/\/dev\.to\/[^<]+)<\/link>/g)){
   if(!safeDevUrl(m[1]))continue;
   const slug=new URL(m[1]).pathname.split('/')[2];
   if(known.has(slug))continue;
   try{
    const a=await get('https://dev.to/api/articles/'+new URL(m[1]).pathname.split('/').filter(Boolean).slice(0,2).map(encodeURIComponent).join('/'));
    rows.push(a); known.add(slug);
   }catch(e){console.warn('DEV article unavailable:',slug)}
  }
 }catch(e){console.warn('DEV feed:',String(e))}
 if(!rows.length)throw new Error('Invalid upstream data');
 return rows;
}
const article=a=>({id:String(a.id),slug:a.slug,title:a.title,description:a.description??'',date:a.published_at??a.created_at,tags:Array.isArray(a.tag_list)?a.tag_list:typeof a.tags==='string'?a.tags.split(',').map(x=>x.trim()):[],minutes:a.reading_time_minutes??1,source:'dev',url:a.url});
await mkdir('public/data/articles',{recursive:true});
if(process.argv.includes('--sync')){
 const [dev,github]=await Promise.allSettled([
   fetchDevArticles(),
   list('https://api.github.com/users/yurisalesc/repos?per_page=100&sort=updated&type=owner')
 ]);
 if(dev.status==='fulfilled'){
  const rows=dev.value.filter(a=>validAuthor(a.user?.username)&&slugOk(a.slug)&&safeDevUrl(a.url)&&a.title&&a.published_at).map(article);
  if(rows.length){
   // Keep previously verified posts in case of partial provider results.
   data.articles=[...rows,...data.articles.filter(a=>!rows.some(r=>r.slug===a.slug))];
   data.devLive=true;
  }else{data.devLive=false;console.warn('DEV list returned no matching articles. Using snapshot.')}
 }else{data.devLive=false;console.warn('DEV sync:',String(dev.reason))}
 if(github.status==='fulfilled'){
  data.repos=github.value.filter(r=>!r.private&&!r.archived&&r.name!=='yurisalesc'&&r.name!=='yurisalesc.github.io').map(r=>({name:r.name,url:r.html_url,description:r.description||known[r.name]?.description||'',language:r.language,stars:r.stargazers_count,homepage:r.homepage||known[r.name]?.homepage||null,updated:r.updated_at,fork:r.fork}));
  data.githubLive=true;
 }else{data.githubLive=false;console.warn('GitHub sync:',String(github.reason))}
 if(process.argv.includes('--strict')&&(!data.devLive||!data.githubLive))throw new Error('Scheduled refresh failed; retaining the existing published website.');
 const rows=data.articles.filter(a=>slugOk(a.slug)&&safeDevUrl(a.url));
 let i=0,success=0;
 async function fetchBodies(){
  while(i<rows.length){
   const a=rows[i++], url=new URL(a.url), endpoint='https://dev.to/api/articles/'+url.pathname.split('/').filter(Boolean).slice(0,2).map(encodeURIComponent).join('/');
   try{
    const r=await get(endpoint);
    if(!validAuthor(r.user?.username)||typeof r.body_markdown!=='string')throw new Error('Invalid or unavailable article body');
    // DEV's YAML front matter is not part of the rendered article.
    const markdown=r.body_markdown.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n/,'');
    await writeFile('public/data/articles/'+a.slug+'.json',JSON.stringify({markdown}),'utf8');success++;
   }catch(e){console.warn('Article body unavailable:',a.slug)}
  }
 }
 // Limit concurrency to avoid provider rate-limit spikes.
 await Promise.all(Array.from({length:3},fetchBodies));
 data.syncedAt=new Date().toISOString();
 console.log('Sync: '+data.articles.length+' posts, '+success+' article bodies, '+data.repos.length+' repositories.');
}
data.articles=data.articles.filter(a=>slugOk(a.slug)&&safeDevUrl(a.url)).sort((a,b)=>b.date.localeCompare(a.date));
await writeFile(file,JSON.stringify(data,null,2)+'\n');
console.log('Prepared '+data.articles.length+' articles and '+data.repos.length+' repositories.');
