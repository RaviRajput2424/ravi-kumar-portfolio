(function(){
  const root=document.documentElement;
  const theme=document.getElementById('theme');
  function themeLabel(){if(theme)theme.setAttribute('aria-label',root.dataset.bsTheme==='dark'?'Switch to light theme':'Switch to dark theme');}
  themeLabel();
  if(theme)theme.addEventListener('click',()=>{const value=root.dataset.bsTheme==='dark'?'light':'dark';root.dataset.bsTheme=value;themeLabel();try{localStorage.setItem('theme',value)}catch(_){}});
  const toggle=document.getElementById('nav-toggle'), nav=document.getElementById('site-nav');
  if(toggle&&nav){
    const setMenu=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');};
    toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);toggle.focus()}});
  }
  const filters=document.querySelectorAll('[data-filter]');
  filters.forEach(button=>button.addEventListener('click',()=>{
    filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
    document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='All'&&card.dataset.category!==button.dataset.filter});
  }));
  const form=document.getElementById('enquiry');
  if(form){const selected=new URLSearchParams(location.search).get('service');const values={web:'Web development',mobile:'Mobile app development',ecommerce:'E-commerce development',api:'API & business integrations',cloud:'Cloud & VPS deployment',fix:'Maintenance & optimization'};const service=document.getElementById('service');if(service&&Object.prototype.hasOwnProperty.call(values,selected))service.value=values[selected];}
  if(form)form.addEventListener('submit',e=>{e.preventDefault();const get=id=>document.getElementById(id).value.trim();const msg=`Hello Ravi,\n\nName: ${get('client-name')}\nEmail: ${get('client-email')}\nService: ${get('service')}\nBudget: ${get('budget')||'To discuss'}\n\nRequirements:\n${get('details')}`;if(e.submitter?.value==='whatsapp'){window.open('https://wa.me/918210115031?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')}else{location.href='mailto:kumarravi24012002@gmail.com?subject='+encodeURIComponent('Project enquiry: '+get('service'))+'&body='+encodeURIComponent(msg)}});
  const print=document.getElementById('print-resume');if(print)print.addEventListener('click',()=>window.print());
})();
