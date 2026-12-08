import type {Locale} from '@/lib/i18n';
import type {Article,Repository} from '@/lib/content';
import {tr} from '@/lib/i18n';
import {featuredNames} from '@/lib/featured';
import {FeaturedProjects} from './featured-projects';
import {Projects} from './ui';
import { Github } from '@/app/brands';
export function ProjectPage({lang,items,live}:{lang:Locale,items:Repository[],live:boolean}){

 const t=(pt:string,en:string)=>tr(lang,pt,en);
 return <><div className="page-intro"><div className="eyebrow"><span className="eyebrow-line"/> / {t('PROJETOS','PROJECTS')}</div><h1>{t('Ideias em','Ideas in')} <span>{t('código.','code.')}</span></h1><p>{t('Aplicações, ferramentas e contribuições open source que nasceram de problemas reais. Explore as demonstrações e o código.','Applications, tools and open-source contributions born from real problems. Explore the demos and source code.')}</p><a className="button secondary" href="https://github.com/yurisalesc" target="_blank" rel="noreferrer"><Github size={19}/> @yurisalesc</a></div><FeaturedProjects lang={lang}/><section className="section extra-repos"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> GITHUB</div><h2>{t('Outros repositórios','More repositories')}</h2><p>{t('Experimentos, estudos e outros projetos públicos.','Experiments, studies and other public projects.')}</p></div></div><div className="sync-status"><span className={live?'status-dot':'status-dot stale'}/>{live?t('Sincronizado com GitHub','Synced with GitHub'):t('Exibindo última seleção verificada do GitHub','Showing last verified GitHub selection')}</div><Projects items={items.filter(p=>!featuredNames.includes(p.name))} locale={lang}/></section></>
}
