  const sidebar=document.querySelector('.header');
  sidebar.id='dashboard-sidebar';
  document.body.classList.add('dashboard-layout');
  const sidebarNav=sidebar.querySelector('.top nav');
  sidebarNav.classList.add('sidebar-navigation');
  const navLabel=element('p','MENU UTAMA','sidebar-label');
  sidebarNav.before(navLabel);
  const sidebarClose=element('button','','icon-button sidebar-close');
  sidebarClose.type='button';sidebarClose.setAttribute('aria-label','Tutup menu samping');
  sidebarClose.textContent='×';sidebar.prepend(sidebarClose);
  const sidebarFooter=element('div','','sidebar-footer');
  const sidebarNote=element('div','','sidebar-note');
  sidebarNote.append(element('strong','Dinas Kesehatan'),element('span','Kabupaten Sumenep'));
  sidebarFooter.append(activate('admin-open'),sidebarNote);sidebar.append(sidebarFooter);
  const topbar=element('header','','dashboard-topbar shell');
  const menuToggle=element('button','','icon-button sidebar-toggle');
  menuToggle.type='button';menuToggle.setAttribute('aria-label','Buka menu samping');
  menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-controls',sidebar.id);
  menuToggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const topbarHeading=element('div','','dashboard-heading');
  const topbarTitle=element('h2','Dashboard');
  const topbarCaption=element('span','TERAS DINKES');
  topbarHeading.append(topbarTitle,topbarCaption);
  const searchTrigger=activate('search-open');
  searchTrigger.classList.add('dashboard-search');
  searchTrigger.append(element('span','Cari layanan atau informasi'));
  topbar.append(menuToggle,topbarHeading,searchTrigger);sidebar.after(topbar);
  const backdrop=element('button','','sidebar-backdrop');
  backdrop.type='button';backdrop.hidden=true;backdrop.tabIndex=-1;
  backdrop.setAttribute('aria-label','Tutup menu samping');sidebar.after(backdrop);
  const mobileSidebar=matchMedia('(max-width: 1000px)');
  let desktopSidebarCollapsed=false;
  function setSidebar(open,restoreFocus=false){
    const mobile=mobileSidebar.matches;
    const expanded=mobile?Boolean(open):!desktopSidebarCollapsed;
    document.body.classList.toggle('sidebar-open',mobile&&expanded);
    document.body.classList.toggle('sidebar-collapsed',!mobile&&desktopSidebarCollapsed);
    menuToggle.setAttribute('aria-expanded',String(expanded));
    menuToggle.setAttribute('aria-label',expanded?'Tutup menu samping':'Buka menu samping');
    sidebar.inert=mobile&&!expanded;
    backdrop.hidden=!(mobile&&expanded);
    if(mobile&&expanded)sidebarClose.focus();
    else if(restoreFocus)menuToggle.focus();
  }
  menuToggle.addEventListener('click',event=>{event.stopPropagation();if(!mobileSidebar.matches)desktopSidebarCollapsed=!desktopSidebarCollapsed;setSidebar(!document.body.classList.contains('sidebar-open'));updateDashboardHeading();});
  sidebarClose.addEventListener('click',()=>{if(!mobileSidebar.matches)desktopSidebarCollapsed=true;setSidebar(false,true);});
  backdrop.addEventListener('click',()=>setSidebar(false,true));
  sidebar.addEventListener('click',event=>{if(event.target.closest('a[href]')||event.target.closest('#admin-open'))setSidebar(false);});
  document.addEventListener('keydown',event=>{
    if(!mobileSidebar.matches||!document.body.classList.contains('sidebar-open'))return;
    if(event.key==='Escape'){event.preventDefault();setSidebar(false,true);return;}
    if(event.key!=='Tab')return;
    const controls=[...sidebar.querySelectorAll('a[href],button:not([disabled]),summary,[tabindex="0"]')].filter(node=>!node.hidden&&node.getClientRects().length);
    const first=controls[0],last=controls.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
  });
  mobileSidebar.addEventListener('change',()=>setSidebar(false));setSidebar(false);
  function updateDashboardHeading(){
    sidebar.querySelectorAll('.sidebar-navigation > a,.nav-group > a,.custom-tabs a,#admin-open').forEach(control=>{
      const label=control.textContent.trim();
      control.title=label;
      control.setAttribute('aria-label',label);
    });
    const route=location.hash.slice(1).split('?',1)[0];
    topbarTitle.textContent=route==='profil'?'Profil':directoryPages.get(route)?.dataset.pageTitle||'Dashboard';
    topbarCaption.textContent=document.querySelector('.brand strong').textContent;
    sidebar.querySelectorAll('.nav-group').forEach(group=>{
      const link=group.querySelector('a'),details=group.querySelector('details');
      if(link&&details&&route.startsWith(link.hash.slice(1)+'/'))details.open=true;
    });
  }
  window.addEventListener('hashchange',()=>{setSidebar(false);updateDashboardHeading();});
  const dashboardBrandObserver=new MutationObserver(updateDashboardHeading);
  dashboardBrandObserver.observe(document.querySelector('.brand strong'),{childList:true,subtree:true});
  headerObserver.disconnect();headerObserver.observe(topbar);updateDashboardHeading();
