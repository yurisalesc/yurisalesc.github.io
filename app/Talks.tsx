import {useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Download, ExternalLink, Maximize, Minimize, Presentation} from 'lucide-react';
import {Github} from './brands';
import {assetHref, tr, type Locale} from '@/lib/i18n';
import {talks, type Talk} from '@/lib/talks';
import './talks.css';

function ColabIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{color:'#f9ab00', flexShrink:0}}><path d="M16.9414 4.9757a7.033 7.033 0 0 0-4.9308 2.0646 7.033 7.033 0 0 0-.1232 9.8068l2.395-2.395a3.6455 3.6455 0 0 1 5.1497-5.1478l2.397-2.3989a7.033 7.033 0 0 0-4.8877-1.9297zM7.07 4.9855a7.033 7.033 0 0 0-4.8878 1.9316l2.3911 2.3911a3.6434 3.6434 0 0 1 5.0227.1271l1.7341-2.9737-.0997-.0802A7.033 7.033 0 0 0 7.07 4.9855zm15.0093 2.1721l-2.3892 2.3911a3.6455 3.6455 0 0 1-5.1497 5.1497l-2.4067 2.4068a7.0362 7.0362 0 0 0 9.9456-9.9476zM1.932 7.1674a7.033 7.033 0 0 0-.002 9.6816l2.397-2.397a3.6434 3.6434 0 0 1-.004-4.8916zm7.664 7.4235c-1.38 1.3816-3.5863 1.411-5.0168.1134l-2.397 2.395c2.4693 2.3328 6.263 2.5753 9.0072.5455l.1368-.1115z"/></svg>;
}

function slideHref(id: string, page: number) {
  return assetHref(`talks/${id}/${String(page).padStart(2,'0')}.webp`);
}

function SlideViewer({talk, lang}: {talk: Talk; lang: Locale}) {
  const t = (pt: string, en: string) => tr(lang, pt, en);
  const [page,setPage] = useState(1);
  const [failed,setFailed] = useState(false);
  const [fullscreen,setFullscreen] = useState(false);
  const [open,setOpen] = useState(false);
  const viewer = useRef<HTMLDivElement>(null);
  const pdf = assetHref(`talks/${talk.id}.pdf`);
  const move = (direction: number) => {
    setFailed(false);
    setPage(p=>Math.max(1, Math.min(talk.pages, p+direction)));
  };
  useEffect(()=>{
    if (!open) return;
    const next = page+1;
    if (next<=talk.pages) {const image = new Image(); image.src=slideHref(talk.id,next);}
  },[page, open, talk.id, talk.pages]);
  useEffect(()=>{
    const changed=()=>setFullscreen(document.fullscreenElement===viewer.current);
    document.addEventListener('fullscreenchange',changed);
    return ()=>document.removeEventListener('fullscreenchange',changed);
  },[]);
  const toggleFullscreen=async()=>{
    try {
      if(document.fullscreenElement===viewer.current) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch { /* The open-PDF link remains available when fullscreen is blocked. */ }
  };
  return <div ref={viewer} className="talk-viewer" role="group" aria-label={t('Visualizador de slides','Slide viewer')+': '+talk.title[lang]} onKeyDown={e=>{
    if (!open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key==='ArrowLeft') {e.preventDefault();move(-1);}
    if (e.key==='ArrowRight') {e.preventDefault();move(1);}
  }}>
    <div className="talk-slide-stage">
      {failed ? <div className="talk-slide-error"><p>{t('Não foi possível carregar o slide.','Could not load this slide.')}</p><a className="text-link" href={pdf} target="_blank" rel="noreferrer">{t('Abrir PDF original','Open original PDF')}</a></div> :
        <img key={page} src={slideHref(talk.id,page)} loading="lazy" decoding="async" alt={`${talk.title[lang]} — ${t('slide','slide')} ${page} / ${talk.pages}`} onError={()=>setFailed(true)} />}
      {!open && <button className="talk-play button primary" onClick={()=>{setOpen(true);setFailed(false)}}><Presentation size={17}/>{t('Ver slides','View slides')}</button>}
    </div>
    {open ? <div className="talk-controls">
      <button className="icon-button" type="button" disabled={page===1} onClick={()=>move(-1)} aria-label={t('Slide anterior','Previous slide')} title={t('Slide anterior','Previous slide')}><ChevronLeft size={21}/></button>
      <span className="talk-page-count" aria-live="polite">{page} / {talk.pages}</span>
      <button className="icon-button" type="button" disabled={page===talk.pages} onClick={()=>move(1)} aria-label={t('Próximo slide','Next slide')} title={t('Próximo slide','Next slide')}><ChevronRight size={21}/></button>
      {typeof document.documentElement.requestFullscreen==='function' && <button className="icon-button talk-fullscreen" type="button" onClick={()=>void toggleFullscreen()} aria-label={fullscreen?t('Sair da tela cheia','Exit fullscreen'):t('Tela cheia','Fullscreen')} title={fullscreen?t('Sair da tela cheia','Exit fullscreen'):t('Tela cheia','Fullscreen')}>{fullscreen?<Minimize size={18}/>:<Maximize size={18}/>}</button>}
    </div> : <div className="talk-controls talk-preview-caption"><span>{talk.pages} {t('slides','slides')}</span><span>PDF · PT-BR</span></div>}
  </div>;
}

function TalkCard({talk,lang}:{talk:Talk;lang:Locale}) {
  const t=(pt:string,en:string)=>tr(lang,pt,en);
  const pdf=assetHref(`talks/${talk.id}.pdf`);
  return <article className="talk-card" id={talk.id}>
    <SlideViewer talk={talk} lang={lang}/>
    <div className="talk-copy">
      <div className="article-meta"><time dateTime={String(talk.year)}>{talk.year}</time><span className="source-badge">{talk.language}</span></div>
      <h2>{talk.title[lang]}</h2>
      <p className="talk-event">{talk.event[lang]}</p>
      <p className="talk-description">{talk.description[lang]}</p>
      <div className="talk-links">
        {talk.link && <a className="button secondary" href={talk.link.url} target="_blank" rel="noreferrer">{talk.link.kind==='github'?<><Github size={19}/>{t('Repositório','Repository')}</>:<><ColabIcon/>Google Colab</>}</a>}
        <a className="text-link" href={pdf} target="_blank" rel="noreferrer"><ExternalLink size={15}/>{t('Abrir PDF','Open PDF')}</a>
        <a className="text-link" href={pdf} download><Download size={15}/>{t('Baixar','Download')}</a>
      </div>
    </div>
  </article>;
}

export function Talks({lang}:{lang:Locale}) {
  const t=(pt:string,en:string)=>tr(lang,pt,en);
  const [year,setYear]=useState('');
  const years=[...new Set(talks.map(talk=>talk.year))].sort((a,b)=>b-a);
  const ordered=[...talks].sort((a,b)=>b.year-a.year);
  const visible=ordered.filter(talk=>!year||String(talk.year)===year);
  return <>
    <div className="page-intro">
      <div className="eyebrow"><span className="eyebrow-line"/> / TALKS</div>
      <h1>{t('Ideias que ganham','Ideas that take')} <span>{t('voz.','the stage.')}</span></h1>
      <p>{t('Palestras e minicursos sobre Python, engenharia de software e inteligência artificial. Aqui você pode explorar os slides e os materiais de cada encontro.','Talks and short courses on Python, software engineering and artificial intelligence. Explore the slides and materials from each event.')}</p>
    </div>
    <div className="filter-row talks-filters"><label htmlFor="talk-year">{t('Filtrar por ano','Filter by year')}</label><select id="talk-year" value={year} onChange={e=>setYear(e.target.value)}><option value="">{t('Todos os anos','All years')}</option>{years.map(y=><option key={y} value={y}>{y}</option>)}</select><p className="results-count" aria-live="polite">{visible.length} {visible.length===1?t('apresentação','presentation'):t('apresentações','presentations')}</p></div>
    <div className="talk-list">{visible.map(talk=><TalkCard key={talk.id} talk={talk} lang={lang}/>)}</div>
    <p className="talk-note">{t('Os slides são exibidos no idioma original das apresentações (português brasileiro).','Slides are displayed in the original language of the presentations (Brazilian Portuguese).')}</p>
  </>;
}
