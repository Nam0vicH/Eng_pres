(() => {
  "use strict";

  /* =========================================================
     ЕДИНАЯ КОНФИГУРАЦИЯ ШОУ (ШРИФТЫ, ФОНЫ, ТЕКСТЫ, АУДИО)
     ========================================================= */
  const SHOW_CONFIG = {
    heroRevealMs: 3500,
    heroCycleMs: 7000,
    audioFadeSeconds: 1.2,

    backgrounds: [],

    audioFiles: {
      "holiday-bgm": "./public/audio/holiday-bgm.mp3",
      "winter-bgm": "./public/audio/winter-bgm.mp3",
      "beethoven-5": "./public/audio/beethoven-5.mp3",
      "believer-scary": "./public/audio/believer-scary.mp3",
      "sam-brown-stop": "./public/audio/sam-brown-stop.mp3",
      "guess-track-1": "./public/audio/guess-track-1.mp3",
      "guess-track-2": "./public/audio/guess-track-2.mp3",
      "guess-track-3": "./public/audio/guess-track-3.mp3",
      "guess-track-4": "./public/audio/guess-track-4.mp3",
      "we-wish-karaoke": "./public/audio/we-wish-karaoke.mp3",
      "magic-chime": "./public/audio/magic-chime.mp3",
      "sleigh-bells": "./public/audio/sleigh-bells.mp3",
      "fanfare": "./public/audio/fanfare.mp3",
      "drumroll": "./public/audio/drumroll.mp3",
      "applause": "./public/audio/applause.mp3",
      "woman-laugh": "./public/audio/woman-laugh.mp3",
    },

    frenchStory: [
      "Эта мелодия переносит нас на заснеженные улицы предновогоднего Парижа, где в витринах старинных кондитерских зажигаются тёплые огни, а воздух звенит от предчувствия чуда.",
      "Она рассказывает о зимней сказке и тихой, искренней любви, которая согревает сердца даже в самый морозный вечер — о встрече двух людей под падающим снегом, когда одно слово меняет всю зиму.",
    ],

    chinesePoem: [
      "В этих строках звучит древнее приветствие весне — моменту, когда земля пробуждается от долгой зимы, унося с собой все тревоги уходящего года.",
      "Поэт желает дому <span class=\"poem-highlight\">света, удачи и благополучия</span>: каждый рассвет нового цикла приносит свежие силы, открытые дороги и гармонию в сердце.",
    ],

    quizQuestions: [
      {
        q: "В какой стране на Новый год принято съедать ровно 12 виноградин под бой курантов, загадывая по желанию на каждую?",
        answer: "Испания (Las doce uvas de la suerte)",
        hint: "Подсказка для ведущего: средиземноморская страна на западе Европы",
      },
      {
        q: "Как зовут добрую зимнюю волшебницу из русских сказок, которая помогает Деду Морозу на празднике?",
        answer: "Снегурочка",
        hint: "Подсказка для ведущего: внучка Деда Мороза",
      },
      {
        q: "Какое цветущее дерево в Китае символизирует наступление весны и Китайского Нового года?",
        answer: "Цветущая слива (Мэйхуа) и мандариновое дерево",
        hint: "Подсказка для ведущего: символ стойкости и процветания",
      },
      {
        q: "Почему рождественские подарки в Европе традиционно прячут в носки или башмачки у камина?",
        answer: "По легенде о Святом Николае и золотых монетах",
        hint: "Подсказка для ведущего: золотые мешочки упали в сушившиеся чулки",
      },
      {
        q: "Какой цвет считается главным цветом удачи, радости и защиты на Китайский Новый год?",
        answer: "Красный и золотой",
        hint: "Подсказка для ведущего: основные цвета праздничного шёлка",
      },
    ],

    guessTracks: [
      { id: "guess-track-1", num: "01", title: "Jingle Bells", artist: "Рождественская классика" },
      { id: "guess-track-2", num: "02", title: "Last Christmas", artist: "Wham!" },
      { id: "guess-track-3", num: "03", title: "В лесу родилась ёлочка", artist: "Новогодняя песня" },
      { id: "guess-track-4", num: "04", title: "Happy New Year", artist: "ABBA" },
    ],

    karaoke: {
      interludeEndMs: 1850,
      lines: [
        { tag: "Куплет 1", text: "We wish you a Merry Christmas,", durationMs: 2060 },
        { text: "We wish you a Merry Christmas,", durationMs: 2060 },
        { text: "We wish you a Merry Christmas", durationMs: 2060 },
        { text: "And a Happy New Year!", durationMs: 2440 },
        { tag: "Припев", text: "Good tidings we bring", durationMs: 2125 },
        { text: "To you and your kin,", durationMs: 2060 },
        { text: "Good tidings for Christmas", durationMs: 2125 },
        { text: "And a Happy New Year!", durationMs: 2500 },
        { tag: "Куплет 2", text: "Now bring us some figgy pudding,", durationMs: 2060 },
        { text: "Now bring us some figgy pudding,", durationMs: 2060 },
        { text: "Now bring us some figgy pudding", durationMs: 2060 },
        { text: "And bring some right here!", durationMs: 2625 },
      ],
    },
  };

  /* =========================================================
     1. ИНИЦИАЛИЗАЦИЯ ФОНОВ И ТЕКСТОВ ИЗ SHOW_CONFIG
     ========================================================= */
  document.querySelectorAll(".slide-bg[data-bg-slide]").forEach((el) => {
    const idx = Number(el.dataset.bgSlide);
    const custom = SHOW_CONFIG.backgrounds[idx];
    if (custom && custom !== `./assets/bg-${idx + 1}.jpg`) {
      el.style.setProperty("--slide-bg-img", `url("${custom}")`);
    }
  });

  const frenchBodyEl = document.getElementById("french-story-body");
  if (frenchBodyEl) {
    frenchBodyEl.innerHTML = SHOW_CONFIG.frenchStory.map((p) => `<p>${p}</p>`).join("");
  }

  const poemBodyEl = document.getElementById("poem-story-body");
  if (poemBodyEl) {
    poemBodyEl.innerHTML = SHOW_CONFIG.chinesePoem.map((p) => `<p>${p}</p>`).join("");
  }

  const karaokeTrackEl = document.getElementById("karaoke-lyrics");
  if (karaokeTrackEl) {
    SHOW_CONFIG.karaoke.lines.forEach((line, idx) => {
      if (line.tag) {
        const tagEl = document.createElement("div");
        tagEl.className = "lyric-section-tag";
        tagEl.textContent = line.tag;
        karaokeTrackEl.appendChild(tagEl);
      }
      const p = document.createElement("p");
      p.className = "lyric-line future";
      p.dataset.lyricIdx = String(idx);
      p.textContent = line.text;
      karaokeTrackEl.appendChild(p);
    });
  }

  /* =========================================================
     2. НАВИГАЦИЯ, SHOW MODE И BROADCASTCHANNEL
     ========================================================= */
  const urlParams = new URLSearchParams(window.location.search);
  const isControllerWindow = urlParams.get("controller") === "1";
  const isContinuous = document.body.classList.contains("is-continuous");

  if (isControllerWindow) {
    document.body.classList.add("is-controller");
    document.body.classList.remove("show-mode");
  }

  const projectorShell = document.getElementById("projector-shell");
  const stage = document.getElementById("stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const slideIndicator = document.getElementById("slide-indicator");
  const sbSlideName = document.getElementById("sb-slide-name");
  const ctrlCurrentTitle = document.getElementById("ctrl-current-title");
  const ctrlNextTitle = document.getElementById("ctrl-next-title");
  const ctrlHostCue = document.getElementById("ctrl-host-cue");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnToggleStageUi = document.getElementById("btn-toggle-stage-ui");
  const stageUiLabel = document.getElementById("stage-ui-label");
  const btnOpenController = document.getElementById("btn-open-controller");
  const btnHelpModal = document.getElementById("btn-help-modal");
  const btnSbHelp = document.getElementById("btn-sb-help");
  const btnCloseHelp = document.getElementById("btn-close-help");
  const helpModal = document.getElementById("help-modal");
  const btnSbPrevSlide = document.getElementById("btn-sb-prev-slide");
  const btnSbNextSlide = document.getElementById("btn-sb-next-slide");
  const sbContextButtons = document.getElementById("sb-context-buttons");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentSlide = 0;
  let lastGuessTrackIndex = 0;

  const pad2 = (n) => String(n).padStart(2, "0");

  const channel =
    typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("christmas-magic-show") : null;

  function getHostCue() {
    if (currentSlide === 4) {
      const q = SHOW_CONFIG.quizQuestions[quizIndex];
      return q ? `Ответ: ${q.answer}` : "—";
    }
    if (currentSlide === 5) {
      return SHOW_CONFIG.guessTracks.map((t) => `${t.num}: ${t.title}`).join(" · ");
    }
    if (currentSlide === 8) return "Space — старт / пауза караоке";
    return "Space — главное действие слайда";
  }

  function broadcastState(extra = {}) {
    if (!channel || isControllerWindow) return;
    channel.postMessage({
      type: "state-sync",
      slideIndex: currentSlide,
      showMode: document.body.classList.contains("show-mode"),
      quizIndex,
      quizAnswerRevealed,
      activeBgmId: audioEngine?.activeBgmId || null,
      guessRevealed: guessCols.map((c) => c.classList.contains("is-revealed")),
      ...extra,
    });
  }

  function sendCommandToProjector(command) {
    if (!channel) return;
    channel.postMessage({ type: "command", ...command });
  }

  function updateSlideIndicator() {
    const total = slides.length;
    const curTitle = slides[currentSlide]?.dataset.title || `Слайд ${currentSlide + 1}`;
    const nextSlide = slides[currentSlide + 1];
    const nextTitle = nextSlide ? `${pad2(currentSlide + 2)} · ${nextSlide.dataset.title}` : "Финал шоу";

    if (slideIndicator) slideIndicator.textContent = `${pad2(currentSlide + 1)} / ${pad2(total)}`;
    if (sbSlideName) sbSlideName.textContent = `${pad2(currentSlide + 1)}/${pad2(total)} · ${curTitle}`;
    if (ctrlCurrentTitle) ctrlCurrentTitle.textContent = `${pad2(currentSlide + 1)} · ${curTitle}`;
    if (ctrlNextTitle) ctrlNextTitle.textContent = nextTitle;
    if (ctrlHostCue) ctrlHostCue.textContent = getHostCue();
  }

  function triggerSfxFlash(kind) {
    const quizPanel = document.getElementById("quiz-card");
    if (!quizPanel || prefersReducedMotion) return;
    quizPanel.classList.remove("sfx-flash-gold", "sfx-flash-laugh");
    void quizPanel.offsetWidth;
    quizPanel.classList.add(kind === "laugh" ? "sfx-flash-laugh" : "sfx-flash-gold");
  }

  function toggleShowMode(forceState) {
    if (isControllerWindow) {
      sendCommandToProjector({ action: "toggle-show-mode" });
      return;
    }
    const next = typeof forceState === "boolean" ? forceState : !document.body.classList.contains("show-mode");
    document.body.classList.toggle("show-mode", next);
    if (btnToggleStageUi) {
      btnToggleStageUi.setAttribute("aria-pressed", String(!next));
      btnToggleStageUi.classList.toggle("is-active", !next);
    }
    if (stageUiLabel) {
      stageUiLabel.textContent = next ? "Чистый экран (C)" : "Кнопки на сцене (C)";
    }
    broadcastState();
  }

  if (btnToggleStageUi) {
    btnToggleStageUi.addEventListener("click", (e) => {
      e.currentTarget.blur();
      toggleShowMode();
    });
  }

  if (btnOpenController) {
    btnOpenController.addEventListener("click", (e) => {
      e.currentTarget.blur();
      const ctrlUrl = new URL(window.location.href);
      ctrlUrl.searchParams.set("controller", "1");
      window.open(ctrlUrl.toString(), "christmas-magic-controller", "width=1140,height=640");
    });
  }

  function toggleHelpModal(force) {
    if (!helpModal) return;
    const open = typeof force === "boolean" ? force : helpModal.hidden;
    helpModal.hidden = !open;
  }

  if (btnHelpModal) btnHelpModal.addEventListener("click", (e) => { e.currentTarget.blur(); toggleHelpModal(true); });
  if (btnSbHelp) btnSbHelp.addEventListener("click", (e) => { e.currentTarget.blur(); toggleHelpModal(true); });
  if (btnCloseHelp) btnCloseHelp.addEventListener("click", () => toggleHelpModal(false));
  if (helpModal) helpModal.addEventListener("click", (e) => { if (e.target === helpModal) toggleHelpModal(false); });

  const activeRafControllers = [];
  function notifySlideLifecycle() {
    activeRafControllers.forEach((fn) => fn());
  }

  function goToSlide(index, fromRemote = false) {
    if (isControllerWindow && !fromRemote) {
      sendCommandToProjector({ action: "go-slide", index });
      return;
    }
    if (index < 0 || index >= slides.length || index === currentSlide) return;
    currentSlide = index;

    if (isContinuous) {
      slides[currentSlide].scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    } else {
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === currentSlide);
        slide.classList.toggle("is-above", i < currentSlide);
      });
    }

    updateSlideIndicator();
    renderContextControls();
    notifySlideLifecycle();

    if (currentSlide === 0) scheduleHeroCycle();
    else window.clearTimeout(heroTimerId);

    broadcastState();
  }

  if (btnSbPrevSlide) btnSbPrevSlide.addEventListener("click", () => goToSlide(currentSlide - 1));
  if (btnSbNextSlide) btnSbNextSlide.addEventListener("click", () => goToSlide(currentSlide + 1));

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const target = projectorShell || document.documentElement;
      if (target.requestFullscreen) target.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  if (btnFullscreen) {
    btnFullscreen.addEventListener("click", (e) => {
      e.currentTarget.blur();
      toggleFullscreen();
    });
  }

  let wheelCooldown = false;
  if (stage && !isContinuous && !isControllerWindow) {
    stage.addEventListener(
      "wheel",
      (e) => {
        if (wheelCooldown || Math.abs(e.deltaY) < 24) return;
        wheelCooldown = true;
        goToSlide(e.deltaY > 0 ? currentSlide + 1 : currentSlide - 1);
        window.setTimeout(() => { wheelCooldown = false; }, 550);
      },
      { passive: true }
    );
  }

  if (isContinuous && slides.length) {
    slides.forEach((slide) => slide.classList.add("is-active"));
    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          let bestEntry = null;
          for (const entry of entries) {
            if (entry.isIntersecting && (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio)) {
              bestEntry = entry;
            }
          }
          if (bestEntry) {
            const idx = Number(bestEntry.target.dataset.slideIndex);
            if (!Number.isNaN(idx) && idx !== currentSlide) {
              currentSlide = idx;
              updateSlideIndicator();
              renderContextControls();
              notifySlideLifecycle();
            }
          }
        },
        { threshold: [0.35, 0.55, 0.75] }
      );
      slides.forEach((s) => observer.observe(s));
    }
  }

  function isSlideVisible(index) {
    if (isControllerWindow) return false;
    const slide = slides[index];
    if (!slide) return false;
    if (!isContinuous) return currentSlide === index;
    const r = slide.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }

  /* =========================================================
     3. СЛАЙД 1: ТИТУЛЬНАЯ АФИША (4 СЕК ИЛИ SPACE)
     ========================================================= */
  const heroTitle = document.getElementById("hero-title");
  let heroTimerId = null;
  let heroManualOverride = false;

  function setHeroRevealed(revealed) {
    if (!heroTitle) return;
    heroTitle.classList.toggle("is-revealed", revealed);
  }

  function scheduleHeroCycle() {
    if (!heroTitle || prefersReducedMotion || heroManualOverride || isControllerWindow) return;
    window.clearTimeout(heroTimerId);
    const delay = heroTitle.classList.contains("is-revealed")
      ? SHOW_CONFIG.heroCycleMs
      : SHOW_CONFIG.heroRevealMs;
    heroTimerId = window.setTimeout(() => {
      if (currentSlide === 0 && !heroManualOverride) {
        setHeroRevealed(!heroTitle.classList.contains("is-revealed"));
        scheduleHeroCycle();
      }
    }, delay);
  }

  function toggleHeroPhrase() {
    if (!heroTitle) return;
    heroManualOverride = true;
    window.clearTimeout(heroTimerId);
    setHeroRevealed(!heroTitle.classList.contains("is-revealed"));
  }

  const btnHeroToggle = document.getElementById("btn-hero-toggle");
  if (heroTitle) {
    heroTitle.addEventListener("click", toggleHeroPhrase);
    heroTitle.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); toggleHeroPhrase(); }
    });
    scheduleHeroCycle();
  }
  if (btnHeroToggle) {
    btnHeroToggle.addEventListener("click", (e) => {
      e.currentTarget.blur();
      toggleHeroPhrase();
    });
  }

  /* =========================================================
     4. КАНВАСЫ АТМОСФЕРЫ (СНЕГ 2 ПЛАНА, ТУМАН/ИСКРЫ, БЛЁСТКИ)
     ========================================================= */
  const snowCanvas = document.getElementById("snow-canvas");

  function initSnowfall() {
    if (!snowCanvas || !stage || isControllerWindow) return;
    const ctx = snowCanvas.getContext("2d");
    if (!ctx) return;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const flakes = Array.from({ length: 84 }, (_, idx) => createFlake(true, idx < 22 ? "foreground" : "far"));

    function createFlake(randomY = false, forcedPlane = null) {
      const plane = forcedPlane || (Math.random() < 0.26 ? "foreground" : "far");
      const isForeground = plane === "foreground";
      const radius = isForeground ? 5 + Math.random() * 9 : 1.1 + Math.random() * 2;
      return {
        plane,
        radius,
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -radius * 2 - 10,
        speedY: isForeground ? 36 + Math.random() * 24 : 16 + Math.random() * 16,
        driftAmp: isForeground ? 14 + Math.random() * 20 : 6 + Math.random() * 12,
        driftFreq: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        alpha: isForeground ? 0.09 + Math.random() * 0.13 : 0.22 + Math.random() * 0.34,
      };
    }

    function resize() {
      const box = snowCanvas.parentElement || stage;
      const rect = box.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(180, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      snowCanvas.width = Math.round(width * dpr);
      snowCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(snowCanvas.parentElement || stage);
    }

    let lastTime = performance.now();

    function render(now) {
      const hasSnowSlide = isContinuous || currentSlide === 0 || currentSlide === 2 || currentSlide === 8;
      if (document.hidden || !hasSnowSlide) {
        rafId = 0;
        if (!hasSnowSlide) ctx.clearRect(0, 0, width, height);
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;
      const wind = Math.sin(t * 0.14) * 11;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReducedMotion) {
          f.y += f.speedY * dt;
          f.x += (wind * (f.plane === "foreground" ? 1.3 : 0.7) + Math.sin(t * f.driftFreq + f.phase) * f.driftAmp) * dt;
          if (f.y > height + f.radius * 2 + 12) { flakes[i] = createFlake(false, f.plane); continue; }
          if (f.x < -f.radius * 2 - 12) f.x = width + f.radius * 2;
          if (f.x > width + f.radius * 2 + 12) f.x = -f.radius * 2;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 2);
        grad.addColorStop(0, `rgba(255, 250, 240, ${f.alpha})`);
        grad.addColorStop(0.55, `rgba(255, 250, 240, ${f.alpha * 0.35})`);
        grad.addColorStop(1, "rgba(255, 250, 240, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) rafId = requestAnimationFrame(render);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !prefersReducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    });

    activeRafControllers.push(() => {
      const hasSnowSlide = isContinuous || currentSlide === 0 || currentSlide === 2 || currentSlide === 8;
      if (hasSnowSlide && !document.hidden && !prefersReducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    });

    rafId = requestAnimationFrame(render);
  }

  // Слайд 2: 2 слоя тумана + янтарно-зелёные искры
  function initYagaCanvas() {
    const canvas = document.getElementById("yaga-canvas");
    if (!canvas || !stage || isControllerWindow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const mistLayers = [
      ...Array.from({ length: 7 }, (_, i) => ({ x: i / 6 - 0.1, yRatio: 0.62 + (i % 2) * 0.08, rx: 0.28, ry: 0.14, speed: 0.015, alpha: 0.11 })),
      ...Array.from({ length: 7 }, (_, i) => ({ x: i / 6 - 0.15, yRatio: 0.8 + (i % 2) * 0.07, rx: 0.32, ry: 0.16, speed: -0.022, alpha: 0.15 })),
    ];

    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 2.8,
      speedY: 18 + Math.random() * 32,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
      isEmerald: Math.random() < 0.52,
    }));

    function resize() {
      const box = canvas.parentElement || stage;
      const rect = box.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(180, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(canvas.parentElement || stage);

    let lastTime = performance.now();

    function render(now) {
      if (!isSlideVisible(1) || document.hidden) { rafId = 0; ctx.clearRect(0, 0, width, height); return; }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const m of mistLayers) {
        if (!prefersReducedMotion) {
          m.x += m.speed * dt;
          if (m.x > 1.3) m.x = -0.3;
          if (m.x < -0.3) m.x = 1.3;
        }
        const radius = m.rx * width;
        ctx.save();
        ctx.translate(m.x * width, m.yRatio * height);
        ctx.scale(1, m.ry / m.rx);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
        grad.addColorStop(0, `rgba(133, 133, 62, ${m.alpha})`);
        grad.addColorStop(0.55, `rgba(37, 56, 44, ${m.alpha * 0.6})`);
        grad.addColorStop(1, "rgba(24, 38, 30, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const e of embers) {
        if (!prefersReducedMotion) {
          e.y -= (e.speedY / height) * dt;
          e.x += Math.sin(t * 1.1 + e.phase) * 0.01 * dt;
          if (e.y < 0.04) { e.y = 1.03; e.x = Math.random(); }
        }
        const ex = e.x * width;
        const ey = e.y * height;
        const fade = Math.max(0, Math.min(1, e.y * 2));
        const a = e.alpha * fade;
        const rgb = e.isEmerald ? "212, 164, 73" : "247, 201, 72";
        const grad = ctx.createRadialGradient(ex, ey, 0, ex, ey, e.r * 2.4);
        grad.addColorStop(0, `rgba(250, 234, 206, ${a})`);
        grad.addColorStop(0.4, `rgba(${rgb}, ${a * 0.8})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ex, ey, e.r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) rafId = requestAnimationFrame(render);
    }

    const sync = () => {
      if (isSlideVisible(1) && !document.hidden) {
        if (!rafId) { lastTime = performance.now(); rafId = requestAnimationFrame(render); }
      } else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; ctx.clearRect(0, 0, width, height); }
    };
    activeRafControllers.push(sync);
    sync();
  }

  function initScopedSparkles(canvasId, slideIndex, rgbPalette, dir = 1) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !stage || isControllerWindow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 2.8,
      speedY: (16 + Math.random() * 24) * dir,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.28 + Math.random() * 0.56,
      color: rgbPalette[Math.floor(Math.random() * rgbPalette.length)],
    }));

    function resize() {
      const box = canvas.parentElement || stage;
      const rect = box.getBoundingClientRect();
      width = Math.max(160, rect.width);
      height = Math.max(180, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(canvas.parentElement || stage);

    let lastTime = performance.now();

    function render(now) {
      if (!isSlideVisible(slideIndex) || document.hidden) { rafId = 0; ctx.clearRect(0, 0, width, height); return; }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y += (p.speedY / height) * dt;
          p.x += Math.sin(t * 0.8 + p.phase) * 0.01 * dt;
          if (dir > 0 && p.y > 1.04) { p.y = -0.04; p.x = Math.random(); }
          if (dir < 0 && p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
        }
        const px = p.x * width;
        const py = p.y * height;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.2 + p.phase);
        const a = p.alpha * twinkle;
        const [r, g, b] = p.color;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 2.4);
        grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
        grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${a * 0.78})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) rafId = requestAnimationFrame(render);
    }

    const sync = () => {
      if (isSlideVisible(slideIndex) && !document.hidden) {
        if (!rafId) { lastTime = performance.now(); rafId = requestAnimationFrame(render); }
      } else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; ctx.clearRect(0, 0, width, height); }
    };
    activeRafControllers.push(sync);
    sync();
  }

  initSnowfall();
  initYagaCanvas();
  initScopedSparkles("sneg-sparkles-canvas", 2, [[255, 255, 255], [157, 194, 231]], 1);
  initScopedSparkles("karaoke-sparkles-canvas", 8, [[247, 201, 72], [250, 234, 206]], 1);

  /* =========================================================
     5. ЗВУКОВОЙ ДВИЖОК (FADE-IN / FADE-OUT 1.2s)
     ========================================================= */
  const soundboard = document.getElementById("soundboard");
  const soundboardHandle = document.getElementById("soundboard-handle");
  const soundboardLiveDot = document.getElementById("soundboard-live-dot");
  const audioSourceBadge = document.getElementById("audio-source-badge");
  const btnPinSoundboard = document.getElementById("btn-pin-soundboard");
  const btnStopBgm = document.getElementById("btn-stop-bgm");
  const bgmVolumeInput = document.getElementById("bgm-volume");
  const sfxVolumeInput = document.getElementById("sfx-volume");
  const bgmTriggerButtons = Array.from(document.querySelectorAll("[data-bgm], [data-bgm-trigger]"));
  const sfxButtons = Array.from(document.querySelectorAll("[data-sfx]"));

  class MagicSoundEngine {
    constructor() {
      this.ctx = null;
      this.bgmMasterGain = null;
      this.sfxGain = null;
      this.bgmVolume = 0.55;
      this.sfxVolume = 0.85;
      this.activeBgmId = null;
      this.activeHtmlAudio = null;
      this.activeTrackBus = null;
      this.synthLoopTimer = null;
      this.noiseBuffer = null;
      this.fileAvailability = new Map();
      this.htmlFadeRafs = new WeakMap();
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.bgmMasterGain = this.ctx.createGain();
        this.bgmMasterGain.gain.value = this.bgmVolume;
        this.bgmMasterGain.connect(this.ctx.destination);
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxVolume;
        this.sfxGain.connect(this.ctx.destination);
        this.noiseBuffer = this.createNoiseBuffer();
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    createNoiseBuffer() {
      if (!this.ctx) return null;
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      return buffer;
    }

    setBgmVolume(val) {
      this.bgmVolume = Math.max(0, Math.min(1, Number(val)));
      if (this.bgmMasterGain && this.ctx) this.bgmMasterGain.gain.setTargetAtTime(this.bgmVolume, this.ctx.currentTime, 0.04);
      if (this.activeHtmlAudio && !this.htmlFadeRafs.has(this.activeHtmlAudio)) this.activeHtmlAudio.volume = this.bgmVolume;
    }

    setSfxVolume(val) {
      this.sfxVolume = Math.max(0, Math.min(1, Number(val)));
      if (this.sfxGain && this.ctx) this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.03);
    }

    rampHtmlAudioVolume(audioEl, fromVol, toVol, durationMs, onDone) {
      if (!audioEl) return;
      const prevRaf = this.htmlFadeRafs.get(audioEl);
      if (prevRaf) cancelAnimationFrame(prevRaf);
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / Math.max(1, durationMs));
        audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * p));
        if (p < 1) this.htmlFadeRafs.set(audioEl, requestAnimationFrame(step));
        else { this.htmlFadeRafs.delete(audioEl); if (onDone) onDone(); }
      };
      this.htmlFadeRafs.set(audioEl, requestAnimationFrame(step));
    }

    probeAudioElement(src, loop = false) {
      return new Promise((resolve) => {
        const audio = new Audio();
        audio.preload = "auto";
        audio.loop = loop;
        let settled = false;
        const finish = (ok) => {
          if (settled) return;
          settled = true;
          audio.oncanplaythrough = null;
          audio.onerror = null;
          resolve(ok ? audio : null);
        };
        audio.oncanplaythrough = () => finish(true);
        audio.onerror = () => finish(false);
        audio.src = src;
        window.setTimeout(() => finish(false), 320);
      });
    }

    async toggleBgm(trackId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "toggle-bgm", trackId }); return; }
      if (this.activeBgmId === trackId) { this.stopBgm(false, true); return; }
      this.stopBgm(false, true);
      this.activeBgmId = trackId;
      updateAudioUI(trackId, "Загрузка...");

      const src = SHOW_CONFIG.audioFiles[trackId];
      let htmlAudio = null;
      const shouldLoop = trackId !== "we-wish-karaoke";
      if (src && this.fileAvailability.get(trackId) !== false) {
        htmlAudio = await this.probeAudioElement(src, shouldLoop);
        this.fileAvailability.set(trackId, Boolean(htmlAudio));
      }

      if (this.activeBgmId !== trackId) return;

      const fadeMs = Math.round(SHOW_CONFIG.audioFadeSeconds * 1000);
      if (htmlAudio) {
        this.activeHtmlAudio = htmlAudio;
        htmlAudio.volume = 0;
        if (!shouldLoop) htmlAudio.onended = () => { if (this.activeBgmId === trackId) this.stopBgm(true, false); };
        htmlAudio.play().catch(() => {});
        this.rampHtmlAudioVolume(htmlAudio, 0, this.bgmVolume, fadeMs);
        updateAudioUI(trackId, `MP3: ${trackId}.mp3`);
      } else {
        this.startSynthBgm(trackId);
        updateAudioUI(trackId, "Web Audio API");
      }
      broadcastState();
    }

    stopBgm(keepKaraokeFinished = false, smoothFade = true) {
      if (isControllerWindow) { sendCommandToProjector({ action: "stop-bgm" }); return; }
      const wasKaraoke = this.activeBgmId === "we-wish-karaoke";
      this.activeBgmId = null;
      const fadeSec = smoothFade ? SHOW_CONFIG.audioFadeSeconds : 0.08;
      const fadeMs = Math.round(fadeSec * 1000);

      if (this.activeHtmlAudio) {
        const dyingAudio = this.activeHtmlAudio;
        this.activeHtmlAudio = null;
        dyingAudio.onended = null;
        this.rampHtmlAudioVolume(dyingAudio, dyingAudio.volume, 0, fadeMs, () => {
          dyingAudio.pause();
          dyingAudio.currentTime = 0;
        });
      }
      if (this.synthLoopTimer) { window.clearInterval(this.synthLoopTimer); this.synthLoopTimer = null; }
      if (this.activeTrackBus && this.ctx) {
        const dyingBus = this.activeTrackBus;
        this.activeTrackBus = null;
        const now = this.ctx.currentTime;
        try {
          dyingBus.gain.cancelScheduledValues(now);
          dyingBus.gain.setValueAtTime(Math.max(0.0001, dyingBus.gain.value), now);
          dyingBus.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        } catch { /* noop */ }
        window.setTimeout(() => { try { dyingBus.disconnect(); } catch { /* noop */ } }, fadeMs + 80);
      }

      updateAudioUI(null, "Web Audio API", wasKaraoke && keepKaraokeFinished);
      broadcastState();
    }

    async playSfx(sfxId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "play-sfx", sfxId }); return; }
      if (sfxId === "woman-laugh") triggerSfxFlash("laugh");
      else if (sfxId === "magic-chime" || sfxId === "sleigh-bells" || sfxId === "fanfare") triggerSfxFlash("gold");

      const src = SHOW_CONFIG.audioFiles[sfxId];
      let htmlAudio = null;
      if (src && this.fileAvailability.get(sfxId) !== false) {
        htmlAudio = await this.probeAudioElement(src, false);
        this.fileAvailability.set(sfxId, Boolean(htmlAudio));
      }
      if (htmlAudio) {
        htmlAudio.volume = this.sfxVolume;
        htmlAudio.play().catch(() => {});
        setBadgeText(`MP3 SFX: ${sfxId}.mp3`);
        return;
      }
      this.playSynthSfx(sfxId);
      setBadgeText("Web Audio SFX");
    }

    playBellNote(freq, time, duration, volume = 0.22, targetGain = this.bgmMasterGain) {
      if (!this.ctx || !targetGain) return;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, time);
      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.18, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(volume, time + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(targetGain);
      osc.start(time);
      overtone.start(time);
      osc.stop(time + duration + 0.02);
      overtone.stop(time + duration + 0.02);
    }

    playPadChord(freqs, time, duration, volume = 0.06, targetGain = this.bgmMasterGain) {
      if (!this.ctx || !targetGain) return;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, time);
      filter.connect(targetGain);
      freqs.forEach((freq) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(volume, time + 0.45);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        osc.connect(gain);
        gain.connect(filter);
        osc.start(time);
        osc.stop(time + duration + 0.05);
      });
    }

    startSynthBgm(trackId) {
      const ctx = this.ensureContext();
      if (!ctx || !this.bgmMasterGain) return;

      const trackBus = ctx.createGain();
      const nowInit = ctx.currentTime;
      trackBus.gain.setValueAtTime(0.0001, nowInit);
      trackBus.gain.linearRampToValueAtTime(1.0, nowInit + SHOW_CONFIG.audioFadeSeconds);
      trackBus.connect(this.bgmMasterGain);
      this.activeTrackBus = trackBus;

      if (trackId === "holiday-bgm") {
        const melody = [
          [392.0, 0.4], [523.25, 0.4], [523.25, 0.2], [587.33, 0.2], [523.25, 0.2], [493.88, 0.2],
          [440.0, 0.4], [440.0, 0.4], [440.0, 0.4],
          [587.33, 0.4], [587.33, 0.2], [659.25, 0.2], [587.33, 0.2], [523.25, 0.2],
          [493.88, 0.4], [392.0, 0.4], [392.0, 0.4],
          [659.25, 0.4], [659.25, 0.2], [698.46, 0.2], [659.25, 0.2], [587.33, 0.2],
          [523.25, 0.4], [440.0, 0.4], [392.0, 0.2], [392.0, 0.2],
          [440.0, 0.4], [587.33, 0.4], [493.88, 0.4], [523.25, 0.8],
        ];
        const chords = [[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [293.66, 349.23, 440.0], [246.94, 293.66, 392.0], [261.63, 329.63, 392.0], [174.61, 261.63, 349.23], [196.0, 293.66, 392.0], [261.63, 329.63, 392.0]];
        const playPhrase = () => {
          if (this.activeBgmId !== "holiday-bgm") return;
          let offset = 0.08;
          const now = ctx.currentTime;
          melody.forEach(([freq, dur]) => { this.playBellNote(freq, now + offset, dur * 1.45, 0.2, trackBus); offset += dur; });
          chords.forEach((chord, idx) => this.playPadChord(chord, now + idx * 1.25, 1.35, 0.055, trackBus));
        };
        playPhrase();
        this.synthLoopTimer = window.setInterval(playPhrase, 10200);
      } else if (trackId === "beethoven-5") {
        const playOrchestraNote = (freq, time, dur, vol = 0.16) => {
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1600, time);
          filter.frequency.exponentialRampToValueAtTime(650, time + dur);
          filter.connect(trackBus);
          [freq, freq * 0.5].forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = idx === 0 ? "sawtooth" : "triangle";
            osc.frequency.setValueAtTime(f, time);
            g.gain.setValueAtTime(0.0001, time);
            g.gain.linearRampToValueAtTime(idx === 0 ? vol : vol * 0.9, time + 0.025);
            g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
            osc.connect(g);
            g.connect(filter);
            osc.start(time);
            osc.stop(time + dur + 0.04);
          });
        };
        const playFifth = () => {
          if (this.activeBgmId !== "beethoven-5") return;
          const now = ctx.currentTime;
          [
            [392.0, 0.08, 0.17, 0.17], [392.0, 0.28, 0.17, 0.17], [392.0, 0.48, 0.17, 0.17], [311.13, 0.68, 1.15, 0.22],
            [349.23, 2.05, 0.17, 0.17], [349.23, 2.25, 0.17, 0.17], [349.23, 2.45, 0.17, 0.17], [293.66, 2.65, 1.25, 0.22],
            [392.0, 4.15, 0.17, 0.16], [392.0, 4.35, 0.17, 0.16], [392.0, 4.55, 0.17, 0.16], [311.13, 4.75, 0.45, 0.18],
            [415.3, 5.25, 0.17, 0.18], [415.3, 5.45, 0.17, 0.18], [415.3, 5.65, 0.17, 0.18], [392.0, 5.85, 0.95, 0.22],
          ].forEach(([f, off, dur, vol]) => playOrchestraNote(f, now + off, dur, vol));
        };
        playFifth();
        this.synthLoopTimer = window.setInterval(playFifth, 7200);
      } else if (trackId === "believer-scary") {
        const playScaryBeat = () => {
          if (this.activeBgmId !== "believer-scary") return;
          const now = ctx.currentTime;
          const step = 0.48;
          [[116.54, 0], [116.54, 1], [116.54, 2], [92.5, 3], [103.83, 4], [103.83, 5], [87.31, 6], [87.31, 7]].forEach(([freq, beat]) => {
            const t = now + beat * step;
            const osc = ctx.createOscillator();
            const sub = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            osc.type = "sawtooth"; osc.frequency.setValueAtTime(freq, t);
            sub.type = "sine"; sub.frequency.setValueAtTime(freq * 0.5, t);
            filter.type = "lowpass"; filter.frequency.setValueAtTime(520, t); filter.frequency.exponentialRampToValueAtTime(140, t + step * 0.85);
            gain.gain.setValueAtTime(0.001, t); gain.gain.linearRampToValueAtTime(0.24, t + 0.02); gain.gain.exponentialRampToValueAtTime(0.001, t + step * 0.85);
            osc.connect(filter); sub.connect(filter); filter.connect(gain); gain.connect(trackBus);
            osc.start(t); sub.start(t); osc.stop(t + step); sub.stop(t + step);
          });
          [[466.16, 0.0], [554.37, 0.96], [440.0, 1.92], [349.23, 2.88]].forEach(([f, off]) => this.playBellNote(f, now + off, 0.85, 0.11, trackBus));
        };
        playScaryBeat();
        this.synthLoopTimer = window.setInterval(playScaryBeat, 3840);
      } else if (trackId === "sam-brown-stop") {
        const chords = [[164.81, 246.94, 329.63, 392.0], [123.47, 185.0, 246.94, 293.66], [130.81, 196.0, 246.94, 329.63], [123.47, 185.0, 246.94, 311.13]];
        const lead = [[659.25, 0.25, 0.7], [587.33, 1.05, 0.4], [493.88, 1.5, 0.9], [587.33, 2.6, 0.6], [523.25, 3.25, 0.45], [493.88, 3.8, 1.0], [440.0, 5.1, 0.5], [493.88, 5.65, 0.45], [466.16, 6.2, 1.2]];
        const playSoul = () => {
          if (this.activeBgmId !== "sam-brown-stop") return;
          const now = ctx.currentTime;
          chords.forEach((chord, idx) => this.playPadChord(chord, now + idx * 1.9, 2.0, 0.075, trackBus));
          lead.forEach(([f, off, dur]) => this.playBellNote(f, now + off, dur * 1.4, 0.14, trackBus));
        };
        playSoul();
        this.synthLoopTimer = window.setInterval(playSoul, 7600);
      } else if (trackId.startsWith("guess-track-")) {
        const motifs = {
          "guess-track-1": { notes: [[659.25, 0.26], [659.25, 0.26], [659.25, 0.52], [659.25, 0.26], [659.25, 0.26], [659.25, 0.52], [659.25, 0.26], [783.99, 0.26], [523.25, 0.38], [587.33, 0.16], [659.25, 0.85]], loopMs: 4400 },
          "guess-track-2": { notes: [[659.25, 0.42], [659.25, 0.28], [587.33, 0.45], [440.0, 0.28], [659.25, 0.28], [659.25, 0.28], [698.46, 0.28], [587.33, 0.72], [587.33, 0.28], [587.33, 0.28], [659.25, 0.28], [523.25, 0.85]], loopMs: 4800 },
          "guess-track-3": { notes: [[392.0, 0.35], [659.25, 0.35], [659.25, 0.35], [587.33, 0.35], [659.25, 0.35], [523.25, 0.35], [392.0, 0.35], [392.0, 0.35], [392.0, 0.35], [659.25, 0.35], [659.25, 0.35], [698.46, 0.35], [783.99, 0.75]], loopMs: 5200 },
          "guess-track-4": { notes: [[523.25, 0.35], [659.25, 0.35], [783.99, 0.35], [659.25, 0.35], [587.33, 0.35], [698.46, 0.35], [880.0, 0.35], [698.46, 0.35], [523.25, 0.45], [587.33, 0.45], [659.25, 0.9]], loopMs: 4800 },
        };
        const cfg = motifs[trackId] || motifs["guess-track-1"];
        const playMotif = () => {
          if (this.activeBgmId !== trackId) return;
          const now = ctx.currentTime;
          let off = 0.08;
          cfg.notes.forEach(([f, d]) => { this.playBellNote(f, now + off, d * 1.4, 0.2, trackBus); off += d; });
        };
        playMotif();
        this.synthLoopTimer = window.setInterval(playMotif, cfg.loopMs);
      } else if (trackId === "we-wish-karaoke") {
        const melody = [
          [392.0, 0.52], [523.25, 0.52], [523.25, 0.26], [587.33, 0.26], [523.25, 0.26], [493.88, 0.26],
          [440.0, 0.52], [440.0, 0.52], [440.0, 0.52],
          [587.33, 0.52], [587.33, 0.26], [659.25, 0.26], [587.33, 0.26], [523.25, 0.26],
          [493.88, 0.52], [392.0, 0.52], [392.0, 0.52],
          [659.25, 0.52], [659.25, 0.26], [698.46, 0.26], [659.25, 0.26], [587.33, 0.26],
          [523.25, 0.52], [440.0, 0.52], [392.0, 0.26], [392.0, 0.26],
          [440.0, 0.52], [587.33, 0.52], [493.88, 0.52], [523.25, 1.15],
        ];
        const chords = [[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [293.66, 349.23, 440.0], [246.94, 293.66, 392.0], [261.63, 329.63, 392.0], [174.61, 261.63, 349.23], [196.0, 293.66, 392.0], [261.63, 329.63, 392.0]];
        let playsCount = 0;
        const playKaraoke = () => {
          if (this.activeBgmId !== "we-wish-karaoke" || playsCount >= 2) {
            if (this.synthLoopTimer) { window.clearInterval(this.synthLoopTimer); this.synthLoopTimer = null; }
            return;
          }
          playsCount += 1;
          const now = ctx.currentTime;
          let offset = 0.2;
          melody.forEach(([f, d]) => { this.playBellNote(f, now + offset, d * 1.45, 0.22, trackBus); offset += d; });
          chords.forEach((chord, idx) => this.playPadChord(chord, now + 0.15 + idx * 1.65, 1.8, 0.07, trackBus));
        };
        playKaraoke();
        this.synthLoopTimer = window.setInterval(playKaraoke, 13400);
      } else {
        const chords = [[220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63], [196.0, 246.94, 293.66, 392.0], [261.63, 329.63, 392.0, 493.88]];
        const arp = [659.25, 783.99, 987.77, 1046.5, 880.0, 783.99];
        const playAmbient = () => {
          if (this.activeBgmId !== "winter-bgm") return;
          const now = ctx.currentTime;
          chords.forEach((chord, idx) => this.playPadChord(chord, now + idx * 2.2, 2.5, 0.065, trackBus));
          arp.forEach((freq, idx) => this.playBellNote(freq, now + 0.4 + idx * 1.35, 1.5, 0.11, trackBus));
        };
        playAmbient();
        this.synthLoopTimer = window.setInterval(playAmbient, 8800);
      }
    }

    playSynthSfx(sfxId) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (sfxId === "magic-chime") {
        [783.99, 987.77, 1174.66, 1318.51, 1567.98, 1975.53, 2349.32].forEach((freq, i) => {
          this.playBellNote(freq, now + i * 0.065, 1.1, 0.22, this.sfxGain);
        });
      } else if (sfxId === "sleigh-bells") {
        for (let hit = 0; hit < 4; hit++) {
          const t = now + hit * 0.17;
          const src = ctx.createBufferSource();
          src.buffer = this.noiseBuffer;
          const bandpass = ctx.createBiquadFilter();
          bandpass.type = "bandpass"; bandpass.frequency.setValueAtTime(6800, t); bandpass.Q.setValueAtTime(3.2, t);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, t); gain.gain.linearRampToValueAtTime(0.45, t + 0.015); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
          src.connect(bandpass); bandpass.connect(gain); gain.connect(this.sfxGain);
          src.start(t); src.stop(t + 0.16);
          this.playBellNote(2637 + hit * 90, t, 0.18, 0.12, this.sfxGain);
        }
      } else if (sfxId === "fanfare") {
        [
          { freqs: [261.63, 329.63, 392.0], time: 0.0, dur: 0.2 },
          { freqs: [261.63, 329.63, 392.0], time: 0.22, dur: 0.2 },
          { freqs: [293.66, 392.0, 493.88], time: 0.44, dur: 0.22 },
          { freqs: [261.63, 392.0, 523.25, 659.25], time: 0.7, dur: 1.05 },
        ].forEach((step) => {
          const t = now + step.time;
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass"; filter.frequency.setValueAtTime(2200, t); filter.connect(this.sfxGain);
          step.freqs.forEach((f) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sawtooth"; osc.frequency.setValueAtTime(f, t);
            g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + step.dur);
            osc.connect(g); g.connect(filter); osc.start(t); osc.stop(t + step.dur + 0.04);
          });
        });
      } else if (sfxId === "drumroll") {
        let t = now;
        for (let i = 0; i < 20; i++) {
          const gap = 0.095 - i * 0.0028;
          const src = ctx.createBufferSource(); src.buffer = this.noiseBuffer;
          const filter = ctx.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.setValueAtTime(1400 + i * 40, t); filter.Q.setValueAtTime(1.6, t);
          const gain = ctx.createGain(); gain.gain.setValueAtTime(0.14 + (i / 20) * 0.35, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
          src.connect(filter); filter.connect(gain); gain.connect(this.sfxGain); src.start(t); src.stop(t + 0.07);
          t += Math.max(0.035, gap);
        }
        const crash = ctx.createBufferSource(); crash.buffer = this.noiseBuffer;
        const hi = ctx.createBiquadFilter(); hi.type = "highpass"; hi.frequency.setValueAtTime(3200, t);
        const cg = ctx.createGain(); cg.gain.setValueAtTime(0.55, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
        crash.connect(hi); hi.connect(cg); cg.connect(this.sfxGain); crash.start(t); crash.stop(t + 1.15);
      } else if (sfxId === "applause") {
        for (let i = 0; i < 28; i++) {
          const offset = Math.random() * 1.65;
          const t = now + offset;
          const src = ctx.createBufferSource(); src.buffer = this.noiseBuffer;
          const filter = ctx.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.setValueAtTime(950 + Math.random() * 1600, t); filter.Q.setValueAtTime(1.2, t);
          const g = ctx.createGain(); const swell = offset < 0.7 ? offset / 0.7 : 1 - (offset - 0.7) / 1.4;
          g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(Math.max(0.06, swell * 0.22), t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12 + Math.random() * 0.08);
          src.connect(filter); filter.connect(g); g.connect(this.sfxGain); src.start(t); src.stop(t + 0.25);
        }
      } else if (sfxId === "woman-laugh") {
        [580, 540, 500, 455, 420, 385].forEach((pitch, idx) => {
          const t = now + idx * 0.145;
          const osc = ctx.createOscillator();
          const f1 = ctx.createBiquadFilter(); const f2 = ctx.createBiquadFilter(); const gain = ctx.createGain();
          osc.type = "sawtooth"; osc.frequency.setValueAtTime(pitch, t); osc.frequency.exponentialRampToValueAtTime(pitch * 0.84, t + 0.11);
          f1.type = "bandpass"; f1.frequency.setValueAtTime(920, t); f1.Q.setValueAtTime(4.2, t);
          f2.type = "bandpass"; f2.frequency.setValueAtTime(1650, t); f2.Q.setValueAtTime(4.5, t);
          gain.gain.setValueAtTime(0.001, t); gain.gain.linearRampToValueAtTime(0.45 - idx * 0.04, t + 0.02); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          osc.connect(f1); osc.connect(f2); f1.connect(gain); f2.connect(gain); gain.connect(this.sfxGain);
          osc.start(t); osc.stop(t + 0.13);
        });
      }
    }
  }

  const audioEngine = new MagicSoundEngine();

  function setBadgeText(text) {
    if (audioSourceBadge) audioSourceBadge.textContent = text;
  }

  function updateAudioUI(activeTrackId, badgeText, keepKaraokeFinished = false) {
    bgmTriggerButtons.forEach((btn) => {
      const targetId = btn.dataset.bgm || btn.dataset.bgmTrigger;
      const isPlaying = targetId === activeTrackId;
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
    });

    const guessGridEl = document.getElementById("guess-grid");
    if (guessGridEl) {
      guessGridEl.classList.toggle("has-playing", Boolean(activeTrackId && activeTrackId.startsWith("guess-track-")));
    }

    const slideYaga = document.getElementById("slide-2");
    if (slideYaga) {
      slideYaga.classList.toggle("is-audio-active", activeTrackId === "beethoven-5" || activeTrackId === "believer-scary");
    }

    if (soundboardLiveDot) soundboardLiveDot.classList.toggle("is-active", Boolean(activeTrackId));

    const eq = document.getElementById("guess-equalizer");
    if (eq) eq.classList.toggle("is-live", Boolean(activeTrackId));

    if (typeof syncKaraokePlayback === "function") {
      syncKaraokePlayback(activeTrackId === "we-wish-karaoke", keepKaraokeFinished);
    }

    if (badgeText) setBadgeText(badgeText);
  }

  bgmTriggerButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (e.target && e.target.closest("[data-reveal-track]")) return;
      e.currentTarget.blur();
      const trackId = btn.dataset.bgm || btn.dataset.bgmTrigger;
      if (btn.dataset.trackIdx !== undefined) lastGuessTrackIndex = Number(btn.dataset.trackIdx);
      if (trackId) audioEngine.toggleBgm(trackId);
    });
  });

  if (btnStopBgm) btnStopBgm.addEventListener("click", (e) => { e.currentTarget.blur(); audioEngine.stopBgm(false, true); });

  sfxButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.currentTarget.blur();
      const sfxId = btn.dataset.sfx;
      if (sfxId) audioEngine.playSfx(sfxId);
    });
  });

  if (bgmVolumeInput) bgmVolumeInput.addEventListener("input", (e) => audioEngine.setBgmVolume(e.target.value));
  if (sfxVolumeInput) sfxVolumeInput.addEventListener("input", (e) => audioEngine.setSfxVolume(e.target.value));

  /* =========================================================
     6. ВЫЕЗЖАЮЩИЙ ПУЛЬТ И КОНТЕКСТНЫЕ КНОПКИ
     ========================================================= */
  function toggleSoundboard(forceState) {
    if (!soundboard) return;
    const isOpen = typeof forceState === "boolean" ? forceState : !soundboard.classList.contains("is-open");
    soundboard.classList.toggle("is-open", isOpen);
    if (soundboardHandle) soundboardHandle.setAttribute("aria-expanded", String(isOpen));
  }

  if (soundboardHandle) soundboardHandle.addEventListener("click", (e) => { e.currentTarget.blur(); toggleSoundboard(); });
  if (btnPinSoundboard) {
    btnPinSoundboard.addEventListener("click", (e) => {
      e.currentTarget.blur();
      const isPinned = soundboard.classList.toggle("is-pinned");
      btnPinSoundboard.classList.toggle("is-active", isPinned);
      btnPinSoundboard.setAttribute("aria-pressed", String(isPinned));
    });
  }

  /* =========================================================
     7. СЛАЙД 5: ВИКТОРИНА (3 ЗОНЫ, 5 СЕГМЕНТОВ, ЗОЛОТАЯ ПЛАШКА)
     ========================================================= */
  const quizCard = document.getElementById("quiz-card");
  const quizCounter = document.getElementById("quiz-counter");
  const quizSegments = Array.from(document.querySelectorAll("#quiz-segments .quiz-token"));
  const quizQuestionEl = document.getElementById("quiz-question");
  const quizAnswerBar = document.getElementById("quiz-answer-bar");
  const quizAnswerEl = document.getElementById("quiz-answer");
  const quizHintEl = document.getElementById("quiz-hint");
  const quizPrevBtn = document.getElementById("quiz-prev");
  const quizRevealBtn = document.getElementById("quiz-reveal");
  const quizNextBtn = document.getElementById("quiz-next");

  let quizIndex = 0;
  let quizAnswerRevealed = false;

  function renderQuizQuestion() {
    if (!quizQuestionEl || !quizCounter) return;
    const item = SHOW_CONFIG.quizQuestions[quizIndex];
    quizCounter.textContent = `Вопрос ${pad2(quizIndex + 1)} / ${pad2(SHOW_CONFIG.quizQuestions.length)}`;
    quizSegments.forEach((seg, i) => {
      seg.classList.toggle("is-current", i === quizIndex);
      seg.classList.toggle("is-filled", i < quizIndex);
    });
    quizQuestionEl.textContent = item.q;
    if (quizAnswerEl) quizAnswerEl.textContent = `ОТВЕТ: ${item.answer}`;
    if (quizHintEl) quizHintEl.textContent = item.hint;
    if (quizAnswerBar) quizAnswerBar.classList.toggle("is-revealed", quizAnswerRevealed);
    if (ctrlHostCue && currentSlide === 4) ctrlHostCue.textContent = getHostCue();
  }

  quizSegments.forEach((seg) => {
    seg.addEventListener("click", (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      const targetIdx = Number(seg.dataset.quizJump);
      if (Number.isNaN(targetIdx)) return;
      if (isControllerWindow) { sendCommandToProjector({ action: "quiz-jump", index: targetIdx }); return; }
      quizIndex = targetIdx;
      quizAnswerRevealed = false;
      renderQuizQuestion();
      broadcastState();
    });
  });

  function revealQuizAnswer() {
    if (isControllerWindow) { sendCommandToProjector({ action: "quiz-reveal" }); return; }
    quizAnswerRevealed = true;
    if (quizAnswerBar) quizAnswerBar.classList.add("is-revealed");
    broadcastState();
  }

  function stepQuiz(delta) {
    if (isControllerWindow) { sendCommandToProjector({ action: "quiz-step", delta }); return; }
    quizIndex = (quizIndex + delta + SHOW_CONFIG.quizQuestions.length) % SHOW_CONFIG.quizQuestions.length;
    quizAnswerRevealed = false;
    renderQuizQuestion();
    broadcastState();
  }

  function handleQuizAdvance() {
    if (!quizAnswerRevealed) revealQuizAnswer();
    else stepQuiz(1);
  }

  if (quizCard) {
    quizCard.addEventListener("click", handleQuizAdvance);
    quizCard.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); handleQuizAdvance(); } });
  }
  if (quizPrevBtn) quizPrevBtn.addEventListener("click", (e) => { e.currentTarget.blur(); stepQuiz(-1); });
  if (quizRevealBtn) quizRevealBtn.addEventListener("click", (e) => { e.currentTarget.blur(); revealQuizAnswer(); });
  if (quizNextBtn) quizNextBtn.addEventListener("click", (e) => { e.currentTarget.blur(); stepQuiz(1); });
  renderQuizQuestion();

  /* =========================================================
     8. СЛАЙД 6: 4 КОНЦЕРТНЫЕ КОЛОННЫ «УГАДАЙ МЕЛОДИЮ»
     ========================================================= */
  const guessCols = Array.from(document.querySelectorAll(".guess-col"));

  function hydrateGuessCols() {
    guessCols.forEach((col, idx) => {
      const cfg = SHOW_CONFIG.guessTracks[idx];
      if (!cfg) return;
      const titleEl = col.querySelector("[data-song-title]");
      const artistEl = col.querySelector("[data-song-artist]");
      if (titleEl) titleEl.textContent = cfg.title;
      if (artistEl) artistEl.textContent = cfg.artist;
    });
  }

  function revealGuessCol(idx, forceState) {
    if (isControllerWindow) { sendCommandToProjector({ action: "guess-reveal", idx }); return; }
    const col = guessCols[idx];
    if (!col) return;
    const next = typeof forceState === "boolean" ? forceState : !col.classList.contains("is-revealed");
    col.classList.toggle("is-revealed", next);
    broadcastState();
  }

  guessCols.forEach((col, idx) => {
    col.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        lastGuessTrackIndex = idx;
        audioEngine.toggleBgm(col.dataset.bgm);
      }
    });
    col.addEventListener("contextmenu", (e) => { e.preventDefault(); revealGuessCol(idx); });
  });

  document.querySelectorAll("[data-reveal-track]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      revealGuessCol(Number(btn.dataset.revealTrack));
    });
  });

  hydrateGuessCols();

  const eqContainer = document.getElementById("guess-equalizer");
  if (eqContainer) {
    Array.from(eqContainer.children).forEach((bar, idx) => {
      const dur = (0.42 + ((idx * 17) % 36) / 100).toFixed(2);
      const delay = (-((idx * 13) % 70) / 100).toFixed(2);
      bar.style.setProperty("--bar-dur", `${dur}s`);
      bar.style.setProperty("--bar-delay", `${delay}s`);
    });
  }

  /* =========================================================
     9. КОНТЕКСТ В ПУЛЬТЕ И ГОРЯЧИЕ КЛАВИШИ ВЕДУЩЕГО
     ========================================================= */
  function renderContextControls() {
    if (!sbContextButtons) return;
    const actionsBySlide = {
      0: [
        { label: "Сменить фразу (Space)", run: () => (isControllerWindow ? sendCommandToProjector({ action: "slide-primary" }) : toggleHeroPhrase()) },
        { label: "1 · Праздничный фон", bgm: "holiday-bgm" },
        { label: "Колокольчик (B)", sfx: "magic-chime" },
      ],
      1: [
        { label: "1 · Бетховен — 5 Симфония", bgm: "beethoven-5" },
        { label: "2 · Believer (Scary mix)", bgm: "believer-scary" },
        { label: "Смех (L)", sfx: "woman-laugh" },
      ],
      2: [
        { label: "1 · Sam Brown — Stop!", bgm: "sam-brown-stop" },
        { label: "Колокольчик (B)", sfx: "magic-chime" },
      ],
      3: [{ label: "Зимняя сказка", bgm: "winter-bgm" }],
      4: [
        { label: "Ответ (R)", run: revealQuizAnswer },
        { label: "← Назад", run: () => stepQuiz(-1) },
        { label: "Дальше (Space)", run: () => stepQuiz(1), primary: true },
        { label: "Смех (L)", sfx: "woman-laugh" },
      ],
      5: [
        ...SHOW_CONFIG.guessTracks.map((t, i) => ({ label: `${t.num} · ${t.title}`, bgm: t.id })),
        { label: "Раскрыть активный (R)", run: () => revealGuessCol(lastGuessTrackIndex), primary: true },
      ],
      6: [
        { label: "Праздничная тема", bgm: "holiday-bgm" },
        { label: "Фанфары", sfx: "fanfare" },
      ],
      7: [{ label: "Зимняя сказка", bgm: "winter-bgm" }],
      8: [
        { label: "Старт / Пауза караоке (Space)", bgm: "we-wish-karaoke", primary: true },
        { label: "Аплодисменты", sfx: "applause" },
      ],
    };

    const list = actionsBySlide[currentSlide] || [];
    sbContextButtons.innerHTML = "";
    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dock-btn dock-btn--xs${item.primary ? " is-primary" : ""}`;
      btn.textContent = item.label;
      btn.addEventListener("click", (e) => {
        e.currentTarget.blur();
        if (item.bgm) audioEngine.toggleBgm(item.bgm);
        else if (item.sfx) audioEngine.playSfx(item.sfx);
        else if (item.run) item.run();
      });
      sbContextButtons.appendChild(btn);
    });
  }

  function runPrimarySlideAction() {
    if (isControllerWindow) { sendCommandToProjector({ action: "slide-primary" }); return; }
    if (currentSlide === 0) toggleHeroPhrase();
    else if (currentSlide === 1) audioEngine.toggleBgm("beethoven-5");
    else if (currentSlide === 2) audioEngine.toggleBgm("sam-brown-stop");
    else if (currentSlide === 4) handleQuizAdvance();
    else if (currentSlide === 5) audioEngine.toggleBgm(SHOW_CONFIG.guessTracks[lastGuessTrackIndex]?.id || "guess-track-1");
    else if (currentSlide === 8) audioEngine.toggleBgm("we-wish-karaoke");
  }

  function runQuickTrackHotkey(slotIndex) {
    if (isControllerWindow) { sendCommandToProjector({ action: "quick-track", slotIndex }); return; }
    if (currentSlide === 0 && slotIndex === 0) audioEngine.toggleBgm("holiday-bgm");
    else if (currentSlide === 1) {
      if (slotIndex === 0) audioEngine.toggleBgm("beethoven-5");
      if (slotIndex === 1) audioEngine.toggleBgm("believer-scary");
    } else if (currentSlide === 2 && slotIndex === 0) audioEngine.toggleBgm("sam-brown-stop");
    else if (currentSlide === 5 && SHOW_CONFIG.guessTracks[slotIndex]) {
      lastGuessTrackIndex = slotIndex;
      audioEngine.toggleBgm(SHOW_CONFIG.guessTracks[slotIndex].id);
    } else if (currentSlide === 8 && slotIndex === 0) audioEngine.toggleBgm("we-wish-karaoke");
  }

  document.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea") return;

    if (e.code === "Escape" && helpModal && !helpModal.hidden) { toggleHelpModal(false); return; }
    if (e.key === "?" || (e.code === "Slash" && e.shiftKey)) { e.preventDefault(); toggleHelpModal(); return; }

    if (e.code === "ArrowRight" || e.code === "PageDown" || (!isContinuous && e.code === "ArrowDown")) {
      e.preventDefault(); goToSlide(currentSlide + 1);
    } else if (e.code === "ArrowLeft" || e.code === "PageUp" || (!isContinuous && e.code === "ArrowUp")) {
      e.preventDefault(); goToSlide(currentSlide - 1);
    } else if (e.code === "Space" && !isContinuous) {
      e.preventDefault(); runPrimarySlideAction();
    } else if (e.code === "Digit1" || e.code === "Digit2" || e.code === "Digit3" || e.code === "Digit4") {
      e.preventDefault(); runQuickTrackHotkey(Number(e.code.replace("Digit", "")) - 1);
    } else if (e.code === "KeyR") {
      e.preventDefault();
      if (currentSlide === 4) revealQuizAnswer();
      else if (currentSlide === 5) revealGuessCol(lastGuessTrackIndex);
    } else if (e.code === "KeyL") { e.preventDefault(); audioEngine.playSfx("woman-laugh"); }
    else if (e.code === "KeyB") { e.preventDefault(); audioEngine.playSfx("magic-chime"); }
    else if (e.code === "KeyM") { e.preventDefault(); audioEngine.stopBgm(false, true); }
    else if (e.code === "KeyF") { e.preventDefault(); toggleFullscreen(); }
    else if (e.code === "KeyS") { e.preventDefault(); toggleSoundboard(); }
    else if (e.code === "KeyC") { e.preventDefault(); toggleShowMode(); }
  });

  if (channel) {
    channel.addEventListener("message", (event) => {
      const msg = event.data;
      if (!msg) return;
      if (isControllerWindow && msg.type === "state-sync") {
        currentSlide = msg.slideIndex; quizIndex = msg.quizIndex; quizAnswerRevealed = msg.quizAnswerRevealed;
        updateSlideIndicator(); renderContextControls(); updateAudioUI(msg.activeBgmId, null);
      } else if (!isControllerWindow && msg.type === "command") {
        if (msg.action === "go-slide") goToSlide(msg.index, true);
        else if (msg.action === "toggle-bgm") audioEngine.toggleBgm(msg.trackId);
        else if (msg.action === "stop-bgm") audioEngine.stopBgm(false, true);
        else if (msg.action === "play-sfx") audioEngine.playSfx(msg.sfxId);
        else if (msg.action === "toggle-show-mode") toggleShowMode();
        else if (msg.action === "quiz-step") stepQuiz(msg.delta);
        else if (msg.action === "quiz-jump" && typeof msg.index === "number") { quizIndex = msg.index; quizAnswerRevealed = false; renderQuizQuestion(); broadcastState(); }
        else if (msg.action === "quiz-reveal") revealQuizAnswer();
        else if (msg.action === "guess-reveal") revealGuessCol(msg.idx);
        else if (msg.action === "slide-primary") runPrimarySlideAction();
        else if (msg.action === "quick-track") runQuickTrackHotkey(msg.slotIndex);
      } else if (!isControllerWindow && msg.type === "sync-request") broadcastState();
    });
    if (isControllerWindow) channel.postMessage({ type: "sync-request" });
  }

  updateSlideIndicator();
  renderContextControls();

  /* =========================================================
     10. СЛАЙД 7: ЗОЛОТЫЕ САЛЮТЫ И ИСКРЫ (CANVAS)
     ========================================================= */
  const fireworksCanvas = document.getElementById("fireworks-canvas");

  function initFireworks() {
    if (!fireworksCanvas || !stage || isControllerWindow) return;
    const ctx = fireworksCanvas.getContext("2d");
    if (!ctx) return;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const particles = [];
    const palette = [[247, 201, 72], [250, 234, 206], [212, 164, 73]];

    function spawnBurst() {
      const cx = width * (0.16 + Math.random() * 0.68);
      const cy = height * (0.16 + Math.random() * 0.42);
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 44; i++) {
        const angle = (i / 44) * Math.PI * 2 + Math.random() * 0.12;
        const speed = 75 + Math.random() * 155;
        particles.push({ x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1.0, decay: 0.48 + Math.random() * 0.35, r: 1.8 + Math.random() * 2.5, color });
      }
    }

    function resize() {
      const box = fireworksCanvas.parentElement || stage;
      const rect = box.getBoundingClientRect();
      width = Math.max(320, rect.width); height = Math.max(180, rect.height); dpr = Math.min(window.devicePixelRatio || 1, 2);
      fireworksCanvas.width = Math.round(width * dpr); fireworksCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(fireworksCanvas.parentElement || stage);

    let lastTime = performance.now();
    let burstTimer = 0;

    function render(now) {
      if (!isSlideVisible(6) || document.hidden) { rafId = 0; particles.length = 0; ctx.clearRect(0, 0, width, height); return; }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        burstTimer -= dt;
        if (burstTimer <= 0) { spawnBurst(); burstTimer = 0.85 + Math.random() * 0.85; }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 55 * dt; p.vx *= 0.985; p.life -= p.decay * dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        const [r, g, b] = p.color;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(0, p.life)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!prefersReducedMotion) rafId = requestAnimationFrame(render);
    }

    const sync = () => {
      if (isSlideVisible(6) && !document.hidden) {
        if (!rafId) { lastTime = performance.now(); burstTimer = 0.06; rafId = requestAnimationFrame(render); }
      } else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; particles.length = 0; ctx.clearRect(0, 0, width, height); }
    };
    activeRafControllers.push(sync);
    sync();
  }
  initFireworks();

  /* =========================================================
     11. СЛАЙД 9: КАРАОКЕ LIQUID-LYRICS (СРАЗУ ОТКРЫТЫЙ ЭКРАН)
     ========================================================= */
  const slideKaraoke = document.getElementById("slide-9");
  const karaokeViewport = document.getElementById("karaoke-viewport");
  const karaokeTrack = document.getElementById("karaoke-lyrics");
  const karaokeInterlude = document.getElementById("karaoke-interlude");
  const karaokeStateTag = document.getElementById("karaoke-state-tag");
  const interludeDots = Array.from(document.querySelectorAll("#karaoke-interlude .ll-interlude-dot"));
  const lyricLines = Array.from(document.querySelectorAll("#karaoke-lyrics .lyric-line"));

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  };

  const INTERLUDE_END_MS = SHOW_CONFIG.karaoke.interludeEndMs;

  const lyricRecords = (() => {
    let cursorMs = INTERLUDE_END_MS;
    return lyricLines.map((el, index) => {
      const rawText = (el.textContent || "").trim();
      const rawWords = rawText.split(/\s+/).filter(Boolean);
      const duration = SHOW_CONFIG.karaoke.lines[index]?.durationMs || 2150;
      const start = cursorMs;
      const end = start + duration;
      cursorMs = end + 150;

      el.textContent = "";
      const totalChars = rawWords.reduce((sum, w) => sum + Math.max(2, w.length), 0);
      let wordCursor = start;
      const words = rawWords.map((wordText, wIdx) => {
        const span = document.createElement("span");
        span.className = wIdx === rawWords.length - 1 ? "ll-syllable LastWordInLine" : "ll-syllable";
        span.textContent = wordText;
        el.appendChild(span);

        const weight = Math.max(2, wordText.length) / totalChars;
        const wDur = Math.max(180, duration * weight);
        const wStart = wordCursor;
        const wEnd = wIdx === rawWords.length - 1 ? end : wStart + wDur;
        wordCursor = wEnd;

        return { el: span, start: wStart, end: wEnd, state: "idle", fill: -999, glow: 0, lift: 0 };
      });

      return { index, el, start, end, state: "future", words };
    });
  })();

  const KARAOKE_TOTAL_MS = (lyricRecords[lyricRecords.length - 1]?.end || 20000) + 900;
  let karaokeRafId = 0;
  let karaokePlaying = false;
  let karaokeStartPerf = 0;
  let karaokeActiveIdx = -1;

  function centerLyricElement(targetEl) {
    if (!karaokeViewport || !karaokeTrack || !targetEl) return;
    const viewportHeight = karaokeViewport.clientHeight;
    const center = targetEl.offsetTop + targetEl.offsetHeight / 2;
    const targetY = Math.round(viewportHeight * 0.42 - center);
    karaokeTrack.style.setProperty("--karaoke-y", `${targetY}px`);
  }

  function clearWordRecord(word) {
    if (word.state !== "idle") { word.el.classList.remove("singing", "sung", "future"); word.state = "idle"; }
    if (word.fill !== -999) { word.el.style.removeProperty("--syl-progress"); word.fill = -999; }
    if (word.glow !== 0) { word.el.style.removeProperty("--ll-glow"); word.glow = 0; }
    if (word.lift !== 0) { word.el.style.transform = ""; word.lift = 0; }
  }

  function updateInterlude(progressMs) {
    if (!karaokeInterlude) return;
    const active = progressMs >= 0 && progressMs < INTERLUDE_END_MS;
    karaokeInterlude.classList.toggle("active", active);
    if (!active) {
      interludeDots.forEach((dot) => { dot.classList.remove("lit"); dot.style.transform = ""; });
      return;
    }
    const p = clamp01(progressMs / INTERLUDE_END_MS);
    const count = interludeDots.length;
    interludeDots.forEach((dot, i) => {
      const start = i / count; const end = (i + 1) / count;
      dot.classList.toggle("lit", p >= start);
      let lift = 0;
      if (p >= start && p < end && !prefersReducedMotion) lift = Math.sin(((p - start) / (end - start)) * Math.PI) * 7;
      dot.style.transform = lift === 0 ? "" : `translate3d(0, ${(-lift).toFixed(2)}px, 0)`;
    });
  }

  function updateRecordWords(record, progressMs) {
    record.words.forEach((word) => {
      if (progressMs < word.start) {
        if (word.state !== "future") { clearWordRecord(word); word.el.classList.add("future"); word.state = "future"; }
        return;
      }
      if (progressMs >= word.end) {
        if (word.state !== "sung") {
          word.el.classList.remove("singing", "future"); word.el.classList.add("sung"); word.state = "sung";
          word.el.style.removeProperty("--syl-progress"); word.el.style.removeProperty("--ll-glow");
          word.el.style.transform = ""; word.fill = -999; word.glow = 0; word.lift = 0;
        }
        return;
      }
      if (word.state !== "singing") { word.el.classList.remove("sung", "future"); word.el.classList.add("singing"); word.state = "singing"; }
      const wp = clamp01((progressMs - word.start) / Math.max(1, word.end - word.start));
      const fill = Math.round(-20 + 120 * wp);
      if (fill !== word.fill) { word.fill = fill; word.el.style.setProperty("--syl-progress", String(fill)); }
      const glow = Math.round(smoothstep(0, 0.15, wp) * (1 - smoothstep(0.6, 1, wp)) * 50) / 50;
      if (glow !== word.glow) { word.glow = glow; if (glow === 0) word.el.style.removeProperty("--ll-glow"); else word.el.style.setProperty("--ll-glow", String(glow)); }
      if (!prefersReducedMotion) {
        const lift = Math.sin(wp * Math.PI); word.lift = lift;
        word.el.style.transform = `translate3d(0, ${(-4 * lift).toFixed(2)}px, 0) scale(${(1 + 0.016 * lift).toFixed(4)})`;
      }
    });
  }

  function applyKaraokeProgress(progressMs) {
    updateInterlude(progressMs);
    let nextIdx = -1;
    for (let i = 0; i < lyricRecords.length; i++) {
      const rec = lyricRecords[i];
      if (progressMs >= rec.start && progressMs < rec.end) { nextIdx = i; break; }
      if (progressMs >= rec.end && i < lyricRecords.length - 1 && progressMs < lyricRecords[i + 1].start) { nextIdx = i; break; }
    }
    if (progressMs >= lyricRecords[lyricRecords.length - 1].end) nextIdx = lyricRecords.length - 1;

    if (nextIdx !== karaokeActiveIdx) {
      karaokeActiveIdx = nextIdx;
      lyricRecords.forEach((rec, i) => {
        rec.el.classList.remove("active", "past", "future");
        if (i === karaokeActiveIdx) { rec.state = "active"; rec.el.classList.add("active"); }
        else if (karaokeActiveIdx >= 0 ? i < karaokeActiveIdx : progressMs >= rec.end) { rec.state = "past"; rec.el.classList.add("past"); rec.words.forEach(clearWordRecord); }
        else { rec.state = "future"; rec.el.classList.add("future"); rec.words.forEach(clearWordRecord); }
      });
      if (karaokeActiveIdx >= 0) centerLyricElement(lyricRecords[karaokeActiveIdx].el);
      else centerLyricElement(karaokeInterlude);
    }
    if (karaokeActiveIdx >= 0) updateRecordWords(lyricRecords[karaokeActiveIdx], progressMs);
  }

  function karaokeLoop(now) {
    if (!karaokePlaying) return;
    const elapsed = now - karaokeStartPerf;
    if (elapsed >= KARAOKE_TOTAL_MS) {
      applyKaraokeProgress(KARAOKE_TOTAL_MS); karaokePlaying = false; karaokeRafId = 0;
      if (karaokeStateTag) karaokeStateTag.textContent = "ФИНАЛ ЗАВЕРШЁН";
      audioEngine.stopBgm(true, true); return;
    }
    applyKaraokeProgress(elapsed);
    karaokeRafId = window.requestAnimationFrame(karaokeLoop);
  }

  lyricRecords.forEach((rec) => {
    rec.el.addEventListener("click", () => {
      if (!karaokePlaying) return;
      const seekMs = rec.start + Math.min(320, (rec.end - rec.start) * 0.25);
      karaokeStartPerf = performance.now() - seekMs;
      applyKaraokeProgress(seekMs);
    });
  });

  function syncKaraokePlayback(isPlaying, keepKaraokeFinished = false) {
    karaokePlaying = Boolean(isPlaying);
    if (karaokeRafId) { window.cancelAnimationFrame(karaokeRafId); karaokeRafId = 0; }
    if (keepKaraokeFinished) {
      lyricRecords.forEach((rec) => {
        rec.state = "past"; rec.el.classList.remove("active", "future"); rec.el.classList.add("past");
        rec.words.forEach((w) => {
          w.el.classList.remove("singing", "future"); w.el.classList.add("sung"); w.state = "sung";
          w.el.style.removeProperty("--syl-progress"); w.el.style.removeProperty("--ll-glow"); w.el.style.transform = "";
        });
      });
      return;
    }
    if (slideKaraoke) slideKaraoke.classList.toggle("is-started", karaokePlaying);
    if (karaokeStateTag) karaokeStateTag.textContent = karaokePlaying ? "ПОЁМ ВМЕСТЕ" : "ГОТОВО";

    if (karaokePlaying) {
      karaokeActiveIdx = -2;
      karaokeStartPerf = performance.now();
      applyKaraokeProgress(0);
      window.requestAnimationFrame(() => centerLyricElement(karaokeActiveIdx >= 0 ? lyricRecords[karaokeActiveIdx].el : karaokeInterlude));
      karaokeRafId = window.requestAnimationFrame(karaokeLoop);
    } else {
      karaokeActiveIdx = -1;
      if (karaokeTrack) karaokeTrack.style.removeProperty("--karaoke-y");
      lyricRecords.forEach((rec) => { rec.state = "future"; rec.el.classList.remove("active", "past"); rec.el.classList.add("future"); rec.words.forEach(clearWordRecord); });
      updateInterlude(-1);
    }
  }
})();
