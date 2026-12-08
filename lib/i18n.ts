export type Locale = 'pt'|'en';
export const tr = (lang:Locale,pt:string,en:string) => lang==='en'?en:pt;
export const localeName=(lang:Locale)=>lang==='en'?'en-US':'pt-BR';
export const formatDate=(s:string,lang:Locale)=>new Date(s).toLocaleDateString(localeName(lang),{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'});

/** Navigation carries the language in the URL even when embedded browsers block cookies. */
export const assetHref=(path:string)=>import.meta.env.BASE_URL+path.replace(/^\//,'');
export function localHref(path:string,lang:Locale):string {
 const [base,hash]=path.split('#',2);
 const [pathname,query]=base.split('?',2);
 const params=new URLSearchParams(query??'');
 params.set('lang',lang);
 const route=pathname.replace(/^\/+|\/+$/g,'');
 return assetHref(route?route+'/':'')+'?'+params.toString()+(hash?'#'+hash:'');
}
