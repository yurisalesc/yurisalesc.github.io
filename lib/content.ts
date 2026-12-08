export type Article = {id:string; slug:string; title:string; description:string; date:string; tags:string[]; minutes:number; source:'dev'; url:string};
export type Repository = {name:string;url:string;description:string;language:string|null;stars:number|null;homepage:string|null;updated:string|null;fork:boolean};
