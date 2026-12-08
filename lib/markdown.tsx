import React from 'react';
function safeUrl(s:string) {
 try{const u=new URL(s);return u.protocol==='https:'||u.protocol==='http:'?u.href:undefined;}catch{return s.startsWith('/')&&!s.startsWith('//')?s:undefined;}
}
function inline(s:string):React.ReactNode[] {
 const re=/(!?\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|~~[^~]+~~)/g;
 const out:React.ReactNode[]=[];let start=0;
 for(const m of s.matchAll(re)){
  const at=m.index??0; if(at>start)out.push(s.slice(start,at));const v=m[0],k=at;
  if(v.startsWith('![')||v.startsWith('[')){const l=v.match(/^(!?)\[([^\]]+)\]\(([^)]+)\)$/)!;const url=safeUrl(l[3]);out.push(url?l[1]?<img key={k} alt={l[2]} src={url} loading="lazy"/>:<a key={k} href={url} rel="noopener noreferrer">{l[2]}</a>:l[2]);}
  else if(v.startsWith('`'))out.push(<code key={k}>{v.slice(1,-1)}</code>);
  else if(v.startsWith('**')||v.startsWith('__'))out.push(<strong key={k}>{v.slice(2,-2)}</strong>);
  else if(v.startsWith('~~'))out.push(<del key={k}>{v.slice(2,-2)}</del>);
  else out.push(<em key={k}>{v.slice(1,-1)}</em>);
  start=at+v.length;
 }
 if(start<s.length)out.push(s.slice(start));return out;
}
export function Markdown({text}:{text:string}){
 const lines=text.replace(/\r\n/g,'\n').split('\n'), blocks:React.ReactNode[]=[];
 let i=0;
 while(i<lines.length){
  const line=lines[i], key=i;
  if(!line.trim()){i++;continue;}
  if(line.startsWith('```')){const lang=line.slice(3).trim(),c:string[]=[];i++;while(i<lines.length&&!lines[i].startsWith('```'))c.push(lines[i++]);if(i<lines.length)i++;blocks.push(<pre key={key}>{lang&&<span className="code-lang">{lang}</span>}<code>{c.join('\n')}</code></pre>);continue;}
  const h=line.match(/^(#{1,6})\s+(.+)$/);if(h){blocks.push(React.createElement('h'+Math.min(6,h[1].length+1),{key},...inline(h[2])));i++;continue;}
  if(/^\s*([-*_])\1\1+\s*$/.test(line)){blocks.push(<hr key={key}/>);i++;continue;}
  if(/^\s*>/.test(line)){const q:string[]=[];while(i<lines.length&&/^\s*>/.test(lines[i]))q.push(lines[i++].replace(/^\s*>\s?/,''));blocks.push(<blockquote key={key}>{inline(q.join(' '))}</blockquote>);continue;}
  const list=/^\s*([-+*]|\d+\.)\s+(.+)$/;
  if(list.test(line)){const ordered=/^\s*\d+\./.test(line),items:React.ReactNode[]=[];while(i<lines.length&&list.test(lines[i])&&/^\s*\d+\./.test(lines[i])===ordered){const li=lines[i++].match(list)!;items.push(<li key={i}>{inline(li[2])}</li>);}blocks.push(ordered?<ol key={key}>{items}</ol>:<ul key={key}>{items}</ul>);continue;}
  const p=[line];i++;while(i<lines.length&&lines[i].trim()&&!/^(#{1,6}\s|```|\s*>|\s*([-+*]|\d+\.)\s)/.test(lines[i]))p.push(lines[i++]);blocks.push(<p key={key}>{inline(p.join(' '))}</p>);
 }
 return <div className="markdown">{blocks}</div>;
}
