// The same controls run inside Studio. Only public pages own the address bar.
export function wireCollections(root=document, options={}) {
  const groups=[
    {list:'resource-list',row:'.resource-row',input:'resource-search',attribute:'data-filter',count:'resource-count',empty:'resource-empty',noun:'files'},
    {list:'experience-list',row:'.experience-row',input:'experience-search',attribute:'data-experience-filter',count:'experience-count',empty:'experience-empty',noun:'experiences'},
    {list:'credential-list',row:'.certificate-card',input:'credential-search',attribute:'data-credential-filter',count:'credential-count',empty:'credential-empty',noun:'credentials'},
    {list:'gallery-list',row:'.gallery-card',input:'gallery-search',attribute:'data-gallery-filter',count:'gallery-count',empty:'gallery-empty',noun:'gallery records'},
  ];
  for(const group of groups){
    const list=root.querySelector('#'+group.list);
    if(!list)continue;
    const rows=[...list.querySelectorAll(group.row)];
    const input=root.querySelector('#'+group.input);
    const buttons=[...root.querySelectorAll('['+group.attribute+']')];
    const count=root.querySelector('#'+group.count);
    const empty=root.querySelector('#'+group.empty);
    const tools=input?.closest?.('.collection-tools');
    const reset=tools?.querySelector('[data-clear-search]');
    const share=tools?.querySelector('[data-share-search]');
    const feedback=tools?.querySelector('[data-share-feedback]');
    const publicPage=typeof document!=='undefined' && root===document && !document.querySelector('#studio');
    let category='All';
    const text=new Map(rows.map(row=>[row,row.textContent.toLocaleLowerCase()]));
    const update=(write=true)=>{
      const query=input?.value.trim()||'';
      const terms=query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
      let shown=0;
      for(const row of rows){
        row.hidden=(category!=='All'&&!(row.dataset.categories||row.dataset.category||'').split('|').includes(category))||!terms.every(term=>text.get(row).includes(term));
        if(!row.hidden)shown++;
      }
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute(group.attribute)===category)));
      if(count)count.textContent=`${shown} of ${rows.length} ${group.noun} shown`;
      if(empty){
        empty.hidden=shown>0;
        if(rows.length)empty.textContent=`No ${group.noun} match. Try another category or clear the search.`;
      }
      if(feedback)feedback.textContent='';
      if(reset)reset.disabled=!query&&category==='All';
      if(publicPage&&write){
        const url=new URL(location.href);
        for(const [key,value] of [['q',query],['type',category==='All'?'':category]]){
          if(value)url.searchParams.set(key,value);
          else url.searchParams.delete(key);
        }
        if(url.hash&&!rows.some(r=>!r.hidden&&'#'+r.id===url.hash))url.hash='';
        if(url.href!==location.href)history.replaceState(history.state,'',url);
      }
    };
    const restore=()=>{
      const params=new URLSearchParams(location.search);
      const filter=params.get('type');
      category=buttons.some(b=>b.getAttribute(group.attribute)===filter)?filter:'All';
      if(input)input.value=params.get('q')||'';
      update(false);
    };
    input?.addEventListener('input',()=>update(),options);
    for(const button of buttons)button.addEventListener('click',()=>{
      category=button.getAttribute(group.attribute);
      update();
    },options);
    reset?.addEventListener('click',()=>{
      category='All';
      input.value='';
      update();
      input.focus();
    },options);
    if(publicPage){
      restore();
      window.addEventListener('popstate',restore,options);
      share?.addEventListener('click',async()=>{
        try{
          await navigator.clipboard.writeText(location.href);
          feedback.textContent='Link copied.';
        }catch{
          feedback.textContent='Copy the link from the address bar.';
        }
      },options);
    }else{
      if(share)share.hidden=true;
      update(false);
    }
  }
  root.querySelectorAll('[data-enhancement]').forEach(el=>{el.inert=false;el.removeAttribute('aria-hidden');});
}
