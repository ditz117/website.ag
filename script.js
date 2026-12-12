// =========================================================================
// KONFIGURASI TANGGAL JADIAN (23 FEBRUARI 2025 - SEKARANG)
// =========================================================================
const ANNIVERSARY_DATE = new Date('2025-02-23T00:00:00+07:00');

// =========================================================================
// LIRIK SHAPE OF MY HEART (LENGKAP 4 BAIT SESUAI PERMINTAAN USER)
// =========================================================================
const LYRICS = [
  {
    time: 0,
    photoId: 1,
    text: "I don't know where to start",
    sub: 'But to show you the shape of my heart'
  },
  {
    time: 4.4,
    photoId: 2,
    text: 'But to show you the shape of my heart',
    sub: "I'm looking back on things I've done"
  },
  {
    time: 14.5,
    photoId: 3,
    text: "I'm looking back on things I've done",
    sub: 'I never wanna play the same old part'
  },
  {
    time: 20.4,
    photoId: 4,
    text: 'I never wanna play the same old part',
    sub: 'Or keep you in the dark'
  },
  {
    time: 26.2,
    photoId: 5,
    text: 'Or keep you in the dark',
    sub: '(Keep you in the dark)'
  },
  {
    time: 28.2,
    photoId: 6,
    text: '(Keep you in the dark)',
    sub: 'Now let me show you the shape of my heart'
  },
  {
    time: 30.5,
    photoId: 7,
    text: 'Now let me show you the shape of my heart',
    sub: "Looking back on the things I've done"
  },
  {
    time: 35.3,
    photoId: 8,
    text: "Looking back on the things I've done",
    sub: 'I was trying to be someone'
  },
  {
    time: 39.2,
    photoId: 9,
    text: 'I was trying to be someone',
    sub: '(Trying to be someone)'
  },
  {
    time: 41.5,
    photoId: 9,
    text: '(Trying to be someone)',
    sub: 'I played my part'
  },
  {
    time: 43.5,
    photoId: 10,
    text: 'I played my part',
    sub: 'Kept you in the dark'
  },
  {
    time: 45.4,
    photoId: 11,
    text: 'Kept you in the dark',
    sub: 'Now let me show you the shape of my heart'
  },
  {
    time: 49.2,
    photoId: 12,
    text: 'Now let me show you the shape of my heart',
    sub: '(Now let me show you the true shape of my heart!)'
  },
  {
    time: 52.5,
    photoId: 12,
    text: '(Now let me show you the true shape of my heart!)',
    sub: "Looking back on the things I've done"
  },
  {
    time: 58.0,
    photoId: 1,
    text: "Looking back on the things I've done",
    sub: 'I was trying to be someone'
  },
  {
    time: 62.0,
    photoId: 2,
    text: 'I was trying to be someone',
    sub: 'I played my part'
  },
  {
    time: 66.0,
    photoId: 3,
    text: 'I played my part',
    sub: 'Kept you in the dark'
  },
  {
    time: 68.5,
    photoId: 4,
    text: 'Kept you in the dark',
    sub: 'Now let me show you the shape of'
  },
  {
    time: 71.5,
    photoId: 5,
    text: 'Now let me show you the shape of',
    sub: 'Show you the shape of my heart'
  },
  {
    time: 74.5,
    photoId: 6,
    text: 'Show you the shape of my heart',
    sub: 'Aditya Pratama & Ghea Hensi Dilha'
  }
];

// =========================================================================
// 12 FOTO ASLI DARI WORKSPACE (ALBUM ADITYA PRATAMA & GHEA HENSI DILHA)
// =========================================================================
const PHOTOS = [
  {
    id: 1,
    title: 'Momen Pertama Kita',
    album: 'aditya',
    albumLabel: 'Album Aditya Pratama',
    displayDate: '23 Feb 2026',
    location: 'Kenangan Kita',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.57.04.jpeg',
    caption: 'Awal dari perjalanan kita sejak 23 Februari 2026.'
  },
  {
    id: 2,
    title: 'Senyum Terbaik Hari Ini',
    album: 'ghea',
    albumLabel: 'Album Ghea Hensi Dilha',
    displayDate: '2026',
    location: 'Momen Spesial',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.57.05.jpeg',
    caption: 'Salah satu potret favorit yang selalu bikin kangen.'
  },
  {
    id: 3,
    title: 'Cerita di Balik Layar',
    album: 'aditya',
    albumLabel: 'Album Aditya Pratama',
    displayDate: '2026',
    location: 'Bersama Kamu',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.57.05 (1).jpeg',
    caption: 'Setiap detik bersamamu selalu layak untuk disimpan.'
  },
  {
    id: 4,
    title: 'Hangatnya Kebersamaan',
    album: 'ghea',
    albumLabel: 'Album Ghea Hensi Dilha',
    displayDate: '2026',
    location: 'Ruang Kita',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.57.05 (2).jpeg',
    caption: 'Tawa kecil dan suasana hangat yang tidak tergantikan.'
  },
  {
    id: 5,
    title: 'Langkah Bersama',
    album: 'aditya',
    albumLabel: 'Album Aditya Pratama',
    displayDate: '2026',
    location: 'Perjalanan Kita',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.21.jpeg',
    caption: 'Berjalan beriringan melewati hari demi hari.'
  },
  {
    id: 6,
    title: 'Tatapan Penuh Arti',
    album: 'ghea',
    albumLabel: 'Album Ghea Hensi Dilha',
    displayDate: '2026',
    location: 'Momen Kita',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.22.jpeg',
    caption: 'Tidak perlu banyak kata, cukup saling mengerti.'
  },
  {
    id: 7,
    title: 'Potret Sederhana',
    album: 'aditya',
    albumLabel: 'Album Aditya Pratama',
    displayDate: '2026',
    location: 'Hari Indah',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.23.jpeg',
    caption: 'Momen sederhana yang justru paling membekas di ingatan.'
  },
  {
    id: 8,
    title: 'Cahaya di Sore Itu',
    album: 'ghea',
    albumLabel: 'Album Ghea Hensi Dilha',
    displayDate: '2026',
    location: 'Sudut Favorit',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.23 (1).jpeg',
    caption: 'Selalu ada alasan untuk tersenyum saat melihat foto ini.'
  },
  {
    id: 9,
    title: 'Shape of My Heart',
    album: 'ghea',
    albumLabel: 'Album Ghea Hensi Dilha',
    displayDate: '2026',
    location: 'Di Hati',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.23 (2).jpeg',
    caption: 'Bagian penting dari cerita Aditya Pratama & Ghea Hensi Dilha.'
  },
  {
    id: 10,
    title: 'Kenangan Tak Terlupa',
    album: 'aditya',
    albumLabel: 'Album Aditya Pratama',
    displayDate: '2026',
    location: 'Bersama',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.24.jpeg',
    caption: 'Menyimpan rasa syukur di setiap momen yang tercipta.'
  },
  {
    id: 11,
    title: 'Senyuman Terindah',
    album: 'ghea',
    albumLabel: 'Album Ghea Hensi Dilha',
    displayDate: '2026',
    location: 'Favoritku',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.24 (1).jpeg',
    caption: 'Terima kasih sudah selalu menemani sampai hari ini.'
  },
  {
    id: 12,
    title: 'Selamanya Kita',
    album: 'aditya',
    albumLabel: 'Album Aditya Pratama',
    displayDate: '2026',
    location: '23 Feb — Kini',
    imageUrl: 'WhatsApp Image 2026-12-10 at 21.59.24 (2).jpeg',
    caption: 'Ujung dari formasi hati, awal dari banyak cerita baru bersama.'
  }
];

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23064e3b'/%3E%3Cstop offset='100%25' stop-color='%2310b981'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='600' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='20'%3EFoto Kenangan%3C/text%3E%3C/svg%3E";

// Player State
let isPlaying = false;
let hasLocalMedia = true;
let isCustomAudio = false;
let simTime = 0;
let simDuration = 57;
let simInterval = null;
let isMuted = false;

// DOM Elements
const navDays = document.getElementById('navDays');
const navTotalHours = document.getElementById('navTotalHours');
const navClock = document.getElementById('navClock');
const stageContainer = document.getElementById('stageContainer');
const bgPhotoWall = document.getElementById('bgPhotoWall');
const floatingStage = document.getElementById('floatingStage');
const lyricsStage = document.getElementById('lyricsStage');
const lyricText = document.getElementById('lyricText');
const lyricSubtext = document.getElementById('lyricSubtext');
const playPauseBtn = document.getElementById('playPauseBtn');
const playIcon = document.getElementById('playIcon');
const prevLyricBtn = document.getElementById('prevLyricBtn');
const nextLyricBtn = document.getElementById('nextLyricBtn');
const muteBtn = document.getElementById('muteBtn');
const volumeIcon = document.getElementById('volumeIcon');
const progressTrack = document.getElementById('progressTrack');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTimeEl');
const durationTimeEl = document.getElementById('durationTimeEl');
const audioHint = document.getElementById('audioHint');
const bgAudio = document.getElementById('bgAudio');
const audioFileInput = document.getElementById('audioFileInput');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');

// Modal Elements
const photoModal = document.getElementById('photoModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalImage = document.getElementById('modalImage');
const modalDate = document.getElementById('modalDate');

// =========================================================================
// REAL-TIME TIMER (23 FEBRUARI 2025 - SEKARANG: TOTAL HARI & TOTAL JAM)
// =========================================================================
function updateRelationshipTimer() {
  const now = new Date();
  const diffMs = Math.max(0, now - ANNIVERSARY_DATE);

  const totalSeconds = Math.floor(diffMs / 1000);
  const totalDays = Math.floor(totalSeconds / 86400);
  const totalHours = Math.floor(totalSeconds / 3600);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');

  navDays.textContent = totalDays.toLocaleString('id-ID');
  navTotalHours.textContent = totalHours.toLocaleString('id-ID');
  navClock.textContent = `${hh}:${mm}:${ss}`;
}

// =========================================================================
// CINEMATIC PLAYER & 12-POINT HEART FORMATION
// =========================================================================
function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function getTriggerTimeForPhoto(photoId) {
  const first = LYRICS.find((item) => item.photoId === photoId);
  return first ? first.time : 0;
}

function distributeLyricTimes(duration) {
  const usable = Math.max(12, duration * 0.9);
  const step = usable / LYRICS.length;
  LYRICS.forEach((item, idx) => {
    item.time = Number((idx * step).toFixed(2));
  });
  // Perbarui data-trigger-time pada 12 kartu foto
  document.querySelectorAll('.floating-memory').forEach((card) => {
    const photoId = Number(card.dataset.photoId);
    card.dataset.triggerTime = getTriggerTimeForPhoto(photoId);
  });
}

function buildBgPhotoWall() {
  if (!bgPhotoWall) return;
  const rows = [
    { dir: 'scroll-left', dur: '48s', offset: 0 },
    { dir: 'scroll-right', dur: '58s', offset: 3 },
    { dir: 'scroll-left', dur: '52s', offset: 6 },
    { dir: 'scroll-right', dur: '62s', offset: 9 },
    { dir: 'scroll-left', dur: '46s', offset: 2 },
    { dir: 'scroll-right', dur: '55s', offset: 5 }
  ];

  bgPhotoWall.innerHTML = rows
    .map((row) => {
      const shifted = [...PHOTOS.slice(row.offset), ...PHOTOS.slice(0, row.offset)];
      const half = [...shifted, ...shifted];
      const doubled = [...half, ...half];
      const tiles = doubled
        .map(
          (p) => `
            <div class="bg-photo-tile">
              <img src="${p.imageUrl}" alt="" decoding="async" onerror="this.src='${FALLBACK_IMAGE}'" class="w-full h-full object-cover" />
            </div>
          `
        )
        .join('');
      return `<div class="bg-photo-row ${row.dir}" style="--bg-dur:${row.dur};">${tiles}</div>`;
    })
    .join('');
}

function buildFloatingMemories() {
  // 12 Titik koordinat membentuk siluet LOVE simetris (responsif: HP/iPad di tengah, Laptop/Desktop di kanan)
  const heartSlots = [
    { dLeft: '72%', dTop: '28%', mLeft: '50%', mTop: '26%', rot: '0deg' },   // 1. Lekukan tengah atas
    { dLeft: '63%', dTop: '18%', mLeft: '32%', mTop: '16%', rot: '-5deg' },  // 2. Lengkung kiri atas
    { dLeft: '81%', dTop: '18%', mLeft: '68%', mTop: '16%', rot: '5deg' },   // 3. Lengkung kanan atas
    { dLeft: '54%', dTop: '26%', mLeft: '14%', mTop: '28%', rot: '-8deg' },  // 4. Bahu kiri
    { dLeft: '90%', dTop: '26%', mLeft: '86%', mTop: '28%', rot: '8deg' },   // 5. Bahu kanan
    { dLeft: '52%', dTop: '43%', mLeft: '12%', mTop: '48%', rot: '-6deg' },  // 6. Sisi kiri tengah
    { dLeft: '92%', dTop: '43%', mLeft: '88%', mTop: '48%', rot: '6deg' },   // 7. Sisi kanan tengah
    { dLeft: '58%', dTop: '59%', mLeft: '24%', mTop: '66%', rot: '-4deg' },  // 8. Kiri bawah
    { dLeft: '86%', dTop: '59%', mLeft: '76%', mTop: '66%', rot: '4deg' },   // 9. Kanan bawah
    { dLeft: '65%', dTop: '71%', mLeft: '38%', mTop: '79%', rot: '-3deg' },  // 10. Kiri menuju ujung
    { dLeft: '79%', dTop: '71%', mLeft: '62%', mTop: '79%', rot: '3deg' },   // 11. Kanan menuju ujung
    { dLeft: '72%', dTop: '81%', mLeft: '50%', mTop: '89%', rot: '0deg' }    // 12. Ujung bawah hati
  ];

  floatingStage.innerHTML = PHOTOS.map((photo, i) => {
    const slot = heartSlots[i % heartSlots.length];
    const firstLyric = LYRICS.find((l) => l.photoId === photo.id) || LYRICS[0];
    return `
      <div
        class="floating-memory cursor-pointer"
        data-photo-id="${photo.id}"
        data-trigger-time="${firstLyric.time}"
        style="--d-left:${slot.dLeft}; --d-top:${slot.dTop}; --m-left:${slot.mLeft}; --m-top:${slot.mTop}; --rot:${slot.rot};"
      >
        <img src="${photo.imageUrl}" alt="${photo.title}" onerror="this.src='${FALLBACK_IMAGE}'" class="w-full aspect-square object-cover" />
        <div class="p-2 bg-[#061A12]/92 border-t border-emerald-300/15">
          <p class="floating-lyric-text text-[9.5px] font-serif italic text-white leading-tight">"${firstLyric.text}"</p>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.floating-memory').forEach((card) => {
    card.addEventListener('click', () => {
      const photo = PHOTOS.find((p) => p.id === Number(card.dataset.photoId));
      if (photo) openModal(photo);
    });
  });
}

function syncLyricToTime(currentSec) {
  let active = LYRICS[0];
  for (const item of LYRICS) {
    if (currentSec >= item.time) active = item;
  }

  // Update lirik & foto secara bersamaan tanpa delay
  if (lyricText.textContent !== active.text) {
    lyricText.textContent = active.text;
    lyricSubtext.textContent = active.sub;
  }

  // Foto aktif tampil besar di spotlight; foto sebelumnya bergeser menyusun formasi Love
  document.querySelectorAll('.floating-memory').forEach((card) => {
    const triggerTime = Number(card.dataset.triggerTime);
    const photoId = Number(card.dataset.photoId);
    const hasAppeared = currentSec >= triggerTime;
    const isCurrent = hasAppeared && photoId === active.photoId;
    const isInHeart = hasAppeared && !isCurrent;

    if (isCurrent) {
      const lyricEl = card.querySelector('.floating-lyric-text');
      if (lyricEl) lyricEl.textContent = `"${active.text}"`;
    }

    card.classList.toggle('is-current', isCurrent);
    card.classList.toggle('in-heart', isInHeart);
  });
}

function updatePlayerProgressUI(current, total) {
  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  progressBar.style.width = `${pct}%`;
  currentTimeEl.textContent = formatTime(current);
  durationTimeEl.textContent = `-${formatTime(Math.max(0, total - current))}`;
  syncLyricToTime(current);
}

function activateStageLayout(active) {
  if (active) {
    stageContainer.classList.remove('justify-center');
    stageContainer.classList.add('lg:justify-between');
    lyricsStage.classList.remove('hidden');
    lyricsStage.classList.add('flex');
    floatingStage.classList.remove('hidden', 'opacity-0');
    floatingStage.classList.add('opacity-100');
    syncLyricToTime(hasLocalMedia ? bgAudio.currentTime : simTime);
    audioHint.textContent = 'Memutar Shape of My Heart — klik foto untuk detail';
  }
}

function startFallbackTimer() {
  hasLocalMedia = false;
  clearInterval(simInterval);
  simInterval = setInterval(() => {
    simTime = (simTime + 1) % simDuration;
    updatePlayerProgressUI(simTime, simDuration);
  }, 1000);
}

function updatePlayButtonIcon(playing) {
  playPauseBtn.innerHTML = playing
    ? '<i data-lucide="pause" class="w-5 h-5 fill-slate-950"></i>'
    : '<i data-lucide="play" class="w-5 h-5 fill-slate-950 ml-0.5"></i>';
  lucide.createIcons();
}

let rafId = null;

function startSyncLoop() {
  cancelAnimationFrame(rafId);
  const tick = () => {
    if (!isPlaying) return;
    if (hasLocalMedia && bgAudio.duration) {
      updatePlayerProgressUI(bgAudio.currentTime, bgAudio.duration);
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function togglePlay() {
  isPlaying = !isPlaying;

  if (isPlaying) {
    updatePlayButtonIcon(true);
    activateStageLayout(true);

    if (hasLocalMedia) {
      bgAudio.play().then(() => {
        startSyncLoop();
      }).catch(() => {
        startFallbackTimer();
      });
    } else {
      startFallbackTimer();
    }
  } else {
    updatePlayButtonIcon(false);
    cancelAnimationFrame(rafId);
    audioHint.textContent = 'Lagu dijeda — klik Play untuk melanjutkan';
    if (hasLocalMedia) {
      bgAudio.pause();
    } else {
      clearInterval(simInterval);
    }
  }
}

playPauseBtn.addEventListener('click', togglePlay);

prevLyricBtn.addEventListener('click', () => {
  if (hasLocalMedia && bgAudio.duration) {
    bgAudio.currentTime = Math.max(0, bgAudio.currentTime - 3);
  } else {
    simTime = Math.max(0, simTime - 3);
    updatePlayerProgressUI(simTime, simDuration);
  }
});

nextLyricBtn.addEventListener('click', () => {
  if (hasLocalMedia && bgAudio.duration) {
    bgAudio.currentTime = Math.min(bgAudio.duration, bgAudio.currentTime + 3);
  } else {
    simTime = (simTime + 3) % simDuration;
    updatePlayerProgressUI(simTime, simDuration);
  }
});

muteBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  bgAudio.muted = isMuted;
  muteBtn.innerHTML = isMuted
    ? '<i data-lucide="volume-x" class="w-4 h-4 text-emerald-400"></i>'
    : '<i data-lucide="volume-2" class="w-4 h-4"></i>';
  lucide.createIcons();
});

progressTrack.addEventListener('click', (e) => {
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  if (hasLocalMedia && bgAudio.duration) {
    bgAudio.currentTime = ratio * bgAudio.duration;
  } else {
    simTime = Math.floor(ratio * simDuration);
    updatePlayerProgressUI(simTime, simDuration);
  }
});

audioFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  bgAudio.src = URL.createObjectURL(file);
  hasLocalMedia = true;
  isCustomAudio = true;
  clearInterval(simInterval);

  trackTitle.textContent = file.name.replace(/\.[^/.]+$/, '');
  trackArtist.textContent = 'Audio Pilihan • Aditya & Ghea';

  if (!isPlaying) togglePlay();
  else bgAudio.play().catch(() => {});
});

bgAudio.addEventListener('loadedmetadata', () => {
  if (bgAudio.duration && Number.isFinite(bgAudio.duration)) {
    if (isCustomAudio) {
      distributeLyricTimes(bgAudio.duration);
    }
    durationTimeEl.textContent = `-${formatTime(bgAudio.duration)}`;
  }
});

bgAudio.addEventListener('timeupdate', () => {
  if (hasLocalMedia && bgAudio.duration) {
    updatePlayerProgressUI(bgAudio.currentTime, bgAudio.duration);
  }
});

bgAudio.addEventListener('ended', () => {
  // Loop kembali lagu dengan halus
  bgAudio.currentTime = 0;
  bgAudio.play().catch(() => {});
});

// =========================================================================
// MODAL DETAIL FOTO
// =========================================================================
function openModal(photo) {
  modalImage.src = photo.imageUrl;
  modalImage.alt = photo.displayDate;
  modalImage.onerror = () => {
    modalImage.src = FALLBACK_IMAGE;
  };

  modalDate.textContent = photo.displayDate;

  photoModal.classList.remove('hidden');
  photoModal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeModal() {
  photoModal.classList.add('hidden');
  photoModal.classList.remove('flex');
  document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', closeModal);
photoModal.addEventListener('click', (e) => {
  if (e.target === photoModal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// =========================================================================
// INIT
// =========================================================================
updateRelationshipTimer();
setInterval(updateRelationshipTimer, 1000);
buildBgPhotoWall();
buildFloatingMemories();
lucide.createIcons();
