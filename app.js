/* =====================================================================
   app.js — Bộ máy tương tác chính "Minh's Bright Cat & English Desk"
   Hoàn toàn offline, không phụ thuộc server/framework, mượt trên PC/iPad/iPhone/Android
   ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'minh_bright_cat_v1';
  const FOOTER_MSG = 'Chúc bé Ngọc Minh học giỏi, ngoan ngoãn - Ms Ngân 0902652225';

  /* ---------- Utilities ---------- */
  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return (tmp.textContent || tmp.innerText || '').trim();
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getTimePeriod() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'morning';
    if (h >= 12 && h < 18) return 'afternoon';
    return 'night';
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'Chào buổi sáng Ngọc Minh ơi';
    if (h >= 12 && h < 18) return 'Chào buổi chiều Ngọc Minh ơi';
    return 'Buổi tối dịu dàng nhé Ngọc Minh ơi';
  }

  /* ---------- All Phrases Index ---------- */
  function buildAllItems() {
    const list = [];
    const packs = window.MINH_PACKS || {};
    (window.MINH_TOPICS || []).forEach((t) => {
      const pack = packs[t.id];
      if (!pack || !pack.items) return;
      pack.items.forEach((it) => {
        list.push(Object.assign({}, it, { topicId: t.id, topicTitle: t.titleVi, stage: t.stage }));
      });
    });
    return list;
  }
  const ALL_ITEMS = buildAllItems();

  function getCombinedItems() {
    const custom = (state.customPhrases || []).map((c) => Object.assign({}, c, { isCustom: true }));
    return ALL_ITEMS.concat(custom);
  }

  function findItemById(id) {
    return getCombinedItems().find((it) => it.id === id) || null;
  }

  /* ---------- Default State & Persistence ---------- */
  function defaultState() {
    return {
      xp: 0,
      coins: 30,
      fishTreats: 2,
      streak: 0,
      streakFreeze: 1,
      lastStreakAwardDate: '',
      studyDates: [],
      dailyQuest: {
        date: todayStr(),
        mood: '',
        chillMode: false,
        blindBoxOpened: false,
        blindBoxIds: [],
        gameDone: false,
        diaryDone: false,
        rewardClaimed: false,
        affirmationIndex: new Date().getDate() % (window.MINH_SHOP.affirmations.length || 1)
      },
      learnedIds: [],
      reviewQueue: {},
      cat: { name: 'Bé Mèo Mochi', breed: 'cream', accessory: 'bell' },
      girl: { hair: 'ponytail', outfit: 'cardigan', accessory: 'cat_ears' },
      ownedItems: ['cat_lamp', 'bullet_journal', 'lofi_player'],
      placedItems: ['cat_lamp', 'bullet_journal', 'lofi_player'],
      lampOn: true,
      diaryEntries: [],
      customPhrases: [],
      settings: {
        theme: 'light',
        leaves: true,
        fxSound: true,
        accent: 'en-US',
        rate: 1.0,
        fontScale: 1,
        fontPair: 'default',
        seenWelcome: false
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return Object.assign(base, parsed, {
        dailyQuest: Object.assign(base.dailyQuest, parsed.dailyQuest || {}),
        cat: Object.assign(base.cat, parsed.cat || {}),
        girl: Object.assign(base.girl, parsed.girl || {}),
        settings: Object.assign(base.settings, parsed.settings || {})
      });
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore quota errors */ }
    updateChrome();
  }

  function ensureTodayQuest() {
    const today = todayStr();
    if (state.dailyQuest.date !== today) {
      // Check streak freeze if missed exactly 1 day
      const yesterday = todayStr(-1);
      const twoDaysAgo = todayStr(-2);
      if (state.studyDates.length > 0 && !state.studyDates.includes(yesterday)) {
        if (state.studyDates.includes(twoDaysAgo) && state.streakFreeze > 0) {
          state.streakFreeze -= 1;
          state.studyDates.push(yesterday);
          toast('🔋 Vé Sạc Pin đã tự động bảo vệ chuỗi ngày học của Minh!');
        } else {
          state.streak = 0;
        }
      }
      state.dailyQuest = {
        date: today,
        mood: '',
        chillMode: false,
        blindBoxOpened: false,
        blindBoxIds: [],
        gameDone: false,
        diaryDone: false,
        rewardClaimed: false,
        affirmationIndex: (state.dailyQuest.affirmationIndex + 1) % window.MINH_SHOP.affirmations.length
      };
      saveState();
    }
    if (!state.dailyQuest.blindBoxIds || state.dailyQuest.blindBoxIds.length === 0) {
      pickBlindBoxIds(state.dailyQuest.chillMode ? 2 : 3);
    }
  }

  function pickBlindBoxIds(count) {
    const pool = ALL_ITEMS.filter((it) => it.stage <= 2 && !state.learnedIds.includes(it.id));
    const fallback = pool.length >= count ? pool : ALL_ITEMS.filter((it) => it.stage <= 2);
    state.dailyQuest.blindBoxIds = shuffle(fallback).slice(0, count).map((x) => x.id);
    saveState();
  }

  function markStudyToday() {
    const today = todayStr();
    if (!state.studyDates.includes(today)) {
      state.studyDates.push(today);
      const yesterday = todayStr(-1);
      if (state.studyDates.includes(yesterday)) {
        state.streak += 1;
      } else {
        state.streak = Math.max(1, state.streak || 1);
      }
      // Every 5 study days -> +1 Streak Freeze
      if (state.studyDates.length % 5 === 0) {
        state.streakFreeze += 1;
        toast('🎁 Học đủ 5 ngày rồi! Minh được tặng +1 Vé Sạc Pin bảo vệ chuỗi!');
      }
    }
    saveState();
  }

  function getCurrentRank() {
    const ranks = window.MINH_SHOP.ranks;
    let cur = ranks[0];
    for (const r of ranks) {
      if (state.xp >= r.minXp) cur = r;
    }
    return cur;
  }

  function getDueReviewItems() {
    const today = todayStr();
    const ids = Object.keys(state.reviewQueue || {}).filter((id) => state.reviewQueue[id].nextReviewDate <= today);
    return ids.map(findItemById).filter(Boolean);
  }

  function addWrongReview(itemId) {
    if (!itemId) return;
    state.reviewQueue[itemId] = {
      wrongCount: ((state.reviewQueue[itemId] && state.reviewQueue[itemId].wrongCount) || 0) + 1,
      intervalDays: 1,
      nextReviewDate: todayStr(0)
    };
    saveState();
  }

  function advanceReview(itemId) {
    const rec = state.reviewQueue[itemId];
    if (!rec) return;
    if (rec.intervalDays < 3) {
      rec.intervalDays = 3;
      rec.nextReviewDate = todayStr(3);
    } else if (rec.intervalDays < 7) {
      rec.intervalDays = 7;
      rec.nextReviewDate = todayStr(7);
    } else {
      delete state.reviewQueue[itemId];
      if (!state.learnedIds.includes(itemId)) state.learnedIds.push(itemId);
    }
    saveState();
  }

  function checkDailyQuestComplete() {
    const dq = state.dailyQuest;
    if (dq.blindBoxOpened && dq.gameDone && dq.diaryDone && !dq.rewardClaimed) {
      dq.rewardClaimed = true;
      state.coins += 30;
      state.fishTreats += 1;
      state.xp += 45;
      markStudyToday();
      saveState();
      catMood = 'cheer';
      fireworksBurst(4);
      audio.applause();
      showAffirmationModal(true);
    }
  }

  /* ---------- Web Audio API (100% Offline, iOS unlock safe) ---------- */
  const audio = (function () {
    let ctx = null;
    let ambientMode = 'off';
    let ambientNodes = [];
    let musicTimer = null;

    function ensureCtx() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    // Unlock audio on first user gesture (for iOS/iPadOS Safari)
    document.addEventListener('pointerdown', () => { ensureCtx(); }, { once: true, passive: true });
    document.addEventListener('keydown', () => { ensureCtx(); }, { once: true, passive: true });

    function tone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0, freqEnd = null) {
      if (!state.settings.fxSound) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd != null) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g).connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    function meow() {
      if (!state.settings.fxSound) return;
      tone(520, 0.14, 'triangle', 0.09, 0, 760);
      tone(760, 0.22, 'sine', 0.08, 0.11, 470);
    }

    function correct() {
      tone(523.25, 0.13, 'triangle', 0.09, 0);
      tone(659.25, 0.15, 'triangle', 0.09, 0.08);
      tone(783.99, 0.22, 'sine', 0.1, 0.16);
    }

    function wrong() {
      tone(320, 0.14, 'sine', 0.07, 0, 260);
    }

    function click() {
      tone(620, 0.05, 'sine', 0.04, 0, 480);
    }

    function applause() {
      if (!state.settings.fxSound) return;
      const c = ensureCtx();
      if (!c) return;
      // Joyful chime + soft filtered noise claps
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => tone(f, 0.26, 'triangle', 0.07, idx * 0.08));
      const bufferSize = c.sampleRate * 0.09;
      for (let i = 0; i < 6; i++) {
        const buf = c.createBuffer(1, bufferSize, c.sampleRate);
        const data = buf.getChannelData(0);
        for (let j = 0; j < bufferSize; j++) data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.35));
        const src = c.createBufferSource();
        src.buffer = buf;
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1400 + Math.random() * 700;
        const g = c.createGain();
        g.gain.value = 0.06;
        src.connect(filter).connect(g).connect(c.destination);
        src.start(c.currentTime + i * 0.11);
      }
    }

    function stopAmbient() {
      ambientNodes.forEach((n) => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (e) {} });
      ambientNodes = [];
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      ambientMode = 'off';
    }

    function setAmbient(mode) {
      stopAmbient();
      if (mode === 'off') return 'off';
      const c = ensureCtx();
      if (!c) return 'off';
      ambientMode = mode;

      if (mode === 'rain') {
        const len = c.sampleRate * 2;
        const buf = c.createBuffer(1, len, c.sampleRate);
        const d = buf.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          d[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = d[i];
          d[i] *= 0.8;
        }
        const src = c.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = c.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 950;
        const g = c.createGain();
        g.gain.value = 0.08;
        src.connect(filter).connect(g).connect(c.destination);
        src.start();
        ambientNodes.push(src, filter, g);
      } else if (mode === 'musicbox') {
        const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 783.99, 1046.5, 783.99];
        let step = 0;
        const playNote = () => {
          if (ambientMode !== 'musicbox') return;
          const now = c.currentTime;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          osc.frequency.value = melody[step % melody.length];
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.045, now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
          osc.connect(g).connect(c.destination);
          osc.start(now);
          osc.stop(now + 0.9);
          step++;
        };
        playNote();
        musicTimer = setInterval(playNote, 680);
      }
      return ambientMode;
    }

    return {
      meow, correct, wrong, click, applause,
      setAmbient,
      getAmbient: () => ambientMode
    };
  })();

  /* ---------- Web Speech API (US/UK + 0.75x/1.0x) ---------- */
  let cachedVoices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speakText(text, rateOverride) {
    const clean = stripHtml(text);
    if (!('speechSynthesis' in window)) {
      toast('Thiết bị này chưa hỗ trợ giọng đọc tự động, Minh đọc to cùng Mochi nhé!');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const wantLang = state.settings.accent || 'en-US';
      utter.lang = wantLang;
      utter.rate = rateOverride || state.settings.rate || 1.0;
      const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
      const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === wantLang.toLowerCase());
      const prefix = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (exact || prefix) utter.voice = exact || prefix;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      toast('Chưa phát được âm thanh lúc này — Minh thử chạm lại nhé!');
    }
  }

  /* ---------- Canvas Pastel Fireworks (CPU 0% when idle) ---------- */
  const fwCanvas = document.getElementById('fwCanvas');
  const fwCtx = fwCanvas.getContext('2d');
  let particles = [];
  let fwRaf = null;
  const FW_COLORS = ['#F25C78', '#F5B72F', '#1FB58D', '#7C3AED', '#4D94DB', '#FF8FA3', '#FFD166'];

  function resizeFw() {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeFw);
  resizeFw();

  function fireworksBurst(burstCount = 2) {
    if (!state.settings.fxSound) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    resizeFw();
    for (let b = 0; b < burstCount; b++) {
      const cx = (0.2 + Math.random() * 0.6) * fwCanvas.width;
      const cy = (0.18 + Math.random() * 0.35) * fwCanvas.height;
      const count = 32;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 2.2 + Math.random() * 4.2;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
          size: 3 + Math.random() * 4.5,
          life: 1,
          decay: 0.014 + Math.random() * 0.012
        });
      }
    }
    if (!fwRaf) fwLoop();
  }

  function fwLoop() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.09;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      fwCtx.globalAlpha = p.life;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    if (particles.length > 0) {
      fwRaf = requestAnimationFrame(fwLoop);
    } else {
      fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
      fwRaf = null;
    }
  }

  /* ---------- Gentle Falling Leaves on Left & Right Edges ---------- */
  function initLeaves() {
    const layer = document.getElementById('leavesLayer');
    const svgs = window.MINH_SVG.LEAF_SVGS;
    // Left edge (0-6%) and right edge (92-97%) so text stays crystal clear
    const configs = [
      { left: '1.2%', dur: '15s', delay: '0s', size: 22 },
      { left: '94.5%', dur: '17s', delay: '-4s', size: 24 },
      { left: '3.5%', dur: '19s', delay: '-9s', size: 19 },
      { left: '92.8%', dur: '16s', delay: '-12s', size: 21 },
      { left: '0.8%', dur: '21s', delay: '-6s', size: 23 },
      { left: '96.2%', dur: '18s', delay: '-2s', size: 20 },
      { left: '4.6%', dur: '20s', delay: '-14s', size: 18 },
      { left: '91.5%', dur: '22s', delay: '-7s', size: 22 },
      { left: '2.2%', dur: '16.5s', delay: '-11s', size: 20 },
      { left: '95.2%', dur: '19.5s', delay: '-15s', size: 24 }
    ];
    layer.innerHTML = configs.map((c, i) => `
      <div class="leaf-item" style="left:${c.left};width:${c.size}px;height:${c.size}px;animation-duration:${c.dur};animation-delay:${c.delay};">
        ${svgs[i % svgs.length]}
      </div>`).join('');
  }

  /* ---------- Toast & Modal ---------- */
  function toast(msg) {
    const wrap = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s';
      setTimeout(() => el.remove(), 300);
    }, 3200);
  }

  function showModal(innerHtml) {
    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-overlay" id="activeModal"><div class="modal-box">${innerHtml}</div></div>`;
    const overlay = document.getElementById('activeModal');
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  function closeModal() {
    document.getElementById('modalRoot').innerHTML = '';
  }

  function showWelcomeModal() {
    showModal(`
      <div class="text-center">
        ${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'cheer', 108)}
        <h2 style="margin-top:6px;">Chào mừng Bùi Ngọc Minh!</h2>
        <p class="muted small">Bàn học tiếng Anh Bright Pastel cùng <strong>${escapeHtml(state.cat.name)}</strong> — chỉ <strong>5 phút vui vẻ mỗi ngày</strong>!</p>
      </div>
      <div class="stack mt-1" style="gap:10px;">
        <div class="quest-step done"><span class="step-num">1</span><div><strong>Mở Hộp Mù hôm nay:</strong> 3 cụm từ vừa sức kèm loa US/UK và tô màu từ khóa.</div></div>
        <div class="quest-step"><span class="step-num">2</span><div><strong>Chơi 1 mini-game 60 giây:</strong> Vừa chơi vui vừa thuộc ngay cụm dễ bẫy.</div></div>
        <div class="quest-step"><span class="step-num">3</span><div><strong>Lưu 1 câu nhật ký:</strong> Nhận Xu, Bánh Cá &amp; trang trí bàn học mơ ước!</div></div>
      </div>
      <div class="row mt-2" style="justify-content:center;">
        <button class="btn btn-primary" id="welcomeStartBtn">Bắt đầu học ngay ✨</button>
        <button class="btn btn-soft" id="welcomeGuideBtn">Xem Hướng dẫn chi tiết</button>
      </div>
    `);
    document.getElementById('welcomeStartBtn').onclick = () => {
      state.settings.seenWelcome = true;
      saveState();
      audio.meow();
      closeModal();
    };
    document.getElementById('welcomeGuideBtn').onclick = () => {
      state.settings.seenWelcome = true;
      saveState();
      closeModal();
      navigate('guide');
    };
  }

  function showAffirmationModal(isCelebration = false) {
    const list = window.MINH_SHOP.affirmations;
    const msg = list[state.dailyQuest.affirmationIndex % list.length];
    showModal(`
      <div class="text-center">
        ${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'cheer', 110)}
        <h2>${isCelebration ? 'Hoàn thành 3/3 Nhiệm vụ ngày! 🎉' : 'Thiệp Lời Chúc Hôm Nay 💌'}</h2>
        ${isCelebration ? `<p><span class="kw-key">+30 Xu</span> &nbsp; <span class="kw-collo">+1 Bánh Cá</span> &nbsp; <span class="kw-idiom">+45 XP</span></p>` : ''}
        <div class="card card-butter mt-1" style="font-size:1.05rem;font-weight:700;">“${escapeHtml(msg)}”</div>
        <p class="tiny muted mt-1">${FOOTER_MSG}</p>
        <button class="btn btn-primary mt-2" id="affCloseBtn">Ôm ${escapeHtml(state.cat.name)} &amp; Tiếp tục</button>
      </div>
    `);
    document.getElementById('affCloseBtn').onclick = closeModal;
  }

  /* ---------- UI State ---------- */
  let currentView = 'home';
  let catMood = 'wave';
  let topicFilterStage = 'all';
  let topicSearch = '';
  let activeTopicId = null; // null | 'part1' | 1..46
  let activeCardIndex = 0;
  let cardFlipped = false;
  let blindBoxIdx = 0;
  let blindBoxFlipped = false;
  let part1Tab = 'collo';
  let activeGame = 'match'; // 'match' | 'idiom' | 'trap' | 'review'
  let matchState = null;
  let quizRound = null;
  let pomoState = { mode: '15/3', isBreak: false, secondsLeft: 15 * 60, running: false, timer: null };
  let shopTab = 'avatar'; // 'avatar' | 'desk' | 'custom' | 'sync'

  /* ---------- Apply Settings & Chrome ---------- */
  function applySettings() {
    document.documentElement.setAttribute('data-theme', state.settings.theme || 'light');
    document.documentElement.setAttribute('data-font-pair', state.settings.fontPair || 'default');
    document.documentElement.style.setProperty('--font-scale', String(state.settings.fontScale || 1));
    document.body.classList.toggle('leaves-off', !state.settings.leaves);
  }

  function updateChrome() {
    applySettings();
    const rank = getCurrentRank();
    document.getElementById('pillStreak').textContent = `🔥 ${state.streak} ngày`;
    document.getElementById('pillCoins').textContent = `🪙 ${state.coins}`;
    document.getElementById('pillFish').textContent = `🐟 ${state.fishTreats}`;

    document.getElementById('btnLeaves').classList.toggle('is-on', !!state.settings.leaves);
    document.getElementById('btnSound').classList.toggle('is-on', !!state.settings.fxSound);
    document.getElementById('btnAccent').textContent = state.settings.accent === 'en-GB' ? 'UK' : 'US';
    document.getElementById('btnTheme').textContent = state.settings.theme === 'dark' ? '☀️' : '🌙';
    document.getElementById('brandCatMini').innerHTML = window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'wave', 40);

    const nextRank = window.MINH_SHOP.ranks.find((r) => r.minXp > state.xp);
    const pct = nextRank ? Math.min(100, Math.round(((state.xp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100)) : 100;
    document.getElementById('sidebarStats').innerHTML = `
      <div class="row-between"><strong>${rank.icon} ${rank.name}</strong><span class="num">${state.xp} XP</span></div>
      <div class="progress-track mt-1"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="tiny muted mt-1">Đã nhớ: <strong class="num">${state.learnedIds.length}</strong> / ${ALL_ITEMS.length} cụm • Vé sạc pin: <strong class="num">${state.streakFreeze}</strong> 🔋</div>
    `;

    document.querySelectorAll('.nav-btn, .bnav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === currentView);
    });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');
  }

  function navigate(view) {
    currentView = view;
    closeMobileSidebar();
    if (view === 'games' && activeGame === 'match' && !matchState) initMatchGame();
    if (view === 'games' && activeGame !== 'match' && !quizRound) initQuizGame(activeGame);
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- VIEW 1: HOME (Study Desk + Mood + Daily Quest) ---------- */
  function renderHome() {
    const dq = state.dailyQuest;
    const due = getDueReviewItems();
    const doneCount = (dq.blindBoxOpened ? 1 : 0) + (dq.gameDone ? 1 : 0) + (dq.diaryDone ? 1 : 0);
    const period = getTimePeriod();
    const periodLabel = period === 'morning' ? 'Bầu trời sáng trong' : period === 'afternoon' ? 'Nắng chiều dịu ấm' : 'Đêm sao lấp lánh';

    return `
      <div class="stack">
        <section class="card card-butter">
          <div class="row-between">
            <div>
              <h1>${getGreeting()}!</h1>
              <p class="muted" style="margin-bottom:0;">
                <strong>${escapeHtml(state.cat.name)}</strong> đợi Minh nạp <span class="kw-key">5 phút vui vẻ</span> nè! (${periodLabel})
              </p>
            </div>
            <button class="btn btn-soft btn-sm" id="openAffirmBtn">💌 Thiệp lời chúc</button>
          </div>

          <div class="grid-3 mt-2">
            ${window.MINH_SHOP.moods.map((m) => `
              <button class="mood-btn ${dq.mood === m.id ? 'selected' : ''}" data-mood="${m.id}">
                <div style="font-size:1.15rem;font-weight:800;">${m.icon} ${m.label}</div>
                <div class="tiny muted">${m.desc}</div>
              </button>`).join('')}
          </div>
          ${dq.chillMode ? `<div class="card card-mint mt-1" style="padding:12px 16px;"><strong>😌 Chế độ Chill 3 phút đang bật:</strong> Hôm nay chỉ mở 2 cụm thật dễ + vuốt ve ${escapeHtml(state.cat.name)} thôi. Mệt thì nghỉ ngoan nha Minh!</div>` : ''}
        </section>

        <section class="desk-wrap" id="deskWrap">
          ${window.MINH_SVG.renderStudyDesk(state, period, catMood)}
          <div class="row-between" style="padding:12px 16px;background:var(--surface);border-top:1.5px solid var(--border);">
            <span class="small muted">💡 Mẹo: Chạm <strong>${escapeHtml(state.cat.name)}</strong> để xoa đầu, chạm <strong>đèn bàn</strong>, <strong>sổ tay</strong> hoặc <strong>máy nhạc</strong>!</span>
            <div class="row" style="gap:6px;">
              <button class="btn btn-soft btn-sm" id="petCatBtn">🐾 Xoa đầu Mèo</button>
              <button class="btn btn-soft btn-sm" id="deskAudioBtn">${audio.getAmbient() === 'off' ? '🎵 Bật mưa/nhạc' : '⏹ Tắt nhạc nền'}</button>
            </div>
          </div>
        </section>

        <div class="grid-2">
          <section class="card">
            <div class="row-between">
              <h2>Nhiệm vụ 5 phút hôm nay</h2>
              <span class="badge ${doneCount === 3 ? 'badge-stage1' : 'badge-stage2'} num">${doneCount}/3 xong</span>
            </div>
            <div class="progress-track mb-1"><div class="progress-fill" style="width:${Math.round((doneCount / 3) * 100)}%"></div></div>
            <div class="stack" style="gap:10px;margin-top:12px;">
              <div class="quest-step ${dq.blindBoxOpened ? 'done' : ''}">
                <span class="step-num">${dq.blindBoxOpened ? '✓' : '1'}</span>
                <div style="flex:1;"><strong>Mở Hộp Mù hôm nay</strong><div class="tiny muted">${dq.chillMode ? '2 cụm thật dễ (Chế độ Chill)' : '3 cụm từ vừa sức + loa nghe'}</div></div>
                <button class="btn btn-primary btn-sm" data-goto="blindbox">${dq.blindBoxOpened ? 'Xem lại' : 'Mở ngay'}</button>
              </div>
              <div class="quest-step ${dq.gameDone ? 'done' : ''}">
                <span class="step-num">${dq.gameDone ? '✓' : '2'}</span>
                <div style="flex:1;"><strong>Chơi 1 mini-game 60 giây</strong><div class="tiny muted">Ghép đôi, Giải mã hoặc Săn bẫy</div></div>
                <button class="btn btn-blue btn-sm" data-goto="games">${dq.gameDone ? 'Chơi tiếp' : 'Chơi vui'}</button>
              </div>
              <div class="quest-step ${dq.diaryDone ? 'done' : ''}">
                <span class="step-num">${dq.diaryDone ? '✓' : '3'}</span>
                <div style="flex:1;"><strong>Lưu 1 câu nhật ký mini</strong><div class="tiny muted">Chạm ghép sẵn cực dễ, không ngại viết</div></div>
                <button class="btn btn-mint btn-sm" data-goto="study">${dq.diaryDone ? 'Xem sổ' : 'Viết 1 câu'}</button>
              </div>
            </div>
          </section>

          <section class="stack">
            <div class="card card-purple">
              <h3>✨ Ôn lại 2 phút (ngắt quãng 1–3–7 ngày)</h3>
              <p class="small muted">Các cụm Minh từng chọn nhầm được gom riêng để ôn nhẹ là nhớ mãi!</p>
              <div class="row-between mt-1">
                <span class="badge badge-idiom num">${due.length} cụm cần ôn</span>
                <button class="btn btn-soft btn-sm" id="goReviewBtn">${due.length ? 'Ôn ngay 2 phút' : 'Vào phòng game'}</button>
              </div>
            </div>
            <div class="card card-blue">
              <h3>📚 Khám phá trọn bộ 46 chủ đề</h3>
              <p class="small muted">Bám sát mục lục <em>4500 English Collocations and Idioms</em> (ID 128000), hiện có <strong class="num">${ALL_ITEMS.length}</strong> cụm từ tự biên soạn có tô màu từ khóa.</p>
              <div class="row mt-1">
                <button class="btn btn-blue btn-sm" id="goPart1Btn">Phần I: MAKE/DO/TAKE/HAVE</button>
                <button class="btn btn-soft btn-sm" data-goto="topics">Mở 46 Chủ đề</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function bindHomeEvents() {
    document.querySelectorAll('[data-mood]').forEach((btn) => {
      btn.onclick = () => {
        const moodId = btn.dataset.mood;
        const moodObj = window.MINH_SHOP.moods.find((m) => m.id === moodId);
        state.dailyQuest.mood = moodId;
        state.dailyQuest.chillMode = !!(moodObj && moodObj.chill);
        if (state.dailyQuest.chillMode && !state.dailyQuest.blindBoxOpened) {
          pickBlindBoxIds(2);
          toast('😌 Đã bật Chế độ Chill 3 phút cùng Mèo Mochi!');
        } else if (!state.dailyQuest.blindBoxOpened && state.dailyQuest.blindBoxIds.length < 3) {
          pickBlindBoxIds(3);
        }
        catMood = state.dailyQuest.chillMode ? 'sleep' : 'cheer';
        audio.click();
        saveState();
        renderMain();
      };
    });

    document.getElementById('openAffirmBtn').onclick = () => showAffirmationModal(false);
    document.getElementById('goPart1Btn').onclick = () => { activeTopicId = 'part1'; navigate('topics'); };
    document.getElementById('goReviewBtn').onclick = () => { activeGame = getDueReviewItems().length ? 'review' : 'match'; quizRound = null; matchState = null; navigate('games'); };
    document.querySelectorAll('[data-goto]').forEach((b) => { b.onclick = () => navigate(b.dataset.goto); });

    const petAction = () => {
      audio.meow();
      catMood = 'pet';
      const praises = [
        `${state.cat.name}: Meo~ Minh giỏi lắm!`,
        `${state.cat.name}: Mình ở ngay cạnh Minh nè!`,
        `${state.cat.name}: Thở sâu một cái rồi học vui nha!`,
        `${state.cat.name}: Gừ gừ~ Được Minh xoa đầu thích quá!`
      ];
      toast(praises[Math.floor(Math.random() * praises.length)]);
      fireworksBurst(1);
      renderMain();
    };
    document.getElementById('petCatBtn').onclick = petAction;
    document.getElementById('deskAudioBtn').onclick = () => {
      const next = audio.getAmbient() === 'off' ? 'rain' : (audio.getAmbient() === 'rain' ? 'musicbox' : 'off');
      audio.setAmbient(next);
      toast(next === 'rain' ? '🌧️ Đã bật tiếng mưa rơi thư giãn!' : next === 'musicbox' ? '🎶 Đã bật nhạc hộp êm dịu!' : '⏹ Đã tắt âm thanh nền.');
      renderMain();
    };

    // Interactive SVG clicks
    document.getElementById('deskWrap').querySelectorAll('[data-desk-action]').forEach((el) => {
      el.addEventListener('click', () => {
        const act = el.dataset.deskAction;
        if (act === 'pet-cat') petAction();
        else if (act === 'toggle-lamp') {
          state.lampOn = !state.lampOn;
          audio.click();
          saveState();
          toast(state.lampOn ? '💡 Đã bật ánh đèn tai mèo ấm áp!' : '🌙 Đã tắt đèn bàn!');
          renderMain();
        } else if (act === 'open-journal') {
          navigate('study');
        } else if (act === 'toggle-audio') {
          const next = audio.getAmbient() === 'off' ? 'musicbox' : 'off';
          audio.setAmbient(next);
          toast(next === 'musicbox' ? '🎶 Đang phát nhạc hộp lo-fi!' : '⏹ Đã tắt máy nhạc.');
          renderMain();
        } else if (act === 'open-avatar') {
          shopTab = 'avatar';
          navigate('mycorner');
        }
      });
    });
  }

  /* ---------- Shared Flashcard Component ---------- */
  function renderFlashcard(item, idx, total, isFlipped, prefixId) {
    if (!item) return '';
    const isLearned = state.learnedIds.includes(item.id);
    const typeLabel = item.type === 'idiom' ? '💜 Idiom (Thành ngữ)' : item.type === 'binomial' ? '✨ Binomial (Cụm song đôi)' : '💙 Collocation';
    return `
      <div class="flashcard-scene" id="${prefixId}_scene">
        <div class="flashcard-inner ${isFlipped ? 'is-flipped' : ''}" id="${prefixId}_inner">
          <div class="flashcard-face flashcard-front type-${item.type || 'collo'}">
            <div class="row-between">
              <span class="badge ${item.type === 'collo' ? 'badge-collo' : 'badge-idiom'}">${typeLabel}</span>
              <span class="tiny muted num">Thẻ ${idx + 1}/${total}</span>
            </div>
            <div class="text-center">
              <div class="phrase-big">${escapeHtml(item.phrase)}</div>
              ${item.ipa ? `<div class="muted small num">${escapeHtml(item.ipa)}</div>` : ''}
              <div class="row mt-1" style="justify-content:center;">
                <button class="btn btn-soft btn-sm speak-btn" data-speak="${escapeHtml(item.phrase)}" data-rate="0.75">🐢 Nghe chậm 0.75x</button>
                <button class="btn btn-blue btn-sm speak-btn" data-speak="${escapeHtml(item.phrase)}" data-rate="1.0">🔊 Nghe chuẩn 1.0x</button>
              </div>
            </div>
            <div class="tiny muted text-center">👆 Chạm vào thẻ (hoặc nhấn phím Space) để lật xem nghĩa &amp; mẹo nhớ!</div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div>
              <div class="row-between mb-1">
                <strong style="color:var(--blue);font-size:1.08rem;">${escapeHtml(item.phrase)}</strong>
                <button class="btn btn-soft btn-sm speak-btn" data-speak="${escapeHtml(stripHtml(item.example || item.phrase))}" data-rate="1.0">🔊 Đọc câu ví dụ</button>
              </div>
              <p><strong>Nghĩa:</strong> ${item.meaning || ''}</p>
              ${item.literal ? `<p class="small"><strong>Nghĩa đen vui:</strong> ${escapeHtml(item.literal)}</p>` : ''}
              ${item.trap ? `<p class="small"><strong>⚠️ Dễ bẫy:</strong> ${item.trap}</p>` : ''}
              ${item.tip ? `<p class="small"><strong>💡 Mẹo nhớ:</strong> ${item.tip}</p>` : ''}
              ${item.example ? `<div class="card card-blue" style="padding:10px 12px;margin-top:8px;"><div>${item.example}</div>${item.exampleVi ? `<div class="tiny muted">${escapeHtml(item.exampleVi)}</div>` : ''}</div>` : ''}
            </div>
            <div class="row-between mt-1">
              <button class="btn ${isLearned ? 'btn-mint' : 'btn-primary'} btn-sm mark-learned-btn" data-id="${escapeHtml(item.id)}">${isLearned ? '✓ Đã thuộc cụm này' : '⭐ Đã nhớ cụm này!'}</button>
              <span class="tiny muted">Chạm lại để quay mặt trước</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindFlashcardCommon(prefixId, onToggleFlip, onAfterLearn) {
    const scene = document.getElementById(`${prefixId}_scene`);
    if (scene) {
      scene.addEventListener('click', (e) => {
        if (e.target.closest('.speak-btn') || e.target.closest('.mark-learned-btn')) return;
        audio.click();
        onToggleFlip();
      });
    }
    document.querySelectorAll('.speak-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        speakText(btn.dataset.speak, parseFloat(btn.dataset.rate || '1'));
      });
    });
    document.querySelectorAll('.mark-learned-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        if (!state.learnedIds.includes(id)) {
          state.learnedIds.push(id);
          state.xp += 10;
          state.coins += 5;
          markStudyToday();
          audio.correct();
          fireworksBurst(1);
          toast('✨ Tuyệt vời! Minh nhận +10 XP & +5 Xu!');
        } else {
          toast('Cụm này đã nằm trong bộ nhớ của Minh rồi!');
        }
        saveState();
        if (onAfterLearn) onAfterLearn();
      });
    });
  }

  /* ---------- VIEW 2: BLIND BOX ---------- */
  function renderBlindBox() {
    const dq = state.dailyQuest;
    const items = dq.blindBoxIds.map(findItemById).filter(Boolean);
    if (!dq.blindBoxOpened) {
      return `
        <div class="stack">
          <section class="blind-box-stage">
            <div style="margin-bottom:10px;">${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'wave', 110)}</div>
            <h1>🎁 Hộp Mù Hôm Nay Của Minh</h1>
            <p class="muted" style="max-width:520px;margin:0 auto 20px;">
              Bên trong có <strong class="num">${items.length}</strong> cụm từ vừa sức ${dq.chillMode ? '(gói Chill 3 phút)' : '(ưu tiên Chặng 1 &amp; 2)'} đã tô màu từ khóa sẵn. Chạm hộp quà để bung ra nào!
            </p>
            <button class="gift-box-btn" id="openGiftBtn" aria-label="Mở Hộp Mù hôm nay">🎁</button>
            <div class="mt-2"><button class="btn btn-primary" id="openGiftBtn2">Bung Hộp Quà Ngay ✨</button></div>
          </section>
        </div>
      `;
    }

    const curItem = items[blindBoxIdx] || items[0];
    return `
      <div class="stack">
        <div class="row-between">
          <div>
            <h1>🎉 Hộp Mù Đã Mở!</h1>
            <p class="small muted" style="margin:0;">Đã hoàn thành Bước 1/3 nhiệm vụ hôm nay cùng ${escapeHtml(state.cat.name)}!</p>
          </div>
          <button class="btn btn-soft btn-sm" id="bbBackHome">← Về Bàn học</button>
        </div>
        ${renderFlashcard(curItem, blindBoxIdx, items.length, blindBoxFlipped, 'bb')}
        <div class="row-between">
          <button class="btn btn-soft" id="bbPrev">← Thẻ trước</button>
          <div class="row" style="gap:6px;">
            ${items.map((it, i) => `<button class="pill-tab ${i === blindBoxIdx ? 'active' : ''}" data-bb-idx="${i}">${i + 1}</button>`).join('')}
          </div>
          <button class="btn btn-primary" id="bbNext">${blindBoxIdx < items.length - 1 ? 'Thẻ tiếp →' : 'Qua Chơi vui 🎮'}</button>
        </div>
      </div>
    `;
  }

  function bindBlindBoxEvents() {
    const openBtn = document.getElementById('openGiftBtn');
    const openBtn2 = document.getElementById('openGiftBtn2');
    const openFn = () => {
      state.dailyQuest.blindBoxOpened = true;
      state.xp += 15;
      state.coins += 10;
      markStudyToday();
      audio.applause();
      fireworksBurst(2);
      toast('🎁 Bung hộp thành công! +15 XP & +10 Xu');
      saveState();
      checkDailyQuestComplete();
      blindBoxIdx = 0;
      blindBoxFlipped = false;
      renderMain();
    };
    if (openBtn) openBtn.onclick = openFn;
    if (openBtn2) openBtn2.onclick = openFn;

    const back = document.getElementById('bbBackHome');
    if (back) back.onclick = () => navigate('home');

    bindFlashcardCommon('bb', () => {
      blindBoxFlipped = !blindBoxFlipped;
      const inner = document.getElementById('bb_inner');
      if (inner) inner.classList.toggle('is-flipped', blindBoxFlipped);
    }, () => renderMain());

    const prev = document.getElementById('bbPrev');
    const next = document.getElementById('bbNext');
    const count = state.dailyQuest.blindBoxIds.length;
    if (prev) prev.onclick = () => { blindBoxIdx = (blindBoxIdx - 1 + count) % count; blindBoxFlipped = false; renderMain(); };
    if (next) next.onclick = () => {
      if (blindBoxIdx < count - 1) { blindBoxIdx++; blindBoxFlipped = false; renderMain(); }
      else navigate('games');
    };
    document.querySelectorAll('[data-bb-idx]').forEach((b) => {
      b.onclick = () => { blindBoxIdx = Number(b.dataset.bbIdx); blindBoxFlipped = false; renderMain(); };
    });
  }

  /* ---------- VIEW 3: PART I & 46 TOPICS ---------- */
  function renderPart1View() {
    const p1 = window.MINH_PART1;
    const isCollo = part1Tab === 'collo';
    return `
      <div class="stack">
        <div class="row-between">
          <button class="btn btn-soft btn-sm" id="backTopicsBtn">← Danh sách 46 Chủ đề</button>
          <div class="pill-tabs">
            <button class="pill-tab ${isCollo ? 'active' : ''}" data-p1-tab="collo">A. Collocations</button>
            <button class="pill-tab ${!isCollo ? 'active' : ''}" data-p1-tab="idiom">B. Idioms</button>
          </div>
        </div>

        ${isCollo ? `
          <section class="card card-blue">
            <h1>${p1.collocations.title}</h1>
            <p>${p1.collocations.lead}</p>
          </section>
          <section class="card">
            <h3>5 cấu trúc vàng thường gặp</h3>
            <table class="nice-table mt-1">
              <thead><tr><th>Cấu trúc</th><th>Ví dụ</th><th>Lưu ý</th></tr></thead>
              <tbody>
                ${p1.collocations.structures.map((s) => `<tr><td><strong>${s.pattern}</strong></td><td>${s.example}</td><td>${s.note}</td></tr>`).join('')}
              </tbody>
            </table>
          </section>
          <section class="grid-2">
            ${p1.collocations.fourVerbs.map((v) => `
              <div class="card card-${v.color}">
                <div class="row-between"><h3>${v.verb}</h3><span class="badge badge-stage1">${v.badge}</span></div>
                <p class="small">${v.tip}</p>
                <ul style="margin:0;padding-left:18px;">${v.examples.map((ex) => `<li class="small">${ex}</li>`).join('')}</ul>
              </div>`).join('')}
          </section>
          <section class="card">
            <h3>🎯 Mini-game chạm nhanh: MAKE / DO / TAKE / HAVE (12 câu)</h3>
            <div class="stack mt-1" id="verbGameList">
              ${p1.collocations.verbGame.map((g, i) => `
                <div class="card" style="padding:14px;background:var(--surface-soft);" data-vg-card="${i}">
                  <div style="font-weight:700;margin-bottom:8px;">Câu ${i + 1}: ${escapeHtml(g.q)}</div>
                  <div class="row" style="gap:8px;">
                    ${['make', 'do', 'take', 'have'].map((opt) => `<button class="btn btn-soft btn-sm vg-opt" data-idx="${i}" data-val="${opt}">${opt.toUpperCase()}</button>`).join('')}
                  </div>
                  <div class="small mt-1" id="vg_fb_${i}"></div>
                </div>`).join('')}
            </div>
          </section>
        ` : `
          <section class="card card-purple">
            <h1>${p1.idioms.title}</h1>
            <p>${p1.idioms.lead}</p>
            <ul style="margin:8px 0 0;padding-left:20px;">${p1.idioms.tips.map((t) => `<li class="small">${t}</li>`).join('')}</ul>
          </section>
          <section class="grid-2">
            ${p1.idioms.compare.map((c) => `
              <div class="card">
                <div class="row-between"><span class="kw-idiom">${escapeHtml(c.idiom)}</span><button class="btn btn-soft btn-sm speak-btn" data-speak="${escapeHtml(c.idiom)}" data-rate="1.0">🔊</button></div>
                <div class="small mt-1"><strong>Nghĩa đen vui:</strong> ${escapeHtml(c.literal)}</div>
                <div class="small"><strong>Nghĩa thật:</strong> <span class="kw-key">${escapeHtml(c.meaning)}</span></div>
                <div class="tiny muted mt-1">${c.example}</div>
              </div>`).join('')}
          </section>
          <section class="card">
            <h3>🎯 Trắc nghiệm khởi động Idioms (6 câu)</h3>
            <div class="stack mt-1">
              ${p1.idioms.quiz.map((qz, i) => `
                <div class="card" style="padding:14px;background:var(--surface-soft);">
                  <div style="font-weight:700;margin-bottom:8px;">Câu ${i + 1}: ${qz.q}</div>
                  <div class="stack" style="gap:6px;">
                    ${qz.options.map((o, oi) => `<button class="quiz-opt p1-id-opt" data-q="${i}" data-oi="${oi}">${escapeHtml(o)}</button>`).join('')}
                  </div>
                  <div class="small mt-1" id="p1_id_fb_${i}"></div>
                </div>`).join('')}
            </div>
          </section>
        `}
      </div>
    `;
  }

  function renderTopicDetail(topicId) {
    const topic = window.MINH_TOPICS.find((t) => t.id === topicId);
    const pack = window.MINH_PACKS[topicId];
    if (!topic || !pack) return renderTopicsList();
    const items = pack.items;
    const cur = items[activeCardIndex] || items[0];

    return `
      <div class="stack">
        <div class="row-between">
          <button class="btn btn-soft btn-sm" id="backTopicsBtn">← Danh sách 46 Chủ đề</button>
          <div class="row" style="gap:6px;">
            <span class="badge badge-stage${topic.stage}">Chặng ${topic.stage}</span>
            <span class="badge badge-collo">${topic.pages}</span>
            <button class="btn btn-soft btn-sm no-print" id="printTopicBtn">🖨️ In bài này</button>
          </div>
        </div>

        <section class="card card-butter">
          <div style="font-size:0.86rem;font-weight:800;color:var(--coral-dark);">CHỦ ĐỀ ${String(topic.id).padStart(2, '0')} • ${topic.icon}</div>
          <h1>${topic.titleVi} <span style="font-family:var(--font-body);font-size:0.65em;color:var(--ink-soft);">(${topic.titleEn})</span></h1>
        </section>

        ${renderFlashcard(cur, activeCardIndex, items.length, cardFlipped, 'td')}
        <div class="row-between no-print">
          <button class="btn btn-soft" id="tdPrev">← Thẻ trước</button>
          <span class="tiny muted">PC: phím <strong>Space</strong> lật thẻ • <strong>← / →</strong> chuyển thẻ</span>
          <button class="btn btn-primary" id="tdNext">Thẻ tiếp →</button>
        </div>

        <section class="card">
          <h3>Danh sách đầy đủ ${items.length} cụm trong Chủ đề ${String(topic.id).padStart(2, '0')}</h3>
          <div class="stack mt-1" style="gap:10px;">
            ${items.map((it, i) => `
              <div class="card ${it.type === 'collo' ? 'card-blue' : 'card-purple'}" style="padding:13px 16px;">
                <div class="row-between">
                  <div>
                    <span class="${it.type === 'collo' ? 'kw-collo' : 'kw-idiom'}">${escapeHtml(it.phrase)}</span>
                    <span class="tiny muted num" style="margin-left:6px;">${escapeHtml(it.ipa || '')}</span>
                  </div>
                  <div class="row" style="gap:6px;">
                    <button class="btn btn-soft btn-sm speak-btn" data-speak="${escapeHtml(it.phrase)}" data-rate="1.0">🔊</button>
                    <button class="btn btn-soft btn-sm jump-card-btn" data-idx="${i}">Xem thẻ</button>
                  </div>
                </div>
                <div class="small mt-1">${it.meaning} ${it.trap ? `• ⚠️ ${it.trap}` : ''}</div>
                <div class="tiny muted mt-1">${it.example} — <em>${escapeHtml(it.exampleVi)}</em></div>
              </div>`).join('')}
          </div>
        </section>

        ${pack.diary ? `
          <section class="card card-mint">
            <h3>📖 Nhật ký mini: ${escapeHtml(pack.diary.title)}</h3>
            <p style="font-size:1.02rem;">${pack.diary.en}</p>
            <p class="small muted"><em>${escapeHtml(pack.diary.vi)}</em></p>
            ${pack.diary.trapQuiz ? `
              <div class="card mt-1" style="padding:14px;">
                <strong>🕵️ Săn bẫy nhanh:</strong> ${escapeHtml(pack.diary.trapQuiz.q)}
                <div class="stack mt-1" style="gap:6px;">
                  ${pack.diary.trapQuiz.options.map((o, oi) => `<button class="quiz-opt diary-trap-opt" data-oi="${oi}">${escapeHtml(o)}</button>`).join('')}
                </div>
                <div class="small mt-1" id="diaryTrapFb"></div>
              </div>` : ''}
          </section>
        ` : ''}

        <section class="card">
          <h3>🎯 Trắc nghiệm củng cố nhanh (${items.length} câu)</h3>
          <div class="stack mt-1">
            ${items.map((it, i) => `
              <div class="card" style="padding:14px;background:var(--surface-soft);">
                <div style="font-weight:700;margin-bottom:8px;">Câu ${i + 1}: ${escapeHtml(it.quiz.q)}</div>
                <div class="stack" style="gap:6px;">
                  ${it.quiz.options.map((o, oi) => `<button class="quiz-opt td-quiz-opt" data-q="${i}" data-oi="${oi}" data-id="${it.id}">${escapeHtml(o)}</button>`).join('')}
                </div>
                <div class="small mt-1" id="td_qfb_${i}"></div>
              </div>`).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderTopicsList() {
    const q = topicSearch.trim().toLowerCase();
    const filtered = (window.MINH_TOPICS || []).filter((t) => {
      if (topicFilterStage === '1' && t.stage !== 1) return false;
      if (topicFilterStage === '2' && t.stage !== 2) return false;
      if (topicFilterStage === '3' && t.stage !== 3) return false;
      if (!q) return true;
      return t.titleVi.toLowerCase().includes(q) || t.titleEn.toLowerCase().includes(q) || String(t.id).padStart(2, '0').includes(q);
    });

    const showCustomOnly = topicFilterStage === 'custom';

    return `
      <div class="stack">
        <section class="card card-blue">
          <div class="row-between">
            <div>
              <h1>📚 Phần I &amp; Đầy Đủ 46 Chủ Đề</h1>
              <p class="small muted" style="margin:0;">Chuẩn mục lục <em>4500 English Collocations and Idioms</em> [ID 128000] • Tự biên soạn mới 100%, tổng <strong class="num">${ALL_ITEMS.length}</strong> cụm + <strong class="num">${state.customPhrases.length}</strong> cụm của Minh.</p>
            </div>
            <button class="btn btn-primary btn-sm" id="openPart1Btn">✨ Mở Phần I (Giới thiệu chung)</button>
          </div>
        </section>

        <section class="card">
          <div class="row-between">
            <input type="search" id="topicSearchInput" placeholder="🔎 Tìm tên chủ đề (vd: Động vật, Education, 17...)" value="${escapeHtml(topicSearch)}" style="flex:1;min-width:220px;">
            <div class="pill-tabs">
              <button class="pill-tab ${topicFilterStage === 'all' ? 'active' : ''}" data-stage="all">Tất cả (46)</button>
              <button class="pill-tab ${topicFilterStage === '1' ? 'active' : ''}" data-stage="1">Chặng 1 • Dễ</button>
              <button class="pill-tab ${topicFilterStage === '2' ? 'active' : ''}" data-stage="2">Chặng 2 • Vừa</button>
              <button class="pill-tab ${topicFilterStage === '3' ? 'active' : ''}" data-stage="3">Chặng 3 • Cao</button>
              <button class="pill-tab ${topicFilterStage === 'custom' ? 'active' : ''}" data-stage="custom">Của Minh (${state.customPhrases.length})</button>
            </div>
          </div>
        </section>

        ${showCustomOnly ? `
          <section class="card">
            <div class="row-between">
              <h3>📝 Cụm từ Minh tự thêm từ sách giấy</h3>
              <button class="btn btn-primary btn-sm" id="goAddCustomBtn">+ Thêm cụm mới</button>
            </div>
            ${state.customPhrases.length === 0 ? `<p class="muted mt-1">Chưa có cụm tự thêm nào. Minh có thể lưu thêm cụm hay khi đọc sách giấy <em>4500 English Collocations and Idioms</em> nhé!</p>` : `
              <div class="stack mt-1">
                ${state.customPhrases.map((c) => `
                  <div class="card card-butter" style="padding:12px 14px;">
                    <div class="row-between">
                      <span class="${c.type === 'idiom' ? 'kw-idiom' : 'kw-collo'}">${escapeHtml(c.phrase)}</span>
                      <button class="btn btn-soft btn-sm speak-btn" data-speak="${escapeHtml(c.phrase)}" data-rate="1.0">🔊</button>
                    </div>
                    <div class="small mt-1">${c.meaning}</div>
                    ${c.example ? `<div class="tiny muted mt-1">${escapeHtml(c.example)}</div>` : ''}
                  </div>`).join('')}
              </div>`}
          </section>
        ` : `
          <div class="grid-3">
            ${filtered.map((t) => {
              const items = (window.MINH_PACKS[t.id] && window.MINH_PACKS[t.id].items) || [];
              const done = items.filter((it) => state.learnedIds.includes(it.id)).length;
              return `
                <button class="topic-card" data-open-topic="${t.id}">
                  <div class="row-between">
                    <span class="topic-num">CHỦ ĐỀ ${String(t.id).padStart(2, '0')} ${t.icon}</span>
                    <span class="badge badge-stage${t.stage}">Chặng ${t.stage}</span>
                  </div>
                  <div style="font-weight:800;font-size:1rem;line-height:1.35;">${t.titleVi}</div>
                  <div class="tiny muted">${t.titleEn} • ${t.pages}</div>
                  <div class="row-between mt-1">
                    <span class="tiny muted num">${done}/${items.length} đã nhớ</span>
                    <span class="tiny" style="color:var(--coral-dark);font-weight:800;">Vào học →</span>
                  </div>
                </button>`;
            }).join('')}
          </div>
          ${filtered.length === 0 ? `<div class="card text-center muted">Không tìm thấy chủ đề khớp “${escapeHtml(topicSearch)}”.</div>` : ''}
        `}
      </div>
    `;
  }

  function renderTopics() {
    if (activeTopicId === 'part1') return renderPart1View();
    if (typeof activeTopicId === 'number') return renderTopicDetail(activeTopicId);
    return renderTopicsList();
  }

  function bindTopicsEvents() {
    const back = document.getElementById('backTopicsBtn');
    if (back) back.onclick = () => { activeTopicId = null; renderMain(); };

    const openP1 = document.getElementById('openPart1Btn');
    if (openP1) openP1.onclick = () => { activeTopicId = 'part1'; renderMain(); };

    const goAdd = document.getElementById('goAddCustomBtn');
    if (goAdd) goAdd.onclick = () => { shopTab = 'custom'; navigate('mycorner'); };

    const search = document.getElementById('topicSearchInput');
    if (search) {
      search.addEventListener('input', (e) => {
        topicSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderMain();
        const s2 = document.getElementById('topicSearchInput');
        if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
      });
    }

    document.querySelectorAll('[data-stage]').forEach((b) => {
      b.onclick = () => { topicFilterStage = b.dataset.stage; renderMain(); };
    });
    document.querySelectorAll('[data-open-topic]').forEach((b) => {
      b.onclick = () => {
        activeTopicId = Number(b.dataset.openTopic);
        activeCardIndex = 0;
        cardFlipped = false;
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });

    // Part 1 bindings
    document.querySelectorAll('[data-p1-tab]').forEach((b) => {
      b.onclick = () => { part1Tab = b.dataset.p1Tab; renderMain(); };
    });
    document.querySelectorAll('.vg-opt').forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.idx);
        const val = btn.dataset.val;
        const g = window.MINH_PART1.collocations.verbGame[i];
        const fb = document.getElementById(`vg_fb_${i}`);
        if (val === g.blank) {
          audio.correct(); fireworksBurst(1);
          fb.innerHTML = `<span class="kw-key">Chính xác! 🎉</span> ${g.explain}`;
          state.xp += 3; saveState();
        } else {
          audio.wrong();
          fb.innerHTML = `<span class="kw-trap">Suýt đúng rồi!</span> Đáp án là <strong>${g.blank.toUpperCase()}</strong>. ${g.explain}`;
        }
      };
    });
    document.querySelectorAll('.p1-id-opt').forEach((btn) => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.q);
        const oi = Number(btn.dataset.oi);
        const qz = window.MINH_PART1.idioms.quiz[qi];
        const fb = document.getElementById(`p1_id_fb_${qi}`);
        if (oi === qz.answer) {
          btn.classList.add('correct'); audio.correct(); fireworksBurst(1);
          fb.innerHTML = `<span class="kw-key">Chuẩn quá Minh ơi!</span> ${qz.explain}`;
        } else {
          btn.classList.add('wrong'); audio.wrong();
          fb.innerHTML = `<span class="kw-trap">Thử lại nhé!</span> ${qz.explain}`;
        }
      };
    });

    // Topic detail bindings
    const printTopic = document.getElementById('printTopicBtn');
    if (printTopic) printTopic.onclick = () => window.print();

    bindFlashcardCommon('td', () => {
      cardFlipped = !cardFlipped;
      const inner = document.getElementById('td_inner');
      if (inner) inner.classList.toggle('is-flipped', cardFlipped);
    }, () => renderMain());

    if (typeof activeTopicId === 'number') {
      const pack = window.MINH_PACKS[activeTopicId];
      const len = pack ? pack.items.length : 1;
      const prev = document.getElementById('tdPrev');
      const next = document.getElementById('tdNext');
      if (prev) prev.onclick = () => { activeCardIndex = (activeCardIndex - 1 + len) % len; cardFlipped = false; renderMain(); };
      if (next) next.onclick = () => { activeCardIndex = (activeCardIndex + 1) % len; cardFlipped = false; renderMain(); };
      document.querySelectorAll('.jump-card-btn').forEach((b) => {
        b.onclick = () => { activeCardIndex = Number(b.dataset.idx); cardFlipped = false; renderMain(); window.scrollTo({ top: 180, behavior: 'smooth' }); };
      });
      document.querySelectorAll('.diary-trap-opt').forEach((b) => {
        b.onclick = () => {
          const oi = Number(b.dataset.oi);
          const tq = pack.diary.trapQuiz;
          const fb = document.getElementById('diaryTrapFb');
          if (oi === tq.answer) { b.classList.add('correct'); audio.correct(); fireworksBurst(1); fb.innerHTML = `<span class="kw-key">Bắt bẫy thành công!</span> ${tq.explain}`; }
          else { b.classList.add('wrong'); audio.wrong(); fb.innerHTML = `<span class="kw-trap">Suýt trúng rồi!</span> ${tq.explain}`; }
        };
      });
      document.querySelectorAll('.td-quiz-opt').forEach((b) => {
        b.onclick = () => {
          const qi = Number(b.dataset.q);
          const oi = Number(b.dataset.oi);
          const id = b.dataset.id;
          const it = pack.items[qi];
          const fb = document.getElementById(`td_qfb_${qi}`);
          if (oi === it.quiz.answer) {
            b.classList.add('correct'); audio.correct(); fireworksBurst(1);
            state.xp += 5; state.coins += 2; markStudyToday(); saveState();
            fb.innerHTML = `<span class="kw-key">Đúng rồi! +5 XP</span> ${it.quiz.explain}`;
          } else {
            b.classList.add('wrong'); audio.wrong();
            addWrongReview(id);
            fb.innerHTML = `<span class="kw-trap">Gợi ý từ Mochi:</span> ${it.quiz.explain} (đã thêm vào mục Ôn lại 2 phút!)`;
          }
        };
      });
    }
  }

  /* ---------- VIEW 4: MINI-GAMES & SPACED REPETITION ---------- */
  function initMatchGame() {
    const pool = shuffle(ALL_ITEMS.filter((it) => it.stage <= 2)).slice(0, 4);
    matchState = {
      pairs: pool,
      lefts: shuffle(pool.map((x) => ({ id: x.id, text: x.phrase }))),
      rights: shuffle(pool.map((x) => ({ id: x.id, text: stripHtml(x.meaning).slice(0, 42) }))),
      selLeft: null,
      matchedIds: [],
      score: 0
    };
  }

  function initQuizGame(kind) {
    let source = [];
    if (kind === 'idiom') {
      source = shuffle(ALL_ITEMS.filter((x) => x.type === 'idiom' || x.type === 'binomial')).slice(0, 5);
    } else if (kind === 'trap') {
      source = shuffle(ALL_ITEMS).slice(0, 5);
    } else if (kind === 'review') {
      source = getDueReviewItems().slice(0, 5);
      if (!source.length) source = shuffle(ALL_ITEMS.filter((x) => x.stage === 1)).slice(0, 4);
    }
    quizRound = { kind, items: source, idx: 0, correctCount: 0, answered: false, lastFb: '' };
  }

  function markGameQuestDone() {
    if (!state.dailyQuest.gameDone) {
      state.dailyQuest.gameDone = true;
      state.xp += 20;
      state.coins += 10;
      markStudyToday();
      saveState();
      toast('🎮 Hoàn thành Bước 2/3 Daily Quest! +20 XP & +10 Xu!');
      checkDailyQuestComplete();
    }
  }

  function renderGames() {
    const dueCount = getDueReviewItems().length;
    let bodyHtml = '';

    if (activeGame === 'match') {
      if (!matchState) initMatchGame();
      const finished = matchState.matchedIds.length === matchState.pairs.length;
      bodyHtml = `
        <section class="card">
          <div class="row-between mb-1">
            <h3>🧩 Ghép đôi Nửa kia của cụm (60 giây)</h3>
            <span class="badge badge-stage1 num">Đã ghép: ${matchState.matchedIds.length}/${matchState.pairs.length}</span>
          </div>
          <p class="small muted">Chạm 1 cụm tiếng Anh bên trái rồi chạm đúng nghĩa tiếng Việt bên phải nhé!</p>
          <div class="grid-2 mt-1">
            <div class="stack" style="gap:10px;">
              ${matchState.lefts.map((l) => `<button class="match-tile ${matchState.matchedIds.includes(l.id) ? 'matched' : ''} ${matchState.selLeft === l.id ? 'selected' : ''}" data-match-left="${l.id}">${escapeHtml(l.text)}</button>`).join('')}
            </div>
            <div class="stack" style="gap:10px;">
              ${matchState.rights.map((r) => `<button class="match-tile ${matchState.matchedIds.includes(r.id) ? 'matched' : ''}" data-match-right="${r.id}">${escapeHtml(r.text)}</button>`).join('')}
            </div>
          </div>
          ${finished ? `<div class="card card-mint mt-2 text-center"><h3>🎉 Xuất sắc! Minh ghép đúng hết rồi!</h3><button class="btn btn-primary btn-sm mt-1" id="restartMatchBtn">Chơi ván mới</button></div>` : ''}
        </section>`;
    } else {
      if (!quizRound || quizRound.kind !== activeGame) initQuizGame(activeGame);
      const qr = quizRound;
      if (qr.idx >= qr.items.length) {
        bodyHtml = `
          <section class="card card-mint text-center">
            ${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'cheer', 96)}
            <h2>Hoàn thành ${qr.correctCount}/${qr.items.length} câu! 🎉</h2>
            <p class="small muted">${activeGame === 'review' ? 'Các cụm đúng đã được nâng lịch ôn lên 3 hoặc 7 ngày!' : 'Mèo Mochi vỗ tay rào rào khen Minh!'}</p>
            <button class="btn btn-primary mt-1" id="restartQuizBtn">Chơi thêm ván nữa</button>
          </section>`;
      } else {
        const it = qr.items[qr.idx];
        bodyHtml = `
          <section class="card">
            <div class="row-between mb-1">
              <h3>${activeGame === 'idiom' ? '💜 Giải mã Thành ngữ' : activeGame === 'review' ? '🔄 Ôn lại 2 phút (1–3–7 ngày)' : '🕵️ Săn bẫy cụm từ'}</h3>
              <span class="badge badge-stage2 num">Câu ${qr.idx + 1}/${qr.items.length}</span>
            </div>
            ${activeGame === 'idiom' && it.literal ? `<div class="card card-purple mb-1 small"><strong>Gợi ý nghĩa đen vui:</strong> ${escapeHtml(it.literal)}</div>` : ''}
            <p style="font-size:1.05rem;font-weight:800;">${escapeHtml(it.quiz.q)}</p>
            <div class="stack" style="gap:8px;">
              ${it.quiz.options.map((o, oi) => `<button class="quiz-opt gq-opt" data-oi="${oi}" ${qr.answered ? 'disabled' : ''}>${escapeHtml(o)}</button>`).join('')}
            </div>
            ${qr.lastFb ? `<div class="card card-butter mt-1 small">${qr.lastFb}</div>` : ''}
            ${qr.answered ? `<div class="mt-2" style="text-align:right;"><button class="btn btn-primary btn-sm" id="gqNextBtn">Câu tiếp theo →</button></div>` : ''}
          </section>`;
      }
    }

    return `
      <div class="stack">
        <section class="card card-purple">
          <h1>🎮 Phòng Chơi Vui &amp; Ôn Tập Ngắt Quãng</h1>
          <p class="small muted" style="margin:0;">Hoàn thành 1 ván bất kỳ để đánh dấu <strong>Bước 2/3 Daily Quest</strong> nhé!</p>
          <div class="pill-tabs mt-1">
            <button class="pill-tab ${activeGame === 'match' ? 'active' : ''}" data-game="match">🧩 Ghép đôi</button>
            <button class="pill-tab ${activeGame === 'idiom' ? 'active' : ''}" data-game="idiom">💜 Giải mã Thành ngữ</button>
            <button class="pill-tab ${activeGame === 'trap' ? 'active' : ''}" data-game="trap">🕵️ Săn bẫy</button>
            <button class="pill-tab ${activeGame === 'review' ? 'active' : ''}" data-game="review">🔄 Ôn lại 2 phút (${dueCount})</button>
          </div>
        </section>
        ${bodyHtml}
      </div>
    `;
  }

  function bindGamesEvents() {
    document.querySelectorAll('[data-game]').forEach((b) => {
      b.onclick = () => {
        activeGame = b.dataset.game;
        if (activeGame === 'match') initMatchGame();
        else initQuizGame(activeGame);
        renderMain();
      };
    });

    if (activeGame === 'match' && matchState) {
      document.querySelectorAll('[data-match-left]').forEach((b) => {
        b.onclick = () => { audio.click(); matchState.selLeft = b.dataset.matchLeft; renderMain(); };
      });
      document.querySelectorAll('[data-match-right]').forEach((b) => {
        b.onclick = () => {
          if (!matchState.selLeft) { toast('Chọn 1 cụm tiếng Anh bên trái trước nhé Minh!'); return; }
          if (b.dataset.matchRight === matchState.selLeft) {
            matchState.matchedIds.push(matchState.selLeft);
            matchState.selLeft = null;
            audio.correct(); fireworksBurst(1);
            if (matchState.matchedIds.length === matchState.pairs.length) {
              audio.applause(); fireworksBurst(2);
              markGameQuestDone();
            }
            renderMain();
          } else {
            audio.wrong();
            b.classList.add('wrong');
            toast('Suýt đúng rồi Minh ơi, thử ghép cặp khác nhé!');
            setTimeout(() => b.classList.remove('wrong'), 400);
          }
        };
      });
      const rs = document.getElementById('restartMatchBtn');
      if (rs) rs.onclick = () => { initMatchGame(); renderMain(); };
    } else if (quizRound) {
      document.querySelectorAll('.gq-opt').forEach((b) => {
        b.onclick = () => {
          const oi = Number(b.dataset.oi);
          const it = quizRound.items[quizRound.idx];
          quizRound.answered = true;
          if (oi === it.quiz.answer) {
            quizRound.correctCount++;
            state.xp += 6; state.coins += 3;
            if (activeGame === 'review') advanceReview(it.id);
            audio.correct(); fireworksBurst(1);
            quizRound.lastFb = `<span class="kw-key">Chính xác! 🎉 +6 XP</span> ${it.quiz.explain}`;
          } else {
            addWrongReview(it.id);
            audio.wrong();
            quizRound.lastFb = `<span class="kw-trap">Suýt đúng rồi!</span> ${it.quiz.explain}`;
          }
          saveState();
          renderMain();
        };
      });
      const nx = document.getElementById('gqNextBtn');
      if (nx) nx.onclick = () => {
        quizRound.idx++;
        quizRound.answered = false;
        quizRound.lastFb = '';
        if (quizRound.idx >= quizRound.items.length) {
          audio.applause(); fireworksBurst(2);
          markGameQuestDone();
        }
        renderMain();
      };
      const rq = document.getElementById('restartQuizBtn');
      if (rq) rq.onclick = () => { initQuizGame(activeGame); renderMain(); };
    }
  }

  /* ---------- VIEW 5: POMODORO, MINI DIARY, CALENDAR & .ICS ---------- */
  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function stopPomo() {
    if (pomoState.timer) { clearInterval(pomoState.timer); pomoState.timer = null; }
    pomoState.running = false;
  }

  function renderCalendarHtml() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const firstDay = (new Date(y, m, 1).getDay() + 6) % 7; // Mon=0
    const today = now.getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(`<div></div>`);
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const done = state.studyDates.includes(ds);
      cells.push(`<div class="cal-cell ${done ? 'done' : ''} ${d === today ? 'today' : ''}"><span>${d}</span><span>${done ? '🐾' : ''}</span></div>`);
    }
    return `
      <div class="cal-grid" style="margin-bottom:6px;text-align:center;font-weight:800;font-size:0.75rem;color:var(--ink-muted);">
        <div>T2</div><div>T3</div><div>T4</div><div>T5</div><div>T6</div><div>T7</div><div>CN</div>
      </div>
      <div class="cal-grid">${cells.join('')}</div>`;
  }

  function downloadIcsReminder() {
    const now = new Date();
    const dt = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}T193000`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Minh Bright Cat English Desk//VI',
      'BEGIN:VEVENT',
      `DTSTART:${dt}`,
      'DURATION:PT10M',
      'RRULE:FREQ=DAILY',
      'SUMMARY:5 phút tiếng Anh vui cùng Mèo Mochi 🐾',
      'DESCRIPTION:Mở Hộp Mù, chơi 1 mini-game và lưu 1 câu nhật ký nhé Ngọc Minh!',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Nhac_Nho_5_Phut_NgocMinh.ics';
    a.click();
    URL.revokeObjectURL(url);
    toast('📅 Đã tải file lịch nhắc hằng ngày 19:30 (.ics)!');
  }

  function renderStudy() {
    const starters = [
      'Today I learned ___ and it makes me feel happy!',
      'My cat Mochi loves to ___ while I study.',
      'I will make an effort to ___ this weekend!',
      'English feels like a piece of cake when I ___!'
    ];
    return `
      <div class="stack">
        <div class="grid-2">
          <section class="card card-butter text-center">
            <h2>⏱️ Study With Me &amp; Pomodoro</h2>
            <div class="row mt-1" style="justify-content:center;gap:14px;">
              ${window.MINH_SVG.renderGirl(state.girl.hair, state.girl.outfit, state.girl.accessory, 'happy', 96)}
              ${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, pomoState.running ? 'sleep' : 'wave', 88)}
            </div>
            <div class="pill-tabs mt-1" style="justify-content:center;">
              <button class="pill-tab ${pomoState.mode === '15/3' ? 'active' : ''}" data-pomo-mode="15/3">15 / 3 phút</button>
              <button class="pill-tab ${pomoState.mode === '25/5' ? 'active' : ''}" data-pomo-mode="25/5">25 / 5 phút</button>
            </div>
            <div class="pomo-clock" id="pomoClock">${formatSec(pomoState.secondsLeft)}</div>
            <div class="small muted mb-1">${pomoState.isBreak ? '🌿 Giờ nghỉ: vươn vai và uống nước nhé!' : '✨ Chế độ tập trung nhẹ nhàng cùng Mochi'}</div>
            <div class="row" style="justify-content:center;">
              <button class="btn btn-primary btn-sm" id="pomoToggleBtn">${pomoState.running ? '⏸ Tạm dừng' : '▶ Bắt đầu'}</button>
              <button class="btn btn-soft btn-sm" id="pomoResetBtn">↺ Đặt lại</button>
            </div>
            <div class="row mt-1" style="justify-content:center;">
              <button class="btn btn-soft btn-sm" data-amb="off">🔇 Tắt</button>
              <button class="btn btn-soft btn-sm" data-amb="rain">🌧️ Mưa rơi</button>
              <button class="btn btn-soft btn-sm" data-amb="musicbox">🎶 Nhạc hộp</button>
            </div>
          </section>

          <section class="card card-mint">
            <h2>📓 Nhật ký mini (Bước 3/3)</h2>
            <p class="small muted">Chạm 1 câu gợi ý rồi thêm từ của Minh là xong — không cần viết dài đâu!</p>
            <div class="row" style="gap:6px;margin-bottom:8px;">
              ${starters.map((st, idx) => `<button class="btn btn-soft btn-sm starter-chip" data-text="${escapeHtml(st)}">Gợi ý ${idx + 1}</button>`).join('')}
            </div>
            <textarea id="diaryInput" rows="3" class="w-full" placeholder="Ví dụ: Today I learned 'a piece of cake' and smiled with Mochi!"></textarea>
            <button class="btn btn-mint w-full mt-1" id="saveDiaryBtn">💾 Lưu câu nhật ký hôm nay (+15 XP)</button>
            <div class="stack mt-1" style="gap:6px;max-height:170px;overflow-y:auto;">
              ${state.diaryEntries.slice(0, 6).map((d) => `<div class="card" style="padding:8px 12px;font-size:0.86rem;"><strong class="num" style="color:var(--coral-dark);">${escapeHtml(d.date)}:</strong> ${escapeHtml(d.text)}</div>`).join('')}
            </div>
          </section>
        </div>

        <section class="card">
          <div class="row-between">
            <div>
              <h2>📅 Lịch Thói Quen Tháng (Dấu chân Mèo)</h2>
              <p class="small muted" style="margin:0;">Chuỗi hiện tại: <strong class="num">${state.streak} ngày</strong> • Vé Sạc Pin bảo vệ chuỗi: <strong class="num">${state.streakFreeze} 🔋</strong> (cứ 5 ngày học tặng 1 vé!)</p>
            </div>
            <button class="btn btn-blue btn-sm" id="downloadIcsBtn">📥 Tải lịch nhắc 5 phút (.ics)</button>
          </div>
          <div class="mt-2">${renderCalendarHtml()}</div>
        </section>
      </div>
    `;
  }

  function bindStudyEvents() {
    document.querySelectorAll('[data-pomo-mode]').forEach((b) => {
      b.onclick = () => {
        stopPomo();
        pomoState.mode = b.dataset.pomoMode;
        pomoState.isBreak = false;
        pomoState.secondsLeft = (pomoState.mode === '15/3' ? 15 : 25) * 60;
        renderMain();
      };
    });
    document.getElementById('pomoToggleBtn').onclick = () => {
      if (pomoState.running) { stopPomo(); renderMain(); return; }
      pomoState.running = true;
      pomoState.timer = setInterval(() => {
        pomoState.secondsLeft--;
        const clk = document.getElementById('pomoClock');
        if (clk) clk.textContent = formatSec(Math.max(0, pomoState.secondsLeft));
        if (pomoState.secondsLeft <= 0) {
          stopPomo();
          audio.applause();
          fireworksBurst(2);
          pomoState.isBreak = !pomoState.isBreak;
          pomoState.secondsLeft = pomoState.isBreak
            ? (pomoState.mode === '15/3' ? 3 : 5) * 60
            : (pomoState.mode === '15/3' ? 15 : 25) * 60;
          toast(pomoState.isBreak ? `🐾 Hết giờ tập trung! ${state.cat.name} nhắc Minh vươn vai uống nước nhé!` : '✨ Nghỉ ngơi xong rồi, sẵn sàng hiệp mới nào!');
          if (currentView === 'study') renderMain();
        }
      }, 1000);
      renderMain();
    };
    document.getElementById('pomoResetBtn').onclick = () => {
      stopPomo();
      pomoState.isBreak = false;
      pomoState.secondsLeft = (pomoState.mode === '15/3' ? 15 : 25) * 60;
      renderMain();
    };
    document.querySelectorAll('[data-amb]').forEach((b) => {
      b.onclick = () => {
        const res = audio.setAmbient(b.dataset.amb);
        toast(res === 'rain' ? '🌧️ Tiếng mưa rơi dịu nhẹ' : res === 'musicbox' ? '🎶 Nhạc hộp lo-fi' : '🔇 Đã tắt âm thanh nền');
      };
    });

    document.querySelectorAll('.starter-chip').forEach((b) => {
      b.onclick = () => {
        const inp = document.getElementById('diaryInput');
        inp.value = b.dataset.text;
        inp.focus();
      };
    });
    document.getElementById('saveDiaryBtn').onclick = () => {
      const val = (document.getElementById('diaryInput').value || '').trim();
      if (!val) { toast('Minh chạm 1 gợi ý hoặc viết vài chữ trước nhé!'); return; }
      state.diaryEntries.unshift({ date: todayStr(), text: val });
      state.diaryEntries = state.diaryEntries.slice(0, 60);
      state.dailyQuest.diaryDone = true;
      state.xp += 15;
      state.coins += 10;
      markStudyToday();
      audio.correct(); fireworksBurst(1);
      toast('📓 Đã lưu nhật ký! Hoàn thành Bước 3/3 (+15 XP, +10 Xu)');
      saveState();
      checkDailyQuestComplete();
      renderMain();
    };
    document.getElementById('downloadIcsBtn').onclick = downloadIcsReminder;
  }

  /* ---------- VIEW 6: MY CORNER (Avatar + Cat + Shop + Custom + Sync) ---------- */
  function encodeBackup() {
    const json = JSON.stringify(state);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return 'MINHCAT1:' + btoa(bin);
  }

  function decodeBackup(code) {
    const trimmed = (code || '').trim();
    const raw = trimmed.startsWith('MINHCAT1:') ? trimmed.slice(9) : trimmed;
    const bin = atob(raw);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function renderMyCorner() {
    const sh = window.MINH_SHOP;
    let content = '';

    if (shopTab === 'avatar') {
      content = `
        <div class="grid-2">
          <section class="card card-pink text-center">
            <h3>Xem trước trực tiếp</h3>
            <div class="row mt-1" style="justify-content:center;align-items:flex-end;">
              ${window.MINH_SVG.renderGirl(state.girl.hair, state.girl.outfit, state.girl.accessory, 'happy', 150)}
              ${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'wave', 110)}
            </div>
            <div class="mt-1" style="text-align:left;">
              <label class="small" style="font-weight:700;">Đặt tên cho Bé Mèo:</label>
              <div class="row mt-1" style="gap:6px;">
                <input type="text" id="catNameInput" value="${escapeHtml(state.cat.name)}" style="flex:1;">
                <button class="btn btn-primary btn-sm" id="saveCatNameBtn">Lưu tên</button>
              </div>
            </div>
          </section>

          <section class="stack">
            <div class="card">
              <h3>🐱 Chọn 1 trong 4 giống Mèo</h3>
              <div class="grid-2 mt-1" style="gap:8px;">
                ${sh.cats.map((c) => `<button class="btn ${state.cat.breed === c.id ? 'btn-primary' : 'btn-soft'} btn-sm" data-cat-breed="${c.id}">${c.name}</button>`).join('')}
              </div>
              <h3 class="mt-2">🎀 Phụ kiện cho Mèo</h3>
              <div class="row mt-1" style="gap:6px;">
                ${sh.catAccessories.map((a) => `<button class="btn ${state.cat.accessory === a.id ? 'btn-mint' : 'btn-soft'} btn-sm" data-cat-acc="${a.id}">${a.icon} ${a.name}</button>`).join('')}
              </div>
            </div>
            <div class="card">
              <h3>👧 Phối đồ Cô gái lớp 9 (Ngọc Minh)</h3>
              <div class="small" style="font-weight:700;margin-top:6px;">Kiểu tóc:</div>
              <div class="row mt-1" style="gap:6px;">${sh.hairstyles.map((h) => `<button class="btn ${state.girl.hair === h.id ? 'btn-blue' : 'btn-soft'} btn-sm" data-hair="${h.id}">${h.icon} ${h.name}</button>`).join('')}</div>
              <div class="small" style="font-weight:700;margin-top:10px;">Trang phục:</div>
              <div class="row mt-1" style="gap:6px;">${sh.outfits.map((o) => `<button class="btn ${state.girl.outfit === o.id ? 'btn-blue' : 'btn-soft'} btn-sm" data-outfit="${o.id}">${o.icon} ${o.name}</button>`).join('')}</div>
              <div class="small" style="font-weight:700;margin-top:10px;">Phụ kiện tóc/mặt:</div>
              <div class="row mt-1" style="gap:6px;">${sh.girlAccessories.map((a) => `<button class="btn ${state.girl.accessory === a.id ? 'btn-blue' : 'btn-soft'} btn-sm" data-gacc="${a.id}">${a.icon} ${a.name}</button>`).join('')}</div>
            </div>
          </section>
        </div>`;
    } else if (shopTab === 'desk') {
      content = `
        <section class="card">
          <h3>🛍️ Tiệm Đồ Bàn Học Mơ Ước (12 vật phẩm)</h3>
          <p class="small muted">Dùng <strong>🪙 ${state.coins} Xu</strong> &amp; <strong>🐟 ${state.fishTreats} Bánh Cá</strong> để mở khóa và bày trực tiếp lên Bàn học trang chủ!</p>
          <div class="grid-3 mt-1">
            ${sh.deskItems.map((it) => {
              const owned = state.ownedItems.includes(it.id);
              const placed = state.placedItems.includes(it.id);
              return `
                <div class="card ${owned ? 'card-mint' : ''}" style="padding:14px;">
                  <div style="font-size:1.8rem;">${it.icon}</div>
                  <div style="font-weight:800;">${it.name}</div>
                  <div class="tiny muted">${it.action}</div>
                  <div class="mt-1">
                    ${owned
                      ? `<button class="btn ${placed ? 'btn-mint' : 'btn-soft'} btn-sm w-full" data-toggle-item="${it.id}">${placed ? '✓ Đang đặt trên bàn' : '+ Đặt lên bàn'}</button>`
                      : `<button class="btn btn-amber btn-sm w-full" data-buy-item="${it.id}">Mua: ${it.coinCost}🪙 ${it.fishCost ? `+ ${it.fishCost}🐟` : ''}</button>`}
                  </div>
                </div>`;
            }).join('')}
          </div>
        </section>`;
    } else if (shopTab === 'custom') {
      content = `
        <section class="card card-butter">
          <h3>➕ Thêm cụm từ từ sách giấy (4500 Collocations &amp; Idioms)</h3>
          <div class="grid-2 mt-1">
            <input type="text" id="cpPhrase" placeholder="Cụm tiếng Anh (vd: break the ice)">
            <select id="cpType"><option value="collo">Collocation (Xanh dương)</option><option value="idiom">Idiom (Tím đậm)</option></select>
          </div>
          <input type="text" id="cpMeaning" class="w-full mt-1" placeholder="Nghĩa tiếng Việt ngắn gọn">
          <input type="text" id="cpExample" class="w-full mt-1" placeholder="Câu ví dụ của Minh (không bắt buộc)">
          <button class="btn btn-primary mt-1" id="addCustomBtn">Lưu cụm từ vào kho của Minh</button>
        </section>
        <section class="card mt-1">
          <h3>Kho cụm từ của Minh (${state.customPhrases.length})</h3>
          ${state.customPhrases.length === 0 ? `<p class="small muted">Chưa có cụm nào được thêm.</p>` : `
            <div class="stack mt-1" style="gap:8px;">
              ${state.customPhrases.map((c, i) => `
                <div class="row-between card" style="padding:10px 14px;">
                  <div><span class="${c.type === 'idiom' ? 'kw-idiom' : 'kw-collo'}">${escapeHtml(c.phrase)}</span> — ${escapeHtml(c.meaning)}</div>
                  <button class="btn btn-soft btn-sm" data-del-custom="${i}">Xóa</button>
                </div>`).join('')}
            </div>`}
        </section>`;
    } else {
      content = `
        <section class="card card-blue">
          <h3>🔄 Đồng bộ qua máy khác (Không cần đăng nhập)</h3>
          <p class="small muted">Chuyển toàn bộ Xu, chuỗi ngày, vật phẩm bàn học và nhật ký giữa máy tính, iPad và iPhone qua Zalo cực dễ!</p>
          <div class="row mt-1">
            <button class="btn btn-primary btn-sm" id="genCodeBtn">📋 Tạo mã sao lưu</button>
            <button class="btn btn-soft btn-sm" id="exportJsonBtn">⬇️ Tải file .json</button>
            <label class="btn btn-soft btn-sm" style="cursor:pointer;">⬆️ Nhập file .json<input type="file" id="importJsonInput" accept=".json" style="display:none;"></label>
          </div>
          <textarea id="backupCodeBox" rows="4" class="w-full mt-2" placeholder="Mã sao lưu sẽ hiện ở đây, hoặc dán mã gửi từ Zalo vào đây..."></textarea>
          <button class="btn btn-mint mt-1" id="restoreCodeBtn">Khôi phục tiến độ từ mã đã dán</button>
        </section>`;
    }

    return `
      <div class="stack">
        <section class="card">
          <h1>🐱 Góc Của Minh &amp; ${escapeHtml(state.cat.name)}</h1>
          <div class="pill-tabs mt-1">
            <button class="pill-tab ${shopTab === 'avatar' ? 'active' : ''}" data-shop-tab="avatar">👗 Cô gái &amp; Mèo</button>
            <button class="pill-tab ${shopTab === 'desk' ? 'active' : ''}" data-shop-tab="desk">🛍️ Tiệm bàn học</button>
            <button class="pill-tab ${shopTab === 'custom' ? 'active' : ''}" data-shop-tab="custom">➕ Thêm từ sách giấy</button>
            <button class="pill-tab ${shopTab === 'sync' ? 'active' : ''}" data-shop-tab="sync">🔄 Đồng bộ qua máy khác</button>
          </div>
        </section>
        ${content}
      </div>
    `;
  }

  function bindMyCornerEvents() {
    document.querySelectorAll('[data-shop-tab]').forEach((b) => { b.onclick = () => { shopTab = b.dataset.shopTab; renderMain(); }; });

    const saveName = document.getElementById('saveCatNameBtn');
    if (saveName) saveName.onclick = () => {
      const n = (document.getElementById('catNameInput').value || '').trim();
      if (n) { state.cat.name = n; saveState(); toast(`🐱 Đã đổi tên bạn mèo thành "${n}"!`); renderMain(); }
    };
    document.querySelectorAll('[data-cat-breed]').forEach((b) => { b.onclick = () => { state.cat.breed = b.dataset.catBreed; audio.meow(); saveState(); renderMain(); }; });
    document.querySelectorAll('[data-cat-acc]').forEach((b) => { b.onclick = () => { state.cat.accessory = b.dataset.catAcc; audio.click(); saveState(); renderMain(); }; });
    document.querySelectorAll('[data-hair]').forEach((b) => { b.onclick = () => { state.girl.hair = b.dataset.hair; audio.click(); saveState(); renderMain(); }; });
    document.querySelectorAll('[data-outfit]').forEach((b) => { b.onclick = () => { state.girl.outfit = b.dataset.outfit; audio.click(); saveState(); renderMain(); }; });
    document.querySelectorAll('[data-gacc]').forEach((b) => { b.onclick = () => { state.girl.accessory = b.dataset.gacc; audio.click(); saveState(); renderMain(); }; });

    document.querySelectorAll('[data-buy-item]').forEach((b) => {
      b.onclick = () => {
        const it = window.MINH_SHOP.deskItems.find((x) => x.id === b.dataset.buyItem);
        if (!it) return;
        if (state.coins < it.coinCost || state.fishTreats < it.fishCost) {
          toast(`Chưa đủ xu/bánh cá rồi! Mở Hộp mù hoặc chơi game để kiếm thêm nha.`);
          return;
        }
        state.coins -= it.coinCost;
        state.fishTreats -= it.fishCost;
        state.ownedItems.push(it.id);
        state.placedItems.push(it.id);
        audio.applause(); fireworksBurst(2);
        toast(`🎉 Đã mua & đặt "${it.name}" lên bàn học!`);
        saveState(); renderMain();
      };
    });
    document.querySelectorAll('[data-toggle-item]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleItem;
        if (state.placedItems.includes(id)) state.placedItems = state.placedItems.filter((x) => x !== id);
        else state.placedItems.push(id);
        audio.click(); saveState(); renderMain();
      };
    });

    const addCp = document.getElementById('addCustomBtn');
    if (addCp) addCp.onclick = () => {
      const phrase = (document.getElementById('cpPhrase').value || '').trim();
      const meaning = (document.getElementById('cpMeaning').value || '').trim();
      const example = (document.getElementById('cpExample').value || '').trim();
      const type = document.getElementById('cpType').value;
      if (!phrase || !meaning) { toast('Minh nhập cả Cụm từ và Nghĩa tiếng Việt nhé!'); return; }
      state.customPhrases.unshift({ id: `custom_${Date.now()}`, type, phrase, meaning: `<span class="kw-key">${escapeHtml(meaning)}</span>`, example, quiz: { q: `“${phrase}” nghĩa là gì?`, options: [meaning, 'Không liên quan', 'Ngược nghĩa'], answer: 0, explain: meaning } });
      saveState(); audio.correct(); toast('✨ Đã lưu cụm từ của Minh!'); renderMain();
    };
    document.querySelectorAll('[data-del-custom]').forEach((b) => {
      b.onclick = () => { state.customPhrases.splice(Number(b.dataset.delCustom), 1); saveState(); renderMain(); };
    });

    const genBtn = document.getElementById('genCodeBtn');
    if (genBtn) genBtn.onclick = () => {
      const code = encodeBackup();
      const box = document.getElementById('backupCodeBox');
      box.value = code;
      box.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      toast('📋 Đã tạo mã sao lưu! Minh gửi qua Zalo sang iPad/iPhone nhé.');
    };
    const resBtn = document.getElementById('restoreCodeBtn');
    if (resBtn) resBtn.onclick = () => {
      const code = document.getElementById('backupCodeBox').value;
      if (!code.trim()) { toast('Hãy dán mã sao lưu trước nhé!'); return; }
      try {
        const parsed = decodeBackup(code);
        const base = defaultState();
        state = Object.assign(base, parsed, {
          dailyQuest: Object.assign(base.dailyQuest, parsed.dailyQuest || {}),
          cat: Object.assign(base.cat, parsed.cat || {}),
          girl: Object.assign(base.girl, parsed.girl || {}),
          settings: Object.assign(base.settings, parsed.settings || {})
        });
        saveState(); audio.applause(); fireworksBurst(2);
        toast('✅ Đã khôi phục 100% tiến độ & bàn học của Minh!');
        renderMain();
      } catch (e) {
        toast('⚠️ Mã sao lưu chưa đúng định dạng, Minh kiểm tra lại nhé!');
      }
    };
    const expBtn = document.getElementById('exportJsonBtn');
    if (expBtn) expBtn.onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SaoLuu_NgocMinh_${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('⬇️ Đã tải file sao lưu .json!');
    };
    const imp = document.getElementById('importJsonInput');
    if (imp) imp.onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(String(r.result));
          const base = defaultState();
          state = Object.assign(base, parsed);
          saveState(); audio.applause(); toast('✅ Đã nhập file sao lưu thành công!'); renderMain();
        } catch (err) { toast('⚠️ File JSON không hợp lệ.'); }
      };
      r.readAsText(f, 'utf-8');
    };
  }

  /* ---------- VIEW 7: INTEGRATED GUIDE ---------- */
  function renderGuide() {
    const g = window.MINH_GUIDE;
    const isStandalone = !!window.__STANDALONE_MODE__;
    return `
      <div class="stack">
        <section class="card card-butter text-center">
          ${window.MINH_SVG.renderGuideCatBanner()}
          <h1>${g.title}</h1>
          <p class="muted" style="max-width:640px;margin:0 auto;">${g.subtitle}</p>
          <div class="row mt-2 no-print" style="justify-content:center;">
            <button class="btn btn-primary" id="guideBackLearn">🚀 Bắt đầu học ngay</button>
            <button class="btn btn-soft" id="guidePrintBtn">🖨️ In hướng dẫn PDF</button>
            ${isStandalone ? '' : `<a class="btn btn-blue" href="HUONG_DAN_SU_DUNG.html">📄 Mở bản trang riêng</a>`}
          </div>
        </section>

        ${g.cards.map((c) => `
          <section class="guide-card card-${c.color}">
            <div class="guide-num">${c.num}</div>
            <div style="flex:1;min-width:0;">
              <h3 style="font-size:1.15rem;margin-bottom:8px;">${c.icon} ${c.title}</h3>
              ${c.isLegend ? `
                <div>
                  ${c.legend.map((l) => `
                    <div class="legend-row">
                      <span class="${l.cls}" style="white-space:nowrap;">${escapeHtml(l.sample)}</span>
                      <span class="small">${l.desc}</span>
                    </div>`).join('')}
                </div>` : `
                <ul style="margin:0;padding-left:20px;">
                  ${c.items.map((it) => `<li style="margin-bottom:6px;">${it}</li>`).join('')}
                </ul>`}
            </div>
          </section>`).join('')}
      </div>
    `;
  }

  function bindGuideEvents() {
    document.getElementById('guideBackLearn').onclick = () => navigate('home');
    document.getElementById('guidePrintBtn').onclick = () => window.print();
  }

  /* ---------- Main Render Switch ---------- */
  function renderMain() {
    const main = document.getElementById('appMain');
    if (currentView === 'home') { main.innerHTML = renderHome(); bindHomeEvents(); }
    else if (currentView === 'blindbox') { main.innerHTML = renderBlindBox(); bindBlindBoxEvents(); }
    else if (currentView === 'topics') { main.innerHTML = renderTopics(); bindTopicsEvents(); }
    else if (currentView === 'games') { main.innerHTML = renderGames(); bindGamesEvents(); }
    else if (currentView === 'study') { main.innerHTML = renderStudy(); bindStudyEvents(); }
    else if (currentView === 'mycorner') { main.innerHTML = renderMyCorner(); bindMyCornerEvents(); }
    else if (currentView === 'guide') { main.innerHTML = renderGuide(); bindGuideEvents(); }
    updateChrome();
  }

  /* ---------- Global Controls & Keyboard Shortcuts ---------- */
  document.querySelectorAll('.nav-btn, .bnav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.click();
      navigate(btn.dataset.view);
    });
  });

  document.getElementById('menuToggleBtn').onclick = () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarBackdrop').classList.toggle('show');
  };
  document.getElementById('sidebarBackdrop').onclick = closeMobileSidebar;

  document.getElementById('btnGuideQuick').onclick = () => navigate('guide');
  document.getElementById('btnLeaves').onclick = () => { state.settings.leaves = !state.settings.leaves; saveState(); toast(state.settings.leaves ? '🍃 Đã bật hiệu ứng lá rơi!' : '🍃 Đã tắt lá rơi.'); };
  document.getElementById('btnSound').onclick = () => { state.settings.fxSound = !state.settings.fxSound; saveState(); toast(state.settings.fxSound ? '🎆 Đã bật pháo hoa & âm thanh!' : '🔇 Đã tắt pháo hoa & âm thanh.'); };
  document.getElementById('btnAccent').onclick = () => { state.settings.accent = state.settings.accent === 'en-US' ? 'en-GB' : 'en-US'; saveState(); toast(`🔊 Giọng đọc: ${state.settings.accent === 'en-US' ? 'Anh - Mỹ (US)' : 'Anh - Anh (UK)'}`); };
  document.getElementById('btnFontDown').onclick = () => { state.settings.fontScale = Math.max(0.9, Number((state.settings.fontScale - 0.05).toFixed(2))); saveState(); };
  document.getElementById('btnFontUp').onclick = () => { state.settings.fontScale = Math.min(1.25, Number((state.settings.fontScale + 0.05).toFixed(2))); saveState(); };
  document.getElementById('btnFontPair').onclick = () => { state.settings.fontPair = state.settings.fontPair === 'default' ? 'alt' : 'default'; saveState(); toast(state.settings.fontPair === 'default' ? 'Aa Phông: Prata + Manrope' : 'Aa Phông: Playfair + Be Vietnam Pro'); };
  document.getElementById('btnTheme').onclick = () => { state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark'; saveState(); };
  document.getElementById('btnPrint').onclick = () => window.print();

  // Keyboard shortcuts for Desktop flashcard study
  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (currentView === 'blindbox' && state.dailyQuest.blindBoxOpened) {
      const len = state.dailyQuest.blindBoxIds.length;
      if (e.code === 'Space') { e.preventDefault(); blindBoxFlipped = !blindBoxFlipped; renderMain(); }
      else if (e.code === 'ArrowRight') { blindBoxIdx = (blindBoxIdx + 1) % len; blindBoxFlipped = false; renderMain(); }
      else if (e.code === 'ArrowLeft') { blindBoxIdx = (blindBoxIdx - 1 + len) % len; blindBoxFlipped = false; renderMain(); }
    } else if (currentView === 'topics' && typeof activeTopicId === 'number') {
      const len = (window.MINH_PACKS[activeTopicId] && window.MINH_PACKS[activeTopicId].items.length) || 1;
      if (e.code === 'Space') { e.preventDefault(); cardFlipped = !cardFlipped; renderMain(); }
      else if (e.code === 'ArrowRight') { activeCardIndex = (activeCardIndex + 1) % len; cardFlipped = false; renderMain(); }
      else if (e.code === 'ArrowLeft') { activeCardIndex = (activeCardIndex - 1 + len) % len; cardFlipped = false; renderMain(); }
    }
  });

  // Register Service Worker safely ONLY on http/https (never file://)
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Smart PWA Install prompt (Android Chrome / PC Chrome & Edge / iOS Safari guide)
  (function initPwaInstall() {
    const installBtn = document.getElementById('btnInstallApp');
    if (!installBtn) return;
    const isHttp = /^https?:$/.test(window.location.protocol);
    const isStandaloneApp = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      || window.navigator.standalone === true;
    if (!isHttp || isStandaloneApp) return;

    let deferredPrompt = null;
    installBtn.style.display = 'inline-flex';

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.style.display = 'inline-flex';
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      installBtn.style.display = 'none';
      fireworksBurst(3);
      audio.applause();
      toast("🎉 Đã cài xong Minh's Bright Cat thành ứng dụng trên máy!");
    });

    function showInstallGuideModal() {
      showModal(`
        <div class="text-center">
          ${window.MINH_SVG.renderCat(state.cat.breed, state.cat.accessory, 'cheer', 96)}
          <h2 style="margin-top:6px;">📲 Cài Minh's Bright Cat thành App</h2>
          <p class="small muted">Chỉ mất 10 giây — có biểu tượng Mèo Mochi xinh ngay trên màn hình chính, mở mượt cả khi mất mạng!</p>
        </div>
        <div class="stack mt-1" style="gap:10px;">
          <div class="card card-blue" style="padding:12px 14px;">
            <strong>🍎 iPhone / iPad (Safari):</strong><br>
            Chạm nút <strong>Chia sẻ (↑)</strong> → chọn <span class="kw-collo">Thêm vào MH chính</span> → bấm <strong>Thêm</strong>.
          </div>
          <div class="card card-mint" style="padding:12px 14px;">
            <strong>🤖 Android (Chrome):</strong><br>
            Chạm dấu <strong>3 chấm (⋮)</strong> → chọn <span class="kw-key">Cài đặt ứng dụng</span> (hoặc <em>Thêm vào màn hình chính</em>).
          </div>
          <div class="card card-butter" style="padding:12px 14px;">
            <strong>💻 PC / Laptop (Chrome / Edge):</strong><br>
            Bấm biểu tượng <strong>Cài đặt (⊕)</strong> bên phải thanh địa chỉ → chọn <strong>Cài đặt</strong>.
          </div>
        </div>
        <div class="row mt-2" style="justify-content:center;">
          <button class="btn btn-primary" id="installModalCloseBtn">Đã hiểu, cảm ơn Mochi! ✨</button>
        </div>
      `);
      document.getElementById('installModalCloseBtn').onclick = closeModal;
    }

    installBtn.addEventListener('click', async () => {
      audio.click();
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice.catch(() => null);
        if (choice && choice.outcome === 'accepted') {
          installBtn.style.display = 'none';
        }
        deferredPrompt = null;
      } else {
        showInstallGuideModal();
      }
    });
  })();

  /* ---------- Boot ---------- */
  initLeaves();
  ensureTodayQuest();
  renderMain();
  if (!state.settings.seenWelcome) {
    showWelcomeModal();
  }
})();
