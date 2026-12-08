  const welcome=element('dialog','','welcome-screen');
  welcome.id='welcome-screen';welcome.setAttribute('aria-labelledby','welcome-title');
  welcome.innerHTML=`
    <div class="welcome-scene" aria-hidden="true"></div>
    <div class="welcome-scene welcome-scene--side" aria-hidden="true"></div>
    <div class="welcome-shade" aria-hidden="true"></div>
    <div class="welcome-frame">
      <div class="welcome-rail" aria-hidden="true"><span>TD</span><i></i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg><small>SUMENEP</small></div>
      <div class="welcome-content">
        <header class="welcome-header"><div class="welcome-brand"><img width="52" height="52" alt="" src="assets/teras-dinkes-icon.svg"><div><strong>TERAS DINKES</strong><span>Dinas Kesehatan Kabupaten Sumenep</span></div></div><button type="button" class="welcome-pause" aria-pressed="false">Jeda animasi</button></header>
        <div class="welcome-grid">
          <section class="welcome-intro"><span class="welcome-eyebrow">SELAMAT DATANG</span><h1 id="welcome-title">Pelayanan terhubung.<br><em>Langkah lebih mudah.</em></h1><p class="welcome-subtitle">Tata Kelola Regulasi, Administrasi, dan SDM</p><p class="welcome-description">Akses layanan, informasi, dan kebutuhan administrasi dalam satu ruang digital.</p><button type="button" class="welcome-enter">Masuk dashboard <span aria-hidden="true">↗</span></button><div class="welcome-location"><span aria-hidden="true">◉</span> Kabupaten Sumenep, Jawa Timur</div></section>
          <aside class="welcome-cards" aria-label="Akses cepat"><div class="welcome-time-card"><span>Waktu lokal Anda</span><time class="welcome-clock"></time><p class="welcome-date"></p></div><a href="#layanan" class="welcome-shortcut"><span class="welcome-shortcut-icon" aria-hidden="true">↗</span><div><strong>Layanan</strong><span>Temukan layanan yang Anda butuhkan</span></div><span aria-hidden="true">→</span></a><a href="#informasi" class="welcome-shortcut"><span class="welcome-shortcut-icon" aria-hidden="true">i</span><div><strong>Informasi</strong><span>Jelajahi informasi dan referensi</span></div><span aria-hidden="true">→</span></a></aside>
        </div>
        <footer class="welcome-footer"><div><span class="welcome-photo-label">Kantor Dinkes · Tampak depan</span><div class="welcome-photos" role="group" aria-label="Pilih foto latar"><button type="button" aria-label="Foto tampak depan" aria-pressed="true"><img src="assets/dinkes-cinematic-front.jpg" alt="" width="64" height="40"></button><button type="button" aria-label="Foto tampak samping" aria-pressed="false"><img src="assets/dinkes-cinematic-side.jpg" alt="" width="64" height="40"></button></div></div><p>Regulasi · Administrasi · SDM</p></footer>
      </div>
    </div>`;
  document.body.append(welcome);
  const replayWelcome=element('button','Layar sambutan','welcome-replay');
  replayWelcome.type='button';topbar.insertBefore(replayWelcome,searchTrigger);
  let welcomeTimer;
  let welcomePhotoTimer;
  let welcomePhotoIndex=0;
  let welcomeOpener;
  const welcomeMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const pauseWelcome=welcome.querySelector('.welcome-pause');
  function setWelcomeMotion(paused){
    welcome.classList.toggle('welcome-paused',paused);
    pauseWelcome.textContent=paused?'Putar animasi':'Jeda animasi';
    pauseWelcome.setAttribute('aria-pressed',String(paused));
    scheduleWelcomePhoto();
  }
  function scheduleWelcomePhoto(){
    clearTimeout(welcomePhotoTimer);
    if(!welcome.open||document.hidden||welcome.classList.contains('welcome-paused'))return;
    welcomePhotoTimer=setTimeout(()=>{
      selectWelcomePhoto((welcomePhotoIndex+1)%2);
      scheduleWelcomePhoto();
    },8000);
  }
  document.addEventListener('visibilitychange',scheduleWelcomePhoto);
  setWelcomeMotion(welcomeMotion.matches);
  welcomeMotion.addEventListener('change',event=>setWelcomeMotion(event.matches));
  pauseWelcome.addEventListener('click',()=>setWelcomeMotion(!welcome.classList.contains('welcome-paused')));
  function updateWelcomeBrand(){
    welcome.querySelector('.welcome-brand strong').textContent=document.querySelector('.brand strong').textContent;
    welcome.querySelector('.welcome-brand img').src=document.querySelector('.brand-mark img').src;
    welcome.querySelector('.welcome-subtitle').textContent=document.querySelector('.brand small').textContent;
  }
  new MutationObserver(updateWelcomeBrand).observe(document.querySelector('.brand'),{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  updateWelcomeBrand();
  function updateWelcomeTime(){
    const now=new Date();
    welcome.querySelector('time').dateTime=now.toISOString();
    welcome.querySelector('time').textContent=new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit'}).format(now);
    welcome.querySelector('.welcome-date').textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
  }
  function showWelcome(){
    if(welcome.open)return;
    welcomeOpener=document.activeElement;setSidebar(false);
    updateWelcomeTime();welcome.showModal();
    document.body.classList.add('welcome-open');
    welcome.querySelector('.welcome-enter').focus();
    welcomeTimer=setInterval(updateWelcomeTime,30000);
    scheduleWelcomePhoto();
  }
  welcome.addEventListener('close',()=>{
    clearInterval(welcomeTimer);clearTimeout(welcomePhotoTimer);document.body.classList.remove('welcome-open');
    try{sessionStorage.setItem('teras-welcome-seen','1');}catch{}
    if(welcomeOpener===replayWelcome)replayWelcome.focus();
    else{topbarTitle.tabIndex=-1;topbarTitle.focus();}
  });
  welcome.querySelector('.welcome-enter').addEventListener('click',()=>welcome.close());
  welcome.querySelectorAll('a[href]').forEach(link=>link.addEventListener('click',()=>welcome.close()));
  window.addEventListener('hashchange',()=>{if(welcome.open)welcome.close();});
  const photoButtons=[...welcome.querySelectorAll('.welcome-photos button')];
  function selectWelcomePhoto(index){
    welcomePhotoIndex=index;
    welcome.classList.toggle('welcome-side',index===1);
    photoButtons.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)));
    welcome.querySelector('.welcome-photo-label').textContent='Kantor Dinkes · Tampak '+(index?'samping':'depan');
  }
  photoButtons.forEach((button,index)=>button.addEventListener('click',()=>{
    selectWelcomePhoto(index);scheduleWelcomePhoto();
  }));
  replayWelcome.addEventListener('click',showWelcome);
  let seenWelcome=false;try{seenWelcome=sessionStorage.getItem('teras-welcome-seen')==='1';}catch{}
  if(!seenWelcome&&(!location.hash||location.hash==='#beranda'))showWelcome();
