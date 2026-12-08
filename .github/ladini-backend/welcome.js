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
    <section class="welcome-explore porch-journey" aria-labelledby="welcome-about-title">
      <div class="porch-stage">
        <header class="porch-greeting"><span>TERAS PENYAMBUTAN</span><h2 id="welcome-about-title">Selamat datang di kantor kami.</h2><p>Silakan pilih layanan atau informasi pada papan di dinding teras.</p></header>
        <div class="porch-camera"><div class="porch-room">
          <div class="porch-ceiling" aria-hidden="true"><i></i><i></i><i></i></div><div class="porch-wall-left" aria-hidden="true"></div><div class="porch-wall-right" aria-hidden="true"></div><div class="porch-floor" aria-hidden="true"></div><div class="porch-column porch-column-left" aria-hidden="true"></div><div class="porch-column porch-column-right" aria-hidden="true"></div>
          <div class="porch-brand"><img src="assets/teras-dinkes-icon.svg" alt="" width="40" height="40"><div><strong>TERAS DINKES</strong><span>Dinas Kesehatan Kabupaten Sumenep</span></div></div>
          <nav class="porch-board porch-services" aria-labelledby="porch-services-title"><div class="porch-board-top"><span aria-hidden="true">01</span><h3 id="porch-services-title">Layanan</h3></div><p>Kami siap membantu Anda.</p><a href="#layanan/hukum-kepegawaian-dan-umum"><span>Umum &amp; Kepegawaian</span><b aria-hidden="true">↗</b></a><a href="#layanan/penjadwalan-kegiatan"><span>Penjadwalan Kegiatan</span><b aria-hidden="true">↗</b></a><a href="#layanan/penomoran-arsip"><span>Penomoran Arsip</span><b aria-hidden="true">↗</b></a><a href="#layanan" class="porch-board-all"><span>Semua layanan</span><b aria-hidden="true">→</b></a></nav>
          <div class="porch-entrance" aria-hidden="true"><div class="porch-interior"><div class="porch-reception">SELAMAT DATANG</div></div><div class="porch-door porch-door-left"></div><div class="porch-door porch-door-right"></div><div class="porch-transom"></div></div>
          <nav class="porch-board porch-information" aria-labelledby="porch-information-title"><div class="porch-board-top"><span aria-hidden="true">02</span><h3 id="porch-information-title">Informasi</h3></div><p>Temukan referensi yang Anda perlukan.</p><a href="#informasi/lege-lex-dan-jure"><span>Regulasi &amp; Dasar Hukum</span><b aria-hidden="true">↗</b></a><a href="#informasi/sosialisasi"><span>Sosialisasi</span><b aria-hidden="true">↗</b></a><a href="#informasi/pksksb"><span>PKS / KSB</span><b aria-hidden="true">↗</b></a><a href="#informasi" class="porch-board-all"><span>Semua informasi</span><b aria-hidden="true">→</b></a></nav>
          <div class="porch-plant porch-plant-left" aria-hidden="true"><i></i><i></i><i></i><i></i><span></span></div><div class="porch-plant porch-plant-right" aria-hidden="true"><i></i><i></i><i></i><i></i><span></span></div><div class="porch-mat" aria-hidden="true">SILAKAN MASUK</div>
        </div></div>
        <footer class="porch-help"><button type="button" class="porch-back">↑ Kembali ke halaman depan</button><span>Selamat datang · Silakan pilih menu</span><a href="#beranda">Buka dashboard <span aria-hidden="true">↗</span></a></footer>
      </div>
    </section>`;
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
    const journey=welcome.querySelector('.porch-journey');
    const progress=Math.max(0,Math.min(1,(welcome.scrollTop-journey.offsetTop)/Math.max(1,journey.offsetHeight-welcome.clientHeight)));
    const reduced=welcomeMotion.matches||welcome.classList.contains('welcome-paused');
    welcome.style.setProperty('--porch-scale',reduced?'1':String(.88+progress*.12));
    welcome.style.setProperty('--porch-tilt',reduced?'0deg':(1-progress)*2+'deg');
    welcome.classList.toggle('porch-arrived',reduced||progress>.6);
    if(!reduced){
      const offset=Math.min(welcome.scrollTop,900);
      welcome.style.setProperty('--welcome-depth',offset*.16+'px');
      welcome.style.setProperty('--welcome-foreground',offset*.05+'px');
    }
  }
  welcome.addEventListener('scroll',()=>{
    if(!welcomeScrollFrame)welcomeScrollFrame=requestAnimationFrame(updateWelcomeParallax);
  },{passive:true});
  welcome.querySelector('.welcome-scroll').textContent='Gulir menuju teras ↓';
  welcome.querySelector('.welcome-scroll').addEventListener('click',()=>{const journey=welcome.querySelector('.porch-journey');const entry=matchMedia('(max-width: 800px)').matches?journey.offsetTop:journey.offsetTop+journey.offsetHeight-welcome.clientHeight;welcome.scrollTo({top:entry,behavior:welcomeMotion.matches?'instant':'smooth'});});
  welcome.querySelector('.porch-back').addEventListener('click',()=>welcome.scrollTo({top:0,behavior:welcomeMotion.matches?'instant':'smooth'}));
  function updateWelcomeBrand(){
    welcome.querySelector('.welcome-brand strong').textContent=document.querySelector('.brand strong').textContent;
    welcome.querySelector('.welcome-brand img').src=document.querySelector('.brand-mark img').src;
    welcome.querySelector('.porch-brand strong').textContent=document.querySelector('.brand strong').textContent;
    welcome.querySelector('.porch-brand img').src=document.querySelector('.brand-mark img').src;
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
    updateWelcomeParallax();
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
