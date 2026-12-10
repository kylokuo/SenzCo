/* Small shared primitives. Icons are original inline line drawings. */
(() => {
  'use strict';
  const paths = {
    files:'<path d="M8 3h8l4 4v14H8zM16 3v5h4M4 7v14M11 12h6M11 16h5"/>',
    scan:'<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M7 9h10M7 13h7M7 17h4"/>',
    people:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M21 21v-3a6 6 0 0 0-4-5"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    shield:'<path d="m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6zM8 12l3 3 5-6"/>',
    link:'<path d="m10 8 2-2a4 4 0 0 1 6 6l-2 2M14 16l-2 2a4 4 0 0 1-6-6l2-2M9 15l6-6"/>',
    reset:'<path d="M4 9a8 8 0 1 1 0 6M4 3v6h6"/>',
    sync:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
    signal:'<path d="M4 20v-4M9 20v-8M14 20V8M19 20V4"/>',
    battery:'<rect x="2" y="6" width="17" height="12" rx="2"/><path d="M22 10v4M6 9v6M10 9v6M14 9v6"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
    message:'<path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2Z M7 8h10M7 12h7"/>',
    activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
    heart:'<path d="M12 21 3.5 12a5.5 5.5 0 0 1 8.5-7 5.5 5.5 0 0 1 8.5 7Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    back:'<path d="m14 6-6 6 6 6"/>',
    upload:'<path d="M4 16v5h16v-5M12 16V3M7 8l5-5 5 5"/>',
    alert:'<path d="m12 3 10 18H2zM12 9v5M12 17v1"/>',
    dot:'<circle cx="12" cy="12" r="8"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.dot}</svg>`;
  const esc = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function hydrate(root=document){root.querySelectorAll('[data-icon]').forEach(el=>{el.outerHTML=icon(el.dataset.icon);});}
  let activeRole = 'patient', toastTimer;
  function setRole(role, focus=false){
    activeRole=role;
    document.querySelectorAll('[data-role]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.role===role)));
    document.querySelectorAll('[data-device]').forEach(el=>{
      const selected=el.dataset.device===role;
      el.classList.toggle('is-focused',selected);el.classList.toggle('mobile-hidden',!selected);
    });
    if(focus)focusPanel(role);
  }
  function focusPanel(role){
    const panel=document.getElementById(role+'-view');
    const heading=panel.querySelector('h3');
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    panel.parentElement.scrollTop=0;
    panel.closest('[data-device]')?.scrollIntoView({block:'start',behavior:'auto'});
  }
  function mount(patient,doctor,{focus,guide,progress=0,scenario="start"}={}){
    const oldFocus=document.activeElement;
    const focusKey=oldFocus?.dataset?.focus;
    document.getElementById('patient-view').innerHTML=patient;
    document.getElementById('doctor-view').innerHTML=doctor;
    hydrate();
    document.querySelectorAll('.demo-progress li').forEach((item,index)=>{
      if(index===progress)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');
      item.classList.toggle('is-complete',index<progress);
    });
    document.querySelectorAll('[data-scenario]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.scenario===scenario)));
    if(guide)document.getElementById('demo-guide').innerHTML=guide;
    if(focus){setRole(focus);focusPanel(focus);}
    else if(focusKey){document.querySelector(`[data-focus="${focusKey}"]`)?.focus({preventScroll:true});}
  }
  function toast(message){
    const el=document.getElementById('toast');clearTimeout(toastTimer);el.textContent=message;el.hidden=false;
    toastTimer=setTimeout(()=>{el.hidden=true;},4200);
  }
  function showDialog(title,html){document.getElementById('dialog-title').textContent=title;document.getElementById('dialog-body').innerHTML=html;hydrate();document.getElementById('detail-dialog').showModal();}
  function download(filename,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('已导出演示数据 JSON');}
  function appHeader(name,subtitle){return `<div class="app-eyebrow"><b>${name}</b><span>${subtitle}</span></div>`;}
  function button(label,action,kind='',disabled=false){return `<button class="app-button ${kind}" data-action="${action}"${disabled?' disabled':''}>${label}</button>`;}
  function badge(label,kind=''){return `<span class="badge ${kind}">${label}</span>`;}
  document.addEventListener('click',event=>{
    const role=event.target.closest('[data-role]');if(role)setRole(role.dataset.role,true);
    if(event.target.closest('[data-action="close-dialog"]'))document.getElementById('detail-dialog').close();
  });
  document.querySelector('.role-switch').addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();const role=event.key==='Home'?'patient':event.key==='End'?'doctor':activeRole==='patient'?'doctor':'patient';
    setRole(role);document.querySelector(`[data-role="${role}"]`).focus();
  });
  window.ProductUI={icon,esc,hydrate,setRole,focusPanel,mount,toast,showDialog,download,appHeader,button,badge};
  hydrate();
})();
