  const welcome=element('dialog','','welcome-screen');
  welcome.id='welcome-screen';welcome.setAttribute('aria-labelledby','welcome-title');
  welcome.innerHTML=`
    <div class="welcome-landscape" aria-hidden="true"><div class="welcome-scene"></div><div class="welcome-scene welcome-scene--side"></div></div>
    <div class="welcome-shade" aria-hidden="true"></div>
    <div class="welcome-frame">
      <div class="welcome-content">
        <header class="welcome-header"><div class="welcome-brand"><img width="52" height="52" alt="" src="assets/teras-dinkes-icon.svg"><div><strong>TERAS DINKES</strong><span>Dinas Kesehatan Kabupaten Sumenep</span></div></div><nav aria-label="Navigasi layar sambutan"><a href="#profil">Tentang</a><a href="#layanan">Layanan</a><a href="#informasi">Informasi</a></nav><button type="button" class="welcome-pause" aria-pressed="false">Jeda animasi</button></header>
        <div class="welcome-grid">
          <section class="welcome-intro"><span class="welcome-eyebrow"><i aria-hidden="true"></i> TERHUBUNG UNTUK MELAYANI</span><h1 id="welcome-title">Mulai langkah<br>lebih mudah<br><em>bersama kami.</em></h1><p class="welcome-subtitle">Tata Kelola Regulasi, Administrasi, dan SDM</p><p class="welcome-description">Satu pintu untuk layanan, informasi, dan kebutuhan administrasi Dinas Kesehatan Kabupaten Sumenep.</p><button type="button" class="welcome-enter">Jelajahi dashboard <span aria-hidden="true">↗</span></button><div class="welcome-location"><span aria-hidden="true">◉</span> Kabupaten Sumenep, Jawa Timur</div></section>
          <aside class="welcome-cards" aria-label="Waktu lokal"><div class="welcome-time-card"><span>Waktu lokal Anda</span><time class="welcome-clock"></time><p class="welcome-date"></p></div></aside>
        </div>
        <footer class="welcome-footer"><button type="button" class="welcome-scroll">Gulir untuk mengenal <span aria-hidden="true">↓</span></button><div><span class="welcome-photo-label">Ilustrasi Dinkes · Tampak depan</span><div class="welcome-photos" role="group" aria-label="Pilih foto latar"><button type="button" aria-label="Foto tampak depan" aria-pressed="true"><img src="assets/dinkes-illustrated-front.jpg" alt="" width="64" height="40"></button><button type="button" aria-label="Foto tampak samping" aria-pressed="false"><img src="assets/dinkes-illustrated-side.jpg" alt="" width="64" height="40"></button></div></div></footer>
      </div>
      <svg class="welcome-hills" aria-hidden="true" viewBox="0 0 1440 180" preserveAspectRatio="none"><path fill="#236762" fill-opacity=".7" d="M0 60Q240 170 480 100T960 90T1440 45V180H0Z"/><path fill="#103f3e" d="M0 110Q250 30 550 140T1100 110T1440 100V180H0Z"/><path fill="#082f31" d="M0 145Q240 100 520 160T1050 150T1440 145V180H0Z"/></svg>
    </div>
    <section class="welcome-explore" aria-labelledby="welcome-about-title"><div class="welcome-about"><span class="welcome-eyebrow">KENALI TERAS DINKES</span><h2 id="welcome-about-title">Satu ruang digital.<br><em>Banyak kemudahan.</em></h2><p>Menghubungkan kebutuhan regulasi, administrasi, dan kepegawaian agar layanan semakin mudah dijangkau.</p></div><div class="welcome-features"><a href="#informasi/lege-lex-dan-jure"><span class="welcome-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v17M5 20h14M4 7h16M6 7l-4 7h8L6 7Zm12 0-4 7h8l-4-7Z"/></svg></span><span class="welcome-feature-number">01 / REGULASI</span><h3>Referensi yang terhubung</h3><p>Temukan peraturan dan informasi hukum yang mendukung pekerjaan Anda.</p><span class="welcome-feature-link">Jelajahi informasi <b aria-hidden="true">↗</b></span></a><a href="#layanan"><span class="welcome-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-12 4h3m2 0h3m-8 3h3"/></svg></span><span class="welcome-feature-number">02 / ADMINISTRASI</span><h3>Layanan dalam jangkauan</h3><p>Akses kebutuhan administrasi dan penjadwalan kegiatan melalui satu portal.</p><span class="welcome-feature-link">Lihat layanan <b aria-hidden="true">↗</b></span></a><a href="#layanan/hukum-kepegawaian-dan-umum"><span class="welcome-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2M19 4a4 4 0 0 1 0 8M22 21v-2a7 7 0 0 0-2-5"/></svg></span><span class="welcome-feature-number">03 / SUMBER DAYA MANUSIA</span><h3>Mendukung setiap langkah</h3><p>Informasi umum dan kepegawaian untuk menunjang kebutuhan aparatur.</p><span class="welcome-feature-link">Buka kepegawaian <b aria-hidden="true">↗</b></span></a></div><footer class="welcome-bottom"><span>Dinas Kesehatan Kabupaten Sumenep</span><a href="#beranda">Masuk ke dashboard <span aria-hidden="true">↗</span></a></footer></section>`;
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
  let welcomeScrollFrame;
  function updateWelcomeParallax(){
    welcomeScrollFrame=undefined;
    if(welcomeMotion.matches||welcome.classList.contains('welcome-paused'))return;
    const offset=Math.min(welcome.scrollTop,900);
    welcome.style.setProperty('--welcome-depth',offset*.16+'px');
    welcome.style.setProperty('--welcome-foreground',offset*.05+'px');
  }
  welcome.addEventListener('scroll',()=>{
    if(!welcomeScrollFrame)welcomeScrollFrame=requestAnimationFrame(updateWelcomeParallax);
  },{passive:true});
  welcome.querySelector('.welcome-scroll').addEventListener('click',()=>welcome.scrollTo({top:welcome.querySelector('.welcome-explore').offsetTop,behavior:welcomeMotion.matches?'instant':'smooth'}));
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
    welcome.scrollTop=0;welcome.style.setProperty('--welcome-depth','0px');welcome.style.setProperty('--welcome-foreground','0px');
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
  welcome.querySelector('.welcome-enter').addEventListener('click',()=>{location.hash='#beranda';welcome.close();});
  welcome.querySelectorAll('a[href]').forEach(link=>link.addEventListener('click',()=>welcome.close()));
  window.addEventListener('hashchange',()=>{if(welcome.open)welcome.close();});
  const photoButtons=[...welcome.querySelectorAll('.welcome-photos button')];
  function selectWelcomePhoto(index){
    welcomePhotoIndex=index;
    welcome.classList.toggle('welcome-side',index===1);
    photoButtons.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)));
    welcome.querySelector('.welcome-photo-label').textContent='Ilustrasi Dinkes · Tampak '+(index?'samping':'depan');
  }
  photoButtons.forEach((button,index)=>button.addEventListener('click',()=>{
    selectWelcomePhoto(index);scheduleWelcomePhoto();
  }));
  replayWelcome.addEventListener('click',showWelcome);
  let seenWelcome=false;try{seenWelcome=sessionStorage.getItem('teras-welcome-seen')==='1';}catch{}
  if(!seenWelcome&&(!location.hash||location.hash==='#beranda'))showWelcome();
