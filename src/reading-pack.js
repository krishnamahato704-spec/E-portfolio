// Read the selected public records from this release. Nothing is stored or uploaded.
export function wireReadingPack(base){
 const bar=document.querySelector('#reading-pack');
 if(!bar)return;
 const choices=[...document.querySelectorAll('[data-pack-url]')];
 const selection=()=>choices.filter(choice=>choice.checked);
 const update=()=>{
  const n=selection().length;
  bar.hidden=!n;
  bar.querySelector('[role=status]').textContent=n+' report'+(n===1?'':'s')+' selected';
 };
 choices.forEach(choice=>choice.addEventListener('change',update));
 bar.querySelector('[data-reset-pack]').onclick=()=>{
  const target=selection().find(choice=>!choice.closest('.resource-row').hidden);
  choices.forEach(choice=>choice.checked=false);
  update();
  (target||document.querySelector('#resource-search')).focus();
 };
 bar.querySelector('[data-print-pack]').onclick=()=>{
  const pack=document.createElement('section');
  pack.id='pack-printout';
  function append(parent,tag,text,url){
   const node=document.createElement(tag);
   node.textContent=text;
   if(url)node.href=new URL(url,document.baseURI).href;
   parent.append(node);
   return node;
  }
  append(pack,'h1','Krishna Mahato · Teaching evidence');
  append(pack,'a','Résumé',base+'resume/');
  for(const choice of selection()){
   const row=choice.closest('.resource-row');
   const item=append(pack,'article','');
   append(item,'h2',row.querySelector('h3').textContent);
   for(const field of row.querySelectorAll('.eyebrow,.card-meta,.resource-desc'))append(item,'p',field.textContent);
   const notes=row.querySelector('.study-notes');
   if(notes)append(item,'a','Study notes',base+'resources/#'+notes.id);
   append(item,'a','Original file',choice.dataset.packUrl);
  }
  document.body.append(pack);
  try{window.print();}finally{pack.remove();}
 };
 update();
}

export function wireStudyLinks(){
 const openStudy=()=>{
  const notes=document.getElementById(location.hash.slice(1));
  if(!notes?.matches('details.study-notes')||notes.closest('[hidden]'))return;
  notes.open=true;
  notes.querySelector('summary').focus({preventScroll:true});
  notes.scrollIntoView({block:'start'});
 };
 openStudy();
 window.addEventListener('hashchange',openStudy);
}
