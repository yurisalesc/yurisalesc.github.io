'use client';
import { useEffect,useState } from 'react';
import { Sun, Moon, Menu, X, CodeXml, Search, Star, ExternalLink } from 'lucide-react';
import { Github } from '@/app/brands';
import type {Article,Repository} from '@/lib/content';
import {tr,formatDate,localHref,type Locale} from '@/lib/i18n';

export function Header({lang,path}:{lang:Locale,path:string}){
 const [light,setLight]=useState(false),[open,setOpen]=useState(false);
 const t=(pt:string,en:string)=>tr(lang,pt,en);
 useEffect(()=>{let theme=false;try{theme=localStorage.getItem('portfolio-theme')==='light'}catch{};setLight(theme);document.documentElement.dataset.theme=theme?'light':'dark'},[]);
 function toggle(){const next=!light;setLight(next);document.documentElement.dataset.theme=next?'light':'dark';try{localStorage.setItem('portfolio-theme',next?'light':'dark')}catch{};}
 return <header className="site-header"><div className="shell nav"><a href={localHref("/",lang)} className="logo" aria-label={t('Início','Home')}><span className="logo-mark">YC<span>.</span></span><span className="logo-caption">YURI COSTA</span></a><button className="mobile-toggle icon-button" onClick={()=>setOpen(!open)} aria-label={open?t('Fechar menu','Close menu'):t('Abrir menu','Open menu')}>{open?<X size={22}/>:<Menu size={22}/>}</button><nav className={open?'navlinks open':'navlinks'} aria-label={t('Navegação principal','Main navigation')}>{[['/',t('Início','Home')],['/about',t('Sobre','About')],['/projects',t('Projetos','Projects')],['/blog','Blog'],['/talks','Talks']].map(([href,label])=><a key={href} className={href==='/'?path==='/'?'active':'':path.startsWith(href)?'active':''} href={localHref(href,lang)}>{label}</a>)}</nav><div className="nav-actions"><div className="language-switch" role="group" aria-label={t('Idioma','Language')}><a href={localHref(path,"pt")} aria-current={lang==="pt"?"true":undefined} lang="pt" aria-label="Português">PT</a><a href={localHref(path,"en")} aria-current={lang==="en"?"true":undefined} lang="en" aria-label="English">EN</a></div><a className="icon-button github-nav" title="GitHub" href="https://github.com/yurisalesc" target="_blank" rel="noreferrer"><Github size={20}/></a><button onClick={toggle} className="icon-button theme-toggle" aria-label={light?t('Ativar tema escuro','Enable dark theme'):t('Ativar tema claro','Enable light theme')} title={light?t('Tema escuro','Dark theme'):t('Tema claro','Light theme')}>{light?<Moon size={18}/>:<Sun size={19}/>}</button></div></div></header>
}
export function ProjectCard({p,index=0,locale}:{p:Repository,index?:number,locale:Locale}){
 const t=(pt:string,en:string)=>tr(locale,pt,en);
 return <article className="project-card"><div className="project-head"><span className={'project-icon pi-'+index%3}><CodeXml size={23}/></span><a href={p.url} target="_blank" rel="noreferrer" className="icon-button" aria-label={t('Abrir '+p.name+' no GitHub','Open '+p.name+' on GitHub')}><Github size={19}/></a></div><h3><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></h3><p>{p.description||t('Repositório público no GitHub.','Public GitHub repository.')}</p><div className="project-bottom"><span className="language">{p.language&&<><span className={'language-dot lang-'+p.language.toLowerCase().replace(/[^a-z]/g,'')}></span>{p.language}</>}{!p.language&&'Open source'}</span><div className="project-links">{p.stars!==null&&<span className="stars"><Star size={14}/> {p.stars}</span>}{p.homepage&&<a href={p.homepage} target="_blank" rel="noreferrer" aria-label={t('Abrir site do projeto','Open project website')}><ExternalLink size={17}/></a>}</div></div></article>
}
export function Projects({items,locale}:{items:Repository[],locale:Locale}){
 const t=(pt:string,en:string)=>tr(locale,pt,en);
 const [q,setQ]=useState(''),[lang,setLang]=useState(''),[forks,setForks]=useState(false);
 const langs=[...new Set(items.map(x=>x.language).filter(Boolean))].sort();
 const shown=items.filter(p=>(forks||!p.fork)&&(!lang||p.language===lang)&&[p.name,p.description,p.language].join(' ').toLowerCase().includes(q.toLowerCase()));
 return <><div className="filter-row"><label className="search"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={t('Buscar repositórios...','Search repositories...')} aria-label={t('Buscar repositórios','Search repositories')}/></label><select aria-label={t('Linguagem','Language')} value={lang} onChange={e=>setLang(e.target.value)}><option value="">{t('Todas as linguagens','All languages')}</option>{langs.map(l=><option key={l}>{l}</option>)}</select><label className="fork-label"><input type="checkbox" checked={forks} onChange={e=>setForks(e.target.checked)}/> {t('Incluir forks','Include forks')}</label></div><p className="results-count">{shown.length} {t('repositório','repositor')}{shown.length===1?t('','y'):t('s','ies')}</p><div className="projects-grid">{shown.map((p,i)=><ProjectCard key={p.name} p={p} index={i} locale={locale}/>)}</div>{!shown.length&&<div className="empty">{t('Nenhum projeto encontrado.','No projects found.')} <button className="text-btn" onClick={()=>{setQ('');setLang('');setForks(true)}}>{t('Limpar filtros','Clear filters')}</button></div>}</>
}
export function ArticleRow({a,lang}:{a:Article,lang:Locale}){
 return <article className="article-row"><div className="article-meta"><span className={'source-badge '+a.source}>{'DEV Community'}</span><time>{formatDate(a.date,lang)}</time><span>{a.minutes} {tr(lang,'min de leitura','min read')}</span></div><h3><a href={localHref('/blog/dev/'+a.slug,lang)}>{a.title}</a></h3>{a.description&&<p>{a.description}</p>}<div className="tags">{a.tags.slice(0,5).map(t=><span key={t}>#{t}</span>)}</div></article>
}
export function BlogList({items,lang}:{items:Article[],lang:Locale}){
 const t=(pt:string,en:string)=>tr(lang,pt,en);
 const [q,setQ]=useState('');
 const filtered=items.filter(a=>[a.title,a.description,...a.tags].join(' ').toLowerCase().includes(q.toLowerCase()));
 return <><div className="filter-row blog-filters"><label className="search"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={t('Buscar artigos...','Search articles...')} aria-label={t('Buscar artigos','Search articles')}/></label></div><div className="article-list">{filtered.map(a=><ArticleRow key={a.source+a.id} a={a} lang={lang}/>)}</div>{!filtered.length&&<div className="empty">{t('Nenhum artigo encontrado.','No articles found.')} <button className="text-btn" onClick={()=>{setQ('')}}>{t('Ver todos','See all')}</button></div>}</>
}
