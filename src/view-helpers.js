import {defaultContent,portfolioRole} from './content.js?v=editorial-20261004';
import {recruiterFacts} from './recruiter.js?v=editorial-20261004';
import {imageDimensions} from './image-dimensions.js?v=editorial-20261004';
import {documentBytes} from './asset-metadata.js?v=editorial-20261004';
import {sortQualifications} from './chronology.js?v=editorial-20261004';
export function documentSize(url,base){
 const src=imageUrl(url,base);
 const local=src?.startsWith(base+'assets/')?src.slice(base.length):'';
 const key=url==='https://oyqevsygintkjrkfbzpx.supabase.co/storage/v1/object/public/portfolio-media/redesign/24c7a756-be36-4fd8-9462-6ee980c54736.pdf'?'assets/democracy-lesson-plan.pdf':local;
 const bytes=documentBytes[key];
 if(!bytes)return '';
 const label=bytes>=1000000?(bytes/1000000).toFixed(2)+' MB':Math.ceil(bytes/1000)+' KB';
 return `<span class="file-size">(${label})</span>`;
}
export const routes={
 home:{path:'',title:portfolioRole,nav:'Home'},
 profile:{path:'profile/',title:'About & Education',nav:'About'},
 teaching:{path:'teaching/',title:'Teaching Experience',nav:'Experience'},
 resources:{path:'resources/',title:'Teaching Evidence',nav:'Teaching Evidence'},
 credentials:{path:'credentials/',title:'Credentials',nav:'Credentials'},
 resume:{path:'resume/',title:'Résumé',nav:'Résumé'},
 contact:{path:'contact/',title:'Contact',nav:'Contact'},
 pehchaan:{path:'teaching/pehchaan/',title:'Pehchaan Teaching Internship'},
 observation:{path:'teaching/observation/',title:'School Observation at Amity'},
 democracy:{path:'teaching/democracy/',title:'Democracy Lesson Plan · Class IX-B'},
 gallery:{path:'gallery/',title:'Teaching Gallery'},
 admin:{path:'admin/',title:'Portfolio Studio'},
 '404':{path:'404.html',title:'Page Not Found'}
};
export const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export const safeUrl=s=>{try{const u=new URL(s);return u.protocol==='https:'?u.href:''}catch{return ''}};
export const arrow='<span aria-hidden="true">→</span>';
export const link=(base,route,label,cls='text-link')=>`<a class="${cls}" href="${base}${routes[route].path}">${label} ${arrow}</a>`;
export const tag=s=>`<span class="tag">${esc(s)}</span>`;
export const list=items=>`<ul class="plain-list">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
// Only these exact uploads have bundled copies. Owner replacements keep their
// own URLs even when the published collection changes order.
const originalImages='https://oyqevsygintkjrkfbzpx.supabase.co/storage/v1/object/public/portfolio-media/evidence/images/';
const knownImages=new Map([
 [originalImages+'1787898353874_955zgr_certWall1_0.jpeg','certificate-1.webp'],
 [originalImages+'1787898375320_kx4r62_certWall2_0.jpeg','certificate-2.webp'],
 [originalImages+'1787898492438_n15fxx_certWall3_0.jpeg','certificate-3.webp'],
 [originalImages+'1787898560665_nhlr6b_certWall4_0.jpeg','certificate-4.webp'],
 [originalImages+'1787826897958_3tk4ud_portrait.jpeg','portrait.webp']
]);
export function imageUrl(url,base){
 if(!url)return '';
 if(knownImages.has(url))return base+'assets/'+knownImages.get(url);
 const prefix='https://krishnamahato704-spec.github.io/E-portfolio/';
 if(url.startsWith(prefix+'assets/'))return base+url.slice(prefix.length);
 if(url.startsWith('./assets/')||url.startsWith('assets/'))return base+url.replace(/^\.?\//,'');
 return safeUrl(url);
}
export function img(url,alt,base,cls='',priority=false,deferred=false){
 const src=imageUrl(url,base);
 const local=src.startsWith(base+'assets/')?src.slice(base.length):'';
 const dimensions=imageDimensions[local];
 const responsive=local==='assets/portrait.webp'?`srcset="${esc(base)}assets/portrait-360.webp 360w, ${esc(base)}assets/portrait-720.webp 720w, ${esc(src)} 1154w" sizes="${cls==='hero-avatar'?'(max-width: 760px) 100px, 305px':cls==='contact-avatar'?'90px':cls==='profile-portrait-photo'?'(max-width: 760px) 70vw, 340px':'(max-width: 650px) 140px, 180px'}"`:local==='assets/evidence/mock-election-activity.webp'?`srcset="${esc(base)}assets/previews/mock-election-activity-360.webp 360w, ${esc(base)}assets/previews/mock-election-activity-720.webp 720w, ${esc(src)} 1024w" sizes="(max-width: 760px) 90vw, 450px"`:'';
 return src?`<img class="${cls}" ${deferred?'data-src':'src'}="${esc(src)}" ${deferred?responsive.replace('srcset=','data-srcset='):responsive} alt="${esc(alt)}" ${dimensions?`width="${dimensions[0]}" height="${dimensions[1]}"`:''} ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`:'';
}
export function heading(label,title,desc=''){return `<header class="page-heading"><p class="eyebrow">${label}</p><h1>${title}</h1>${desc?`<p class="lead">${desc}</p>`:''}</header>`;}
export function sectionHead(label,title,aside=''){return `<div class="section-heading"><div>${label?`<p class="eyebrow">${label}</p>`:''}<h2>${title}</h2></div>${aside}</div>`;}
export function qualificationRows(c){return sortQualifications(c.qualifications).map(q=>`<article class="qualification"><p class="period">${esc(q.period)}</p><div><h3>${esc(q.title)}</h3><p>${esc(q.place)}</p>${q.note?`<p class="small">${esc(q.note)}</p>`:''}${q.expected?`<p class="small">Expected completion: ${esc(q.expected)}</p>`:''}</div><span class="status ${/progress/i.test(q.status)?'progress':''}">${esc(q.status)}</span></article>`).join('');}
export function optionalProfileFacts(c){return recruiterFacts(c).filter(([key])=>['Based in','Work preferences','Target classes','Boards of interest'].includes(key)).map(([label,value])=>`<p><strong>${esc(label)}:</strong> ${esc(value)}</p>`).join('');}
function stableContent(value){if(Array.isArray(value))return value.map(stableContent);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(key=>[key,stableContent(value[key])]));return value;}
export function resumeUrl(c,base,{release=false}={}){
 const custom=safeUrl(c.profile.cv);
 const matches=['profile','qualifications','experiences','competencies','certificates','resources'].every(key=>JSON.stringify(stableContent(c[key]))===JSON.stringify(stableContent(defaultContent[key])));
 return custom||(release||matches?base+'assets/krishna-mahato-resume.pdf':'');
}
export function resumeDownload(c,base,options){const url=resumeUrl(c,base,options);return url?`<a class="button primary" href="${esc(url)}" download="krishna-mahato-resume.pdf">Download Résumé PDF <span aria-hidden="true">↓</span></a>`:'<p class="small">Use Print / save as PDF for the current résumé.</p>';}
