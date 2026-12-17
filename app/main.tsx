import {createRoot} from 'react-dom/client';
import {useState,useEffect} from 'react';
import {BookOpen} from 'lucide-react';
import {Github,Linkedin} from './brands';
import {Header} from './ui';
import {Home} from './Home';
import {About} from './About';
import {ProjectPage} from './ProjectPage';
import {Blog} from './Blog';
import {Talks} from './Talks';
import {Markdown} from '@/lib/markdown';
import {tr,localeName,localHref,formatDate,assetHref,type Locale} from '@/lib/i18n';
import type {Article,Repository} from '@/lib/content';
import snapshot from '@/lib/generated-data.json';
import './globals.css';
const base=import.meta.env.BASE_URL.replace(/\/$/,'');
const path=location.pathname.slice(base.length).replace(/\/$/,'')||'/';
const query=new URLSearchParams(location.search).get('lang');
let stored:string|null=null; try{stored=localStorage.getItem('portfolio-lang')}catch{}
const lang:Locale=query==='en'||query==='pt'?query:stored==='en'?'en':'pt';
try{localStorage.setItem('portfolio-lang',lang)}catch{}
document.documentElement.lang=localeName(lang);
const t=(pt:string,en:string)=>tr(lang,pt,en);
const articles:Article[]=snapshot.articles.map(a=>({...a,source:'dev'}));
const repos:Repository[]=snapshot.repos;
function FeedPage({home=false}:{home?:boolean}){
 return home?<Home lang={lang} articles={articles}/>:<Blog lang={lang} items={articles} live={snapshot.devLive}/>;
}
function Projects(){return <ProjectPage lang={lang} items={repos} live={snapshot.githubLive}/>;}
function Missing(){return <div className="page-intro"><div className="eyebrow">404</div><h1>{t('Página não encontrada','Page not found')}</h1><a className="button secondary" href={localHref('/',lang)}>{t('Voltar ao início','Back to home')}</a></div>}
function Reading({slug}:{slug:string}){
 const known=articles.find(x=>x.slug===slug);
 const [body,setBody]=useState<string|undefined>();
 const [loading,setLoading]=useState(true);
 useEffect(()=>{const c=new AbortController();fetch(assetHref('data/articles/'+encodeURIComponent(slug)+'.json'),{signal:c.signal}).then(r=>r.ok?r.json():null).then(d=>{if(!c.signal.aborted&&typeof d?.markdown==='string')setBody(d.markdown)}).catch(()=>{}).finally(()=>{if(!c.signal.aborted)setLoading(false)});return()=>c.abort()},[slug]);
 if(!known)return <Missing/>;
 return <article className="reading"><a className="text-link" href={localHref('/blog',lang)}>{t('Voltar ao blog','Back to blog')}</a><div className="article-meta"><span className="source-badge dev">DEV Community</span><time>{formatDate(known.date,lang)}</time><span>{known.minutes} {t('min de leitura','min read')}</span></div><h1>{known.title}</h1>{known.description&&<p className="lead">{known.description}</p>}<div className="author">Yuri Costa · {known.tags.map(x=>'#'+x).join(' ')}</div>{body?<Markdown text={body}/>:<p>{loading?t('Carregando artigo…','Loading article…'):t('O conteúdo completo está disponível na publicação original.','The full article is available on its original publication.')}</p>}<a className="button secondary" href={known.url} target="_blank" rel="noreferrer">{t('Ver no DEV.to','View on DEV.to')}</a></article>;
}
function App(){
 let page:React.ReactNode;
 if(path==='/')page=<FeedPage home/>;
 else if(path==='/about')page=<About lang={lang}/>;
 else if(path==='/projects')page=<Projects/>;
 else if(path==='/blog')page=<FeedPage/>;
 else if(path==='/talks')page=<Talks lang={lang}/>;
 else {const m=path.match(/^\/blog\/dev\/([a-z0-9-]{1,250})$/);page=m?<Reading slug={m[1]}/>:<Missing/>}
 return <><Header lang={lang} path={path}/><main className="shell main">{page}</main><footer className="shell footer"><div><a className="footer-name" href={localHref('/',lang)}>YC<span>.</span></a><p>© {new Date().getFullYear()} Yuri Costa · {t('Feito para a web.','Built for the web.')}</p></div><div className="footer-right"><div className="footer-social"><a href="https://github.com/yurisalesc" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a><a href="https://dev.to/yurisales" target="_blank" rel="noreferrer" aria-label="DEV Community"><BookOpen size={19}/></a><a href="https://linkedin.com/in/yuriscosta" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a></div><span>BUILD. WRITE. REPEAT.</span></div></footer></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
