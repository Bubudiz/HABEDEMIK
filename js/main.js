document.addEventListener('DOMContentLoaded', () => {
  const photos = [
    { url: 'aib/aib (1).jpeg', caption: 'Moment 1' },
    { url: 'aib/aib (2).jpeg', caption: 'Moment 2' },
    { url: 'aib/aib (3).jpeg', caption: 'Moment 3' },
    { url: 'aib/aib (4).jpeg', caption: 'Moment 4' },
    { url: 'aib/aib (5).jpeg', caption: 'Moment 5' },
    { url: 'aib/aib (6).jpeg', caption: 'Moment 6' },
    { url: 'aib/aib (7).jpeg', caption: 'Moment 7' },
    { url: 'aib/aib (8).jpeg', caption: 'Moment 8' },
    { url: 'aib/aib (9).jpeg', caption: 'Moment 9' },
    { url: 'aib/aib (10).jpeg', caption: 'Moment 10' },
    { url: 'aib/aib (11).jpeg', caption: 'Moment 11' },
    { url: 'aib/aib (12).jpeg', caption: 'Moment 12' },
    { url: 'aib/aib (13).jpeg', caption: 'Moment 13' },
    { url: 'aib/aib (14).jpeg', caption: 'Moment 14' },
    { url: 'aib/aib (15).jpeg', caption: 'Moment 15' },
    { url: 'aib/aib (16).jpeg', caption: 'Moment 16' },
    { url: 'aib/aib (17).jpeg', caption: 'Moment 17' },
    { url: 'aib/aib (18).jpeg', caption: 'Moment 18' },
    { url: 'aib/aib (19).jpeg', caption: 'Moment 19' },
    { url: 'aib/aib (20).jpeg', caption: 'Moment 20' },
    { url: 'aib/aib (21).jpeg', caption: 'Moment 21' },
    { url: 'aib/aib (22).jpeg', caption: 'Moment 22' },
    { url: 'aib/aib (23).jpeg', caption: 'Moment 23' },
    { url: 'aib/aib (24).jpeg', caption: 'Moment 24' },
    { url: 'aib/aib (25).jpeg', caption: 'Moment 25' },
    { url: 'aib/aib (26).jpeg', caption: 'Moment 26' },
    { url: 'aib/aib (27).jpeg', caption: 'Moment 27' }
  ];

  const tracks = [
    { name: "Awok Terompet", url: "audio/terompet.mp3" },
    { name: "Nah ini baru bener", url: "audio/bener.mp3" },
    { name: "Bintang 5", url: "audio/tensi.mp3" },
    { name: "Yoasobi", url: "audio/yoa1.mp3" },
    { name: "Yoasobi lagi", url: "audio/yoa.mp3" }
  ];

  let currentIndex = -1;
  let currentTrackIndex = 0;
  let isMusicPlaying = false;

  const photoDisplay = document.getElementById('photoDisplay');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const shutterBtn = document.getElementById('shutterBtn');
  const ageGate = document.getElementById('ageGate');
  const ageYes = document.getElementById('ageYes');
  const ageNo = document.getElementById('ageNo');
  const shutterEffect = document.getElementById('shutterEffect');
  const shutterSound = document.getElementById('shutterSound');
  const bgMusic = document.getElementById('bgMusic');
  
  // New Elements
  const menuBtn = document.getElementById('menuBtn');
  const menuPopup = document.getElementById('menuPopup');
  const closeMenu = document.getElementById('closeMenu');
  const musicPlay = document.getElementById('musicPlay');
  const musicStop = document.getElementById('musicStop');
  const musicPrev = document.getElementById('musicPrev');
  const musicNext = document.getElementById('musicNext');
  const trackNameDisplay = document.getElementById('trackName');
  const camTime = document.getElementById('camTime');
  const camDate = document.getElementById('camDate');
  const batteryLevel = document.getElementById('batteryLevel');

  // Real-time Clock
  function updateClock() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-GB', { hour12: false });
    const dateStr = now.toLocaleDateString('en-GB');
    camTime.textContent = timeStr;
    camDate.textContent = dateStr;
  }
  setInterval(updateClock, 1000);
  updateClock();

  // Battery API
  if ('getBattery' in navigator) {
    navigator.getBattery().then(battery => {
      function updateBattery() {
        batteryLevel.textContent = `🔋 ${Math.round(battery.level * 100)}%`;
      }
      updateBattery();
      battery.addEventListener('levelchange', updateBattery);
    });
  }

  // Music Logic
  function loadTrack(index) {
    bgMusic.src = tracks[index].url;
    trackNameDisplay.textContent = tracks[index].name;
    if (isMusicPlaying) bgMusic.play();
  }

  loadTrack(currentTrackIndex);

  musicPlay.addEventListener('click', () => {
    isMusicPlaying = true;
    bgMusic.play();
    musicPlay.textContent = "⏸";
  });

  musicStop.addEventListener('click', () => {
    isMusicPlaying = false;
    bgMusic.pause();
    bgMusic.currentTime = 0;
    musicPlay.textContent = "▶";
  });

  musicNext.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
  });

  musicPrev.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
  });

  bgMusic.addEventListener('ended', () => {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
    bgMusic.play();
  });

  // Menu Popup Logic
  menuBtn.addEventListener('click', () => {
    menuPopup.setAttribute('aria-hidden', 'false');
  });

  closeMenu.addEventListener('click', () => {
    menuPopup.setAttribute('aria-hidden', 'true');
  });

  // Age Gate Logic
  ageYes.addEventListener('click', () => {
    playShutter(); // Add shutter sound when starting
    gsap.to(ageGate, { opacity: 0, duration: 0.5, onComplete: () => ageGate.style.display = 'none' });
    isMusicPlaying = true;
    bgMusic.play().catch(e => console.log("Music autoplay blocked"));
    musicPlay.textContent = "⏸";
  });

  ageNo.addEventListener('click', () => {
    alert("Maaf, website ini hanya untuk usia 18 ke atas.");
    window.location.href = "https://www.google.com";
  });

  function playShutter() {
    // Stop any currently playing shutter sound to allow rapid clicking
    shutterSound.pause();
    shutterSound.currentTime = 0;
    
    // Play shutter sound
    shutterSound.play().catch(e => console.log("Shutter sound blocked"));
    
    // Visual flash effect (shutter)
    gsap.fromTo(shutterEffect, 
      { opacity: 1 }, 
      { opacity: 0, duration: 0.3, ease: "power2.out" }
    );
  }

  function updateDisplay() {
    playShutter();
    if (currentIndex === -1) {
      photoDisplay.innerHTML = `
        <div class="intro-screen">
          <h1>SELAMAT ULANG TAHUN!</h1>
          <p>Tekan tombol untuk melihat kenangan...</p>
        </div>
      `;
    } else {
      const photo = photos[currentIndex];
      photoDisplay.innerHTML = `
        <img src="${photo.url}" alt="${photo.caption}">
      `;
      gsap.from(photoDisplay.querySelector('img'), { scale: 1.1, opacity: 0, duration: 0.5, ease: "power2.out" });
    }
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= photos.length) currentIndex = 0;
    updateDisplay();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < -1) currentIndex = photos.length - 1;
    updateDisplay();
  });

  shutterBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= photos.length) currentIndex = 0;
    updateDisplay();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === ' ') shutterBtn.click();
    if (e.key === 'm' || e.key === 'M') menuBtn.click();
  });
});
