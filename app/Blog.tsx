import type {Locale} from '@/lib/i18n';
import type {Article,Repository} from '@/lib/content';
import {tr} from '@/lib/i18n';
import {BlogList} from './ui';
import {BookOpen} from 'lucide-react';
export function Blog({lang,items:articles,live}:{lang:Locale,items:Article[],live:boolean}){

 const t=(pt:string,en:string)=>tr(lang,pt,en);
 return <><div className="page-intro"><div className="eyebrow"><span className="eyebrow-line"/> / BLOG</div><h1>{t('Notas do','Notes from the')} <span>{t('subsolo.','underground.')}</span></h1><p>{t('Reflexões sobre engenharia de software, IA, boas práticas e os detalhes que descubro no caminho.','Reflections on software engineering, AI, good practices and the details I discover along the way.')}</p><div className="hero-cta"><a className="button secondary" href="https://dev.to/yurisales" target="_blank" rel="noreferrer"><BookOpen size={18}/> DEV Community</a></div></div><div className="sync-status"><span className={live?'status-dot':'status-dot stale'}/>{live?t('Artigos sincronizados com DEV.to','Articles synced from DEV.to'):t('Exibindo última seleção verificada do DEV.to','Showing last verified DEV.to selection')}</div><BlogList items={articles} lang={lang}/></>
}
