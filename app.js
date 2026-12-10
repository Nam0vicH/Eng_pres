(() => {
  "use strict";

  /* =========================================================
     ЕДИНАЯ КОНФИГУРАЦИЯ ШОУ (ШРИФТЫ, ФОНЫ, ТЕКСТЫ, АУДИО)
     ========================================================= */
  const SHOW_CONFIG = {
    heroRevealMs: 3500,
    heroCycleMs: 7000,
    audioFadeSeconds: 1.2,
    guessExcerptMs: 8000,

    backgrounds: [],

    audioFiles: {
      "deck-the-halls-cover": "./public/audio/deck-the-halls-cover.mp3",
      "carol-of-the-bells": "./public/audio/carol-of-the-bells.mp3",
      "sam-brown-stop": "./public/audio/sam-brown-stop.mp3",
      "beethoven-5": "./public/audio/beethoven-5.mp3",
      "ca-narrive-quaux-autres": "./public/audio/ca-narrive-quaux-autres.mp3",
      "guess-track-1": "./public/audio/guess-jingle-bells.mp3",
      "guess-track-2": "./public/audio/guess-we-wish.mp3",
      "guess-track-3": "./public/audio/guess-elochka.mp3",
      "last-christmas": "./public/audio/last-christmas.mp3",
      "dance-battle": "./public/audio/dance-battle.mp3",
    },

    lastChristmas: {
      fadeOutStartSec: 148.2,
      hardEndSec: 150.0,
      lines: [
        { tag: "Припев 1", startSec: 18, endSec: 22, text: "Last Christmas, I gave you my heart" },
        { startSec: 22, endSec: 27, text: "But the very next day, you gave it away" },
        { startSec: 27, endSec: 31, text: "This year, to save me from tears" },
        { startSec: 31, endSec: 36, text: "I'll give it to someone special" },

        { tag: "Припев 2", startSec: 36, endSec: 40, text: "Last Christmas, I gave you my heart" },
        { startSec: 40, endSec: 45, text: "But the very next day, you gave it away", echo: "(you gave it away)" },
        { startSec: 45, endSec: 49, text: "This year, to save me from tears" },
        { startSec: 49, endSec: 54, text: "I'll give it to someone special", echo: "(special)" },

        { tag: "Проигрыш 00:54–01:12 · Куплет", startSec: 72, endSec: 77, text: "Once bitten and twice shy" },
        { startSec: 77, endSec: 81, text: "I keep my distance, but you still catch my eye" },
        { startSec: 81, endSec: 86, text: "Tell me, baby, do you recognize me?" },
        { startSec: 86, endSec: 90.5, text: "Well, it's been a year, it doesn't surprise me" },
        { startSec: 90.5, endSec: 95, text: "«Merry Christmas», I wrapped it up and sent it" },
        { startSec: 95, endSec: 99, text: "With a note saying «I love you», I meant it" },
        { startSec: 99, endSec: 103, text: "Now I know what a fool I've been" },
        { startSec: 103, endSec: 108, text: "But if you kissed me now, I know you'd fool me again" },

        { tag: "Припев 3", startSec: 108, endSec: 112, text: "Last Christmas, I gave you my heart" },
        { startSec: 112, endSec: 117, text: "But the very next day, you gave it away", echo: "(gave it away)" },
        { startSec: 117, endSec: 121, text: "This year, to save me from tears" },
        { startSec: 121, endSec: 126, text: "I'll give it to someone special", echo: "(special)" },

        { tag: "Припев 4 и концовка", startSec: 126, endSec: 130, text: "Last Christmas, I gave you my heart" },
        { startSec: 130, endSec: 135, text: "But the very next day, you gave it away" },
        { startSec: 135, endSec: 139, text: "This year, to save me from tears" },
        { startSec: 139, endSec: 144, text: "I'll give it to someone special", echo: "(special)" },
        { startSec: 144, endSec: 150, text: "Oh… oh, my baby…" },
      ],
    },

    frenchLyrics: [
      "La petite bête\nJouait au jardin\nEt j'avais sa tête\nAu creux de ma main",
      "Un oiseau de plus\nUn oiseau de moins\nTu sais, la différence\nC'est le chagrin",
      "Il n'y a pas eu\nÉcole ce matin\nIl n'y aura plus\nD'enfance au jardin",
      "Un oiseau de plus\nUn oiseau de moins\nTu sais, la différence\nC'est le chagrin",
      "La petite bête\nJouait au jardin\nC'était une fête\nComme tous les matins",
      "Un oiseau de toi\nUn oiseau de moi\nVenait ici manger\nD'un autre pain",
      "Ça n'arrive qu'aux autres\nMais c'était le nôtre\nTu sais, la différence\nC'est le chagrin",
    ],

    frenchTranslation: [
      "Зверёк маленький в саду играл,\nИ его головку я в ладони держал.\nОдной птичкой больше,\nОдной птичкой меньше —\nЗнаешь, вся разница в горе.",
      "Сегодня утром не было школы,\nВ саду больше не будет детства.\nОдной птичкой больше,\nОдной птичкой меньше —\nЗнаешь, вся разница в горе.",
      "Зверёк маленький в саду играл,\nЭто был праздник, как каждое утро.\nПтичка от тебя,\nПтичка от меня\nПрилетала сюда клевать наш хлеб.",
      "Такое случается только с другими,\nНо это случилось с нами.\nЗнаешь, вся разница в горе.",
    ],

    chinesePoem: [
      "В этих строках звучит древнее приветствие весне — моменту, когда земля пробуждается от долгой зимы, унося с собой все тревоги уходящего года.",
      "Поэт желает дому <span class=\"poem-highlight\">света, удачи и благополучия</span>: каждый рассвет нового цикла приносит свежие силы, открытые дороги и гармонию в сердце.",
    ],

    quizQuestions: [
      { q: "What is Santa Claus's favourite colour?" },
      { q: "What do people put on top of a Christmas tree?" },
      { q: "What animals pull Santa's sleigh?" },
      { q: "What do people hang by the fireplace?" },
      { q: "What colour is Santa Claus's suit?" },
      { q: "What do children leave for Santa Claus?" },
      { q: "Where does Ded Moroz live?" },
      { q: "What is the traditional Christmas food?" },
      { q: "What does Santa say when he laughs?" },
    ],

    guessTracks: [
      { id: "guess-track-1", num: "01", title: "Jingle Bells", artist: "Отрывок · 8 сек" },
      { id: "guess-track-2", num: "02", title: "We Wish You a Merry Christmas", artist: "Отрывок · 8 сек" },
      { id: "guess-track-3", num: "03", title: "В лесу родилась елочка", artist: "Отрывок · 8 сек" },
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
    const frHtml = SHOW_CONFIG.frenchLyrics.map((s) => `<p class="letter-stanza">${s}</p>`).join("");
    const ruHtml = SHOW_CONFIG.frenchTranslation.map((s) => `<p class="letter-stanza">${s}</p>`).join("");
    frenchBodyEl.innerHTML =
      `<div class="letter-col letter-col--fr"><div class="letter-col__head">Français · Michel Polnareff</div>${frHtml}</div>` +
      `<div class="letter-col letter-col--ru"><div class="letter-col__head">Перевод на русский</div>${ruHtml}</div>`;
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
    if (currentSlide === 1) return "Space — смена кадра: Дом → Хогвартс → Дом";
    if (currentSlide === 2) return "Space / 3 — Sam Brown — Stop! (Выход Снегурочки)";
    if (currentSlide === 3) return "Space / 4 — Бетховен №5 · R — Свет гаснет";
    if (currentSlide === 4) return "Space / 5 — Ça n'arrive qu'aux autres";
    if (currentSlide === 5) {
      const q = SHOW_CONFIG.quizQuestions[quizIndex];
      return q ? `Вопрос ${quizIndex + 1}/9: ${q.q}` : "Space — следующий вопрос";
    }
    if (currentSlide === 6) {
      return SHOW_CONFIG.guessTracks.map((t) => `${t.num}: ${t.title}`).join(" · ");
    }
    if (currentSlide === 7) return "Space / 6 — Старт / Пауза караоке Last Christmas";
    if (currentSlide === 8) return "Space / 7 — Нарезка Macarena / Jerusalema · R — свет арены";
    if (currentSlide === 11) return "Space — старт / пауза караоке";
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
    const prevSlide = currentSlide;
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

    if (!isControllerWindow && prevSlide !== currentSlide) {
      if (currentSlide === 1) {
        if (typeof setPortalStep === "function") setPortalStep(0);
        if (typeof audioEngine !== "undefined") audioEngine.stopBgm(false, true);
      } else if (currentSlide === 3) {
        if (typeof setYagaLightsOut === "function") setYagaLightsOut(false);
        if (typeof audioEngine !== "undefined") audioEngine.stopBgm(false, true);
      } else if (currentSlide === 0) {
        const revealed = Boolean(heroTitle?.classList.contains("is-revealed"));
        if (typeof audioEngine !== "undefined") {
          if (revealed) audioEngine.stopBgm(false, true);
          else audioEngine.playBgm("deck-the-halls-cover");
        }
      } else if (typeof audioEngine !== "undefined") {
        audioEngine.stopBgm(false, true);
      }
    }

    updateSlideIndicator();
    renderContextControls();
    notifySlideLifecycle();

    if (currentSlide !== 0) window.clearTimeout(heroTimerId);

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
    const wasRevealed = heroTitle.classList.contains("is-revealed");
    heroTitle.classList.toggle("is-revealed", revealed);
    if (!isControllerWindow && currentSlide === 0) {
      if (revealed && !wasRevealed) {
        audioEngine.stopBgm(false, true);
      } else if (!revealed && wasRevealed) {
        audioEngine.playBgm("deck-the-halls-cover");
      }
    }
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
  }
  if (btnHeroToggle) {
    btnHeroToggle.addEventListener("click", (e) => {
      e.currentTarget.blur();
      toggleHeroPhrase();
    });
  }

  /* =========================================================
     3.5 СЛАЙД 2: СЦЕНКА «ДОМ → ХОГВАРТС → ДОМ»
     ========================================================= */
  const PORTAL_SCENES = [
    { num: "01.", title: "Дом", caption: "Уютный дом · Нажмите Space для переноса в Хогвартс" },
    { num: "02.", title: "Хогвартс", caption: "Большой зал Хогвартса · Нажмите Space для возвращения домой" },
    { num: "03.", title: "Дом", caption: "Снова дома · Нажмите → для перехода к Бабе Яге" },
  ];
  const portalFrame = document.getElementById("portal-frame");
  const btnPortalNext = document.getElementById("btn-portal-next");
  const portalStepNum = document.getElementById("portal-step-num");
  const portalHeading = document.getElementById("portal-heading");
  const portalCaption = document.getElementById("portal-caption");
  const portalStepPills = Array.from(document.querySelectorAll("[data-portal-step]"));
  const portalPhotos = Array.from(document.querySelectorAll("[data-portal-img]"));
  let portalStep = 0;

  function setPortalStep(nextStep) {
    const totalSteps = PORTAL_SCENES.length;
    portalStep = ((Number(nextStep) % totalSteps) + totalSteps) % totalSteps;
    const info = PORTAL_SCENES[portalStep];
    if (portalStepNum) portalStepNum.textContent = info.num;
    if (portalHeading) portalHeading.textContent = info.title;
    if (portalCaption) portalCaption.textContent = info.caption;
    portalStepPills.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.portalStep) === portalStep);
    });
    portalPhotos.forEach((img) => {
      img.classList.toggle("is-visible", Number(img.dataset.portalImg) === portalStep);
    });
    if (currentSlide === 1) {
      renderContextControls();
      broadcastState();
    }
  }

  if (portalFrame) {
    portalFrame.addEventListener("click", () => setPortalStep(portalStep + 1));
    portalFrame.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); setPortalStep(portalStep + 1); }
    });
  }
  if (btnPortalNext) {
    btnPortalNext.addEventListener("click", (e) => {
      e.currentTarget.blur();
      setPortalStep(portalStep + 1);
    });
  }
  portalStepPills.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.currentTarget.blur();
      setPortalStep(Number(btn.dataset.portalStep));
    });
  });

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
      const hasSnowSlide = isContinuous || currentSlide === 0 || currentSlide === 2 || currentSlide === 7 || currentSlide === 11;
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
      const hasSnowSlide = isContinuous || currentSlide === 0 || currentSlide === 2 || currentSlide === 7 || currentSlide === 11;
      if (hasSnowSlide && !document.hidden && !prefersReducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    });

    rafId = requestAnimationFrame(render);
  }

  // Слайд 4 (Баба Яга): свет гаснет + Бетховен №5
  const slideYagaEl = document.getElementById("slide-2");
  const btnYagaBlackout = document.getElementById("btn-yaga-blackout");
  let yagaLightsOut = false;

  function setYagaLightsOut(forceState) {
    yagaLightsOut = typeof forceState === "boolean" ? forceState : !yagaLightsOut;
    if (slideYagaEl) slideYagaEl.classList.toggle("is-lights-out", yagaLightsOut);
    if (btnYagaBlackout) btnYagaBlackout.classList.toggle("is-playing", yagaLightsOut);
    if (currentSlide === 3) {
      renderContextControls();
      broadcastState();
    }
  }

  if (btnYagaBlackout) {
    btnYagaBlackout.addEventListener("click", (e) => {
      e.currentTarget.blur();
      setYagaLightsOut();
    });
  }

  // Слайд 3: 2 слоя тумана + янтарно-зелёные искры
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
      if (!isSlideVisible(3) || document.hidden) { rafId = 0; ctx.clearRect(0, 0, width, height); return; }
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
      if (isSlideVisible(3) && !document.hidden) {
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
  initScopedSparkles("lx-sparkles-canvas", 7, [[247, 201, 72], [250, 234, 206]], 1);
  initScopedSparkles("battle-sparkles-canvas", 8, [[247, 201, 72], [196, 54, 72], [66, 183, 149]], 1);
  initScopedSparkles("karaoke-sparkles-canvas", 11, [[247, 201, 72], [250, 234, 206]], 1);

  /* =========================================================

     5. ЗВУКОВОЙ ДВИЖОК (MP3 + FADE-IN / FADE-OUT 1.2s)

     ========================================================= */

  const soundboard = document.getElementById("soundboard");

  const soundboardHandle = document.getElementById("soundboard-handle");

  const soundboardLiveDot = document.getElementById("soundboard-live-dot");

  const audioSourceBadge = document.getElementById("audio-source-badge");

  const btnPinSoundboard = document.getElementById("btn-pin-soundboard");

  const btnStopBgm = document.getElementById("btn-stop-bgm");

  const bgmVolumeInput = document.getElementById("bgm-volume");

  const bgmTriggerButtons = Array.from(document.querySelectorAll("[data-bgm], [data-bgm-trigger]"));



  class MagicSoundEngine {

    constructor() {

      this.bgmVolume = 0.55;

      this.activeBgmId = null;

      this.activeHtmlAudio = null;

      this.audioCache = new Map();
      this.excerptTimer = null;

      this.htmlFadeRafs = new WeakMap();

      this.pendingAutoplayUnlock = null;



      const unlockPending = (e) => {

        const pending = this.pendingAutoplayUnlock;

        if (!pending) return;

        if (this.activeBgmId !== pending.trackId || this.activeHtmlAudio !== pending.audio) {

          this.pendingAutoplayUnlock = null;

          return;

        }

        if (e?.code === "Space" && currentSlide === 0) return;

        pending.audio.play().then(() => {

          this.pendingAutoplayUnlock = null;

          this.rampHtmlAudioVolume(pending.audio, pending.audio.volume, this.bgmVolume, Math.round(SHOW_CONFIG.audioFadeSeconds * 1000));

          updateAudioUI(pending.trackId, `MP3: ${pending.trackId}.mp3`);

          broadcastState();

        }).catch(() => {});

      };

      document.addEventListener("pointerdown", unlockPending, { passive: true });

      document.addEventListener("keydown", unlockPending, { passive: true });

    }



    setBgmVolume(val) {

      this.bgmVolume = Math.max(0, Math.min(1, Number(val)));

      if (this.activeHtmlAudio && !this.htmlFadeRafs.has(this.activeHtmlAudio)) {

        this.activeHtmlAudio.volume = this.bgmVolume;

      }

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



    toggleBgm(trackId) {

      if (isControllerWindow) { sendCommandToProjector({ action: "toggle-bgm", trackId }); return; }

      if (this.activeBgmId === trackId) { this.stopBgm(false, true); return; }

      return this.playBgm(trackId);

    }



    playBgm(trackId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "play-bgm", trackId }); return; }
      const src = SHOW_CONFIG.audioFiles[trackId];
      if (!src) {
        this.stopBgm(false, true);
        return;
      }
      if (this.activeBgmId === trackId) return;

      let htmlAudio = this.audioCache.get(trackId);
      const isExcerpt = trackId.startsWith("guess-track-");
      const isOneShot = isExcerpt || trackId === "last-christmas" || trackId === "dance-battle";
      if (!htmlAudio) {
        htmlAudio = new Audio();
        htmlAudio.preload = "auto";
        htmlAudio.loop = !isOneShot;
        htmlAudio.src = src;
        if (trackId === "dance-battle") {
          htmlAudio.onended = () => {
            if (this.activeBgmId === "dance-battle") this.stopBgm(false, false);
          };
        }
        this.audioCache.set(trackId, htmlAudio);
      }

      if (this.activeHtmlAudio && this.activeHtmlAudio !== htmlAudio) {
        this.stopBgm(false, true);
      } else {
        if (this.excerptTimer) { window.clearTimeout(this.excerptTimer); this.excerptTimer = null; }
        const dyingRaf = this.htmlFadeRafs.get(htmlAudio);
        if (dyingRaf) {
          cancelAnimationFrame(dyingRaf);
          this.htmlFadeRafs.delete(htmlAudio);
        }
      }

      this.activeBgmId = trackId;
      this.activeHtmlAudio = htmlAudio;
      const fadeMs = trackId === "last-christmas" ? 350 : Math.round(SHOW_CONFIG.audioFadeSeconds * 1000);
      if (isExcerpt || (htmlAudio.paused && trackId !== "last-christmas") || htmlAudio.currentTime >= (SHOW_CONFIG.lastChristmas?.hardEndSec || 150) - 0.5) {
        htmlAudio.currentTime = 0;
      }
      if (htmlAudio.paused) htmlAudio.volume = 0;
      updateAudioUI(trackId, "Загрузка MP3...");

      const scheduleExcerptStop = () => {
        if (this.excerptTimer) { window.clearTimeout(this.excerptTimer); this.excerptTimer = null; }
        if (isExcerpt) {
          this.excerptTimer = window.setTimeout(() => {
            if (this.activeBgmId === trackId) this.stopBgm(false, true);
          }, SHOW_CONFIG.guessExcerptMs);
        }
      };

      htmlAudio.onerror = () => {
        if (this.activeHtmlAudio === htmlAudio) this.activeHtmlAudio = null;
        if (this.activeBgmId === trackId) {
          this.activeBgmId = null;
          updateAudioUI(null, "Файл не найден");
          broadcastState();
        }
      };

      const playPromise = htmlAudio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(() => {
          if (this.activeBgmId !== trackId || this.activeHtmlAudio !== htmlAudio) return;
          this.pendingAutoplayUnlock = null;
          this.rampHtmlAudioVolume(htmlAudio, htmlAudio.volume, this.bgmVolume, fadeMs);
          scheduleExcerptStop();
          updateAudioUI(trackId, isExcerpt ? `Отрывок (8с): ${trackId}.mp3` : `MP3: ${trackId}.mp3`);
          if (trackId === "last-christmas" && typeof syncLastChristmasLoop === "function") syncLastChristmasLoop(true);
          broadcastState();
        }).catch((err) => {
          if (err && err.name === "NotAllowedError") {
            this.pendingAutoplayUnlock = { trackId, audio: htmlAudio };
            updateAudioUI(trackId, "Кликните для звука");
            broadcastState();
          } else {
            htmlAudio.onerror?.();
          }
        });
      } else {
        this.rampHtmlAudioVolume(htmlAudio, htmlAudio.volume, this.bgmVolume, fadeMs);
        scheduleExcerptStop();
        updateAudioUI(trackId, isExcerpt ? `Отрывок (8с): ${trackId}.mp3` : `MP3: ${trackId}.mp3`);
        if (trackId === "last-christmas" && typeof syncLastChristmasLoop === "function") syncLastChristmasLoop(true);
      }
      broadcastState();
    }

    pauseBgm(trackId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "pause-bgm", trackId }); return; }
      if (this.activeBgmId !== trackId || !this.activeHtmlAudio) return;
      const htmlAudio = this.activeHtmlAudio;
      this.activeBgmId = null;
      const dyingRaf = this.htmlFadeRafs.get(htmlAudio);
      if (dyingRaf) { cancelAnimationFrame(dyingRaf); this.htmlFadeRafs.delete(htmlAudio); }
      htmlAudio.pause();
      if (trackId === "last-christmas" && typeof syncLastChristmasLoop === "function") syncLastChristmasLoop(false);
      updateAudioUI(null, "MP3: Пауза");
      broadcastState();
    }

    toggleBgm(trackId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "toggle-bgm", trackId }); return; }
      if (this.activeBgmId === trackId) {
        if (trackId === "last-christmas") { this.pauseBgm(trackId); return; }
        this.stopBgm(false, true);
        return;
      }
      return this.playBgm(trackId);
    }

    stopBgm(_unused = false, smoothFade = true) {
      if (isControllerWindow) { sendCommandToProjector({ action: "stop-bgm" }); return; }
      if (this.excerptTimer) { window.clearTimeout(this.excerptTimer); this.excerptTimer = null; }
      this.pendingAutoplayUnlock = null;
      const wasLx = this.activeBgmId === "last-christmas";
      this.activeBgmId = null;
      const fadeSec = smoothFade ? SHOW_CONFIG.audioFadeSeconds : 0.08;
      const fadeMs = Math.round(fadeSec * 1000);

      if (this.activeHtmlAudio) {
        const dyingAudio = this.activeHtmlAudio;
        this.activeHtmlAudio = null;
        this.rampHtmlAudioVolume(dyingAudio, dyingAudio.volume, 0, fadeMs, () => {
          dyingAudio.pause();
          dyingAudio.currentTime = 0;
        });
      }

      if (wasLx && typeof resetLastChristmasUi === "function") resetLastChristmasUi();
      updateAudioUI(null, "MP3: Стоп");
      broadcastState();
    }
  }

  const audioEngine = new MagicSoundEngine();



  function setBadgeText(text) {

    if (audioSourceBadge) audioSourceBadge.textContent = text;

  }



  function updateAudioUI(activeTrackId, badgeText) {

    bgmTriggerButtons.forEach((btn) => {

      const targetId = btn.dataset.bgm || btn.dataset.bgmTrigger;

      const isPlaying = targetId === activeTrackId;

      btn.classList.toggle("is-playing", isPlaying);

      btn.setAttribute("aria-pressed", String(isPlaying));

    });



    if (soundboardLiveDot) soundboardLiveDot.classList.toggle("is-active", Boolean(activeTrackId));



    const eq = document.getElementById("guess-equalizer");

    if (eq) eq.classList.toggle("is-live", Boolean(activeTrackId));

    const slideBattleEl = document.getElementById("slide-dance-battle");
    if (slideBattleEl) slideBattleEl.classList.toggle("is-battle-live", activeTrackId === "dance-battle");

    if (badgeText) setBadgeText(badgeText);

  }



  bgmTriggerButtons.forEach((btn) => {

    btn.addEventListener("click", (e) => {

      if (e.target && e.target.closest("[data-reveal-track]")) return;

      e.currentTarget.blur();

      const trackId = btn.dataset.bgm || btn.dataset.bgmTrigger;

      if (btn.dataset.trackIdx !== undefined) lastGuessTrackIndex = Number(btn.dataset.trackIdx);

      if (trackId && SHOW_CONFIG.audioFiles[trackId]) audioEngine.toggleBgm(trackId);

    });

  });



  if (btnStopBgm) btnStopBgm.addEventListener("click", (e) => { e.currentTarget.blur(); audioEngine.stopBgm(false, true); });



  const btnKaraokeToggle = document.getElementById("btn-karaoke-toggle");

  if (btnKaraokeToggle) {

    btnKaraokeToggle.addEventListener("click", (e) => {

      e.currentTarget.blur();

      if (typeof syncKaraokePlayback === "function") syncKaraokePlayback(!karaokePlaying);

    });

  }



  if (bgmVolumeInput) bgmVolumeInput.addEventListener("input", (e) => audioEngine.setBgmVolume(e.target.value));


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
    if (ctrlHostCue && currentSlide === 5) ctrlHostCue.textContent = getHostCue();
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
    stepQuiz(1);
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

  // Слайд 9: Dance Battle (Macarena / Jerusalema)
  const battleSlideEl = document.getElementById("slide-dance-battle");
  const battleBarsWrap = document.getElementById("battle-visualizer");
  let battleSideMode = "mix"; // "mix" | "warm" | "cool"

  if (battleBarsWrap) {
    Array.from(battleBarsWrap.querySelectorAll(".bv-bar")).forEach((bar, idx) => {
      const dur = (0.34 + ((idx * 13) % 32) / 100).toFixed(2);
      const delay = (-((idx * 17) % 65) / 100).toFixed(2);
      bar.style.setProperty("--bar-dur", `${dur}s`);
      bar.style.setProperty("--bar-delay", `${delay}s`);
    });
  }

  function setBattleSideMode(mode) {
    battleSideMode = mode;
    if (!battleSlideEl) return;
    battleSlideEl.classList.toggle("is-battle-warm", mode === "warm");
    battleSlideEl.classList.toggle("is-battle-cool", mode === "cool");
    if (currentSlide === 8) renderContextControls();
  }

  function cycleBattleSideMode() {
    const order = ["mix", "warm", "cool"];
    const next = order[(order.indexOf(battleSideMode) + 1) % order.length];
    setBattleSideMode(next);
  }

  /* =========================================================
     9. КОНТЕКСТ В ПУЛЬТЕ И ГОРЯЧИЕ КЛАВИШИ ВЕДУЩЕГО
     ========================================================= */
  function renderContextControls() {
    if (!sbContextButtons) return;
    const actionsBySlide = {
      0: [
        { label: "Сменить фразу (Space)", run: () => (isControllerWindow ? sendCommandToProjector({ action: "slide-primary" }) : toggleHeroPhrase()), primary: true },
        { label: "Deck The Halls (Cover)", bgm: "deck-the-halls-cover" },
      ],
      1: [
        { label: "След. кадр (Space)", run: () => (isControllerWindow ? sendCommandToProjector({ action: "slide-primary" }) : setPortalStep(portalStep + 1)), primary: true },
        { label: "1 · Дом", active: portalStep === 0, run: () => (isControllerWindow ? sendCommandToProjector({ action: "portal-step", step: 0 }) : setPortalStep(0)) },
        { label: "2 · Хогвартс", active: portalStep === 1, run: () => (isControllerWindow ? sendCommandToProjector({ action: "portal-step", step: 1 }) : setPortalStep(1)) },
        { label: "3 · Дом", active: portalStep === 2, run: () => (isControllerWindow ? sendCommandToProjector({ action: "portal-step", step: 2 }) : setPortalStep(2)) },
        { label: "Carol of the Bells", bgm: "carol-of-the-bells" },
      ],
      2: [
        { label: "Sam Brown — Stop! (Space)", bgm: "sam-brown-stop", primary: true },
      ],
      3: [
        { label: "Бетховен — Симфония №5 (Space)", bgm: "beethoven-5", primary: true },
        { label: yagaLightsOut ? "Вернуть свет (R)" : "Свет гаснет (R)", active: yagaLightsOut, run: () => (isControllerWindow ? sendCommandToProjector({ action: "yaga-lights" }) : setYagaLightsOut()) },
      ],
      4: [
        { label: "Ça n'arrive qu'aux autres (Space)", bgm: "ca-narrive-quaux-autres", primary: true },
      ],
      5: [
        { label: "← Назад", run: () => stepQuiz(-1) },
        { label: "Дальше (Space)", run: () => stepQuiz(1), primary: true },
      ],
      6: [
        ...SHOW_CONFIG.guessTracks.map((t) => ({ label: `${t.num} · ${t.title}`, bgm: t.id })),
        { label: "Раскрыть активный (R)", run: () => revealGuessCol(lastGuessTrackIndex), primary: true },
      ],
      7: [
        { label: "Старт / Пауза Last Christmas (Space)", bgm: "last-christmas", primary: true },
        { label: "↺ Сначала", run: () => { if (typeof restartLastChristmas === "function") restartLastChristmas(); } },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      8: [
        { label: "▶ / ■ Старт баттла (Space)", bgm: "dance-battle", primary: true },
        { label: "Свет: Оба", active: battleSideMode === "mix", run: () => setBattleSideMode("mix") },
        { label: "Macarena (Красный)", active: battleSideMode === "warm", run: () => setBattleSideMode("warm") },
        { label: "Jerusalema (Бирюза)", active: battleSideMode === "cool", run: () => setBattleSideMode("cool") },
      ],
      11: [
        { label: "Старт / Пауза караоке (Space)", run: () => syncKaraokePlayback(!karaokePlaying), primary: true },
      ],
    };

    const list = actionsBySlide[currentSlide] || [];
    if (sbContextButtons.parentElement) sbContextButtons.parentElement.hidden = list.length === 0;
    sbContextButtons.innerHTML = "";
    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dock-btn dock-btn--xs${item.primary ? " is-primary" : ""}${item.active ? " is-playing" : ""}`;
      btn.textContent = item.label;
      btn.addEventListener("click", (e) => {
        e.currentTarget.blur();
        if (item.bgm) audioEngine.toggleBgm(item.bgm);
        else if (item.run) item.run();
      });
      sbContextButtons.appendChild(btn);
    });
  }

  function runPrimarySlideAction() {
    if (isControllerWindow) { sendCommandToProjector({ action: "slide-primary" }); return; }
    if (currentSlide === 0) toggleHeroPhrase();
    else if (currentSlide === 1) setPortalStep(portalStep + 1);
    else if (currentSlide === 2) audioEngine.toggleBgm("sam-brown-stop");
    else if (currentSlide === 3) audioEngine.toggleBgm("beethoven-5");
    else if (currentSlide === 4) audioEngine.toggleBgm("ca-narrive-quaux-autres");
    else if (currentSlide === 5) handleQuizAdvance();
    else if (currentSlide === 6) audioEngine.toggleBgm(SHOW_CONFIG.guessTracks[lastGuessTrackIndex]?.id || "guess-track-1");
    else if (currentSlide === 7) audioEngine.toggleBgm("last-christmas");
    else if (currentSlide === 8) audioEngine.toggleBgm("dance-battle");
    else if (currentSlide === 11) syncKaraokePlayback(!karaokePlaying);
  }

  function runQuickTrackHotkey(slotIndex) {
    if (isControllerWindow) { sendCommandToProjector({ action: "quick-track", slotIndex }); return; }
    if (currentSlide === 6 && SHOW_CONFIG.guessTracks[slotIndex]) {
      lastGuessTrackIndex = slotIndex;
      audioEngine.toggleBgm(SHOW_CONFIG.guessTracks[slotIndex].id);
      return;
    }
    if (slotIndex === 0) audioEngine.toggleBgm("deck-the-halls-cover");
    else if (slotIndex === 1) audioEngine.toggleBgm("carol-of-the-bells");
    else if (slotIndex === 2) audioEngine.toggleBgm("sam-brown-stop");
    else if (slotIndex === 3) audioEngine.toggleBgm("beethoven-5");
    else if (slotIndex === 4) audioEngine.toggleBgm("ca-narrive-quaux-autres");
    else if (slotIndex === 5) audioEngine.toggleBgm("last-christmas");
    else if (slotIndex === 6) audioEngine.toggleBgm("dance-battle");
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
    } else if (e.code === "Digit1" || e.code === "Digit2" || e.code === "Digit3" || e.code === "Digit4" || e.code === "Digit5" || e.code === "Digit6" || e.code === "Digit7") {
      e.preventDefault(); runQuickTrackHotkey(Number(e.code.replace("Digit", "")) - 1);
    } else if (e.code === "KeyR") {
      e.preventDefault();
      if (currentSlide === 3) setYagaLightsOut();
      else if (currentSlide === 6) revealGuessCol(lastGuessTrackIndex);
      else if (currentSlide === 8) cycleBattleSideMode();
    } else if (e.code === "KeyM") { e.preventDefault(); audioEngine.stopBgm(false, true); }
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
        else if (msg.action === "play-bgm") audioEngine.playBgm(msg.trackId);
        else if (msg.action === "portal-step") setPortalStep(msg.step);
        else if (msg.action === "yaga-lights") setYagaLightsOut();
        else if (msg.action === "pause-bgm") audioEngine.pauseBgm(msg.trackId);
        else if (msg.action === "stop-bgm") audioEngine.stopBgm(false, true);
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
      if (!isSlideVisible(9) || document.hidden) { rafId = 0; particles.length = 0; ctx.clearRect(0, 0, width, height); return; }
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
      if (isSlideVisible(9) && !document.hidden) {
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
    if (karaokeViewport.scrollTop !== 0) karaokeViewport.scrollTop = 0;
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

  /* =========================================================
     11.5 СЛАЙД 8: КАРАОКЕ LAST CHRISTMAS (СИНХРОННО С MP3)
     ========================================================= */
  const slideLx = document.getElementById("slide-last-christmas");
  const lxViewport = document.getElementById("lx-viewport");
  const lxTrack = document.getElementById("lx-lyrics");
  const lxInterlude = document.getElementById("lx-interlude");
  const lxStateTag = document.getElementById("lx-state-tag");
  const lxCuePill = document.getElementById("lx-cue-pill");
  const lxDots = lxInterlude ? Array.from(lxInterlude.querySelectorAll(".ll-interlude-dot")) : [];

  const lxRecords = [];
  if (lxTrack) {
    SHOW_CONFIG.lastChristmas.lines.forEach((cfg, index) => {
      if (cfg.tag) {
        const tagEl = document.createElement("div");
        tagEl.className = "lyric-section-tag";
        tagEl.textContent = cfg.tag;
        lxTrack.appendChild(tagEl);
      }
      const p = document.createElement("p");
      p.className = "lyric-line future";
      p.dataset.lyricIdx = String(index);

      const rawWords = cfg.text.split(/\s+/).filter(Boolean);
      const start = cfg.startSec * 1000;
      const end = cfg.endSec * 1000;
      const duration = Math.max(400, end - start);
      const totalChars = rawWords.reduce((s, w) => s + Math.max(2, w.length), 0);
      let wCursor = start;
      const words = rawWords.map((wordText, wIdx) => {
        const span = document.createElement("span");
        span.className = wIdx === rawWords.length - 1 ? "ll-syllable LastWordInLine" : "ll-syllable";
        span.textContent = wordText;
        p.appendChild(span);

        const weight = Math.max(2, wordText.length) / totalChars;
        const wDur = Math.max(180, duration * weight);
        const wStart = wCursor;
        const wEnd = wIdx === rawWords.length - 1 ? end : wStart + wDur;
        wCursor = wEnd;
        return { el: span, start: wStart, end: wEnd, state: "idle", fill: -999, glow: 0, lift: 0 };
      });

      if (cfg.echo) {
        const echoSpan = document.createElement("span");
        echoSpan.className = "lyric-echo";
        echoSpan.textContent = cfg.echo;
        p.appendChild(echoSpan);
      }

      lxTrack.appendChild(p);
      lxRecords.push({ index, el: p, start, end, state: "future", words });
    });
  }

  let lxRafId = 0;
  let lxActiveIdx = -1;

  function centerLxElement(targetEl) {
    if (!lxViewport || !lxTrack || !targetEl) return;
    if (lxViewport.scrollTop !== 0) lxViewport.scrollTop = 0;
    const targetY = Math.round(lxViewport.clientHeight * 0.42 - (targetEl.offsetTop + targetEl.offsetHeight / 2));
    lxTrack.style.setProperty("--karaoke-y", `${targetY}px`);
  }

  function updateLxInterlude(progressMs) {
    if (!lxInterlude) return;
    const isIntro = progressMs >= 0 && progressMs < 18000;
    const isBreak = progressMs >= 54000 && progressMs < 72000;
    const active = isIntro || isBreak;
    lxInterlude.classList.toggle("active", active);
    if (!active) {
      lxDots.forEach((d) => { d.classList.remove("lit"); d.style.transform = ""; });
      return;
    }
    const spanStart = isIntro ? 0 : 54000;
    const spanLen = 18000;
    const p = clamp01((progressMs - spanStart) / spanLen);
    lxDots.forEach((dot, i) => {
      const s = i / lxDots.length;
      const e = (i + 1) / lxDots.length;
      dot.classList.toggle("lit", p >= s);
      const lift = p >= s && p < e && !prefersReducedMotion ? Math.sin(((p - s) / (e - s)) * Math.PI) * 7 : 0;
      dot.style.transform = lift === 0 ? "" : `translate3d(0, ${(-lift).toFixed(2)}px, 0)`;
    });
  }

  function fmtMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
  }

  function applyLastChristmasProgress(timeSec, isRunning) {
    const progressMs = timeSec * 1000;
    if (lxCuePill) {
      let label = `${fmtMmSs(timeSec)} / 02:30`;
      let isBreak = false;
      if (isRunning && timeSec < 4) { label = "Вступление… 00:00–00:18"; isBreak = true; }
      else if (isRunning && timeSec < 18) { label = `Вокализы (ah / oh) · ${fmtMmSs(timeSec)} / 00:18`; isBreak = true; }
      else if (isRunning && timeSec >= 54 && timeSec < 72) { label = `Проигрыш · ${fmtMmSs(timeSec)} / 01:12`; isBreak = true; }
      lxCuePill.textContent = label;
      lxCuePill.classList.toggle("is-break", isBreak);
    }

    updateLxInterlude(isRunning ? progressMs : -1);

    let nextIdx = -1;
    if (progressMs >= 54000 && progressMs < 72000) {
      nextIdx = -1; // Инструментальный проигрыш
    } else if (lxRecords.length) {
      for (let i = 0; i < lxRecords.length; i++) {
        const rec = lxRecords[i];
        if (progressMs >= rec.start && progressMs < rec.end) { nextIdx = i; break; }
        if (progressMs >= rec.end && i < lxRecords.length - 1 && progressMs < lxRecords[i + 1].start) { nextIdx = i; break; }
      }
      if (progressMs >= lxRecords[lxRecords.length - 1].end) nextIdx = lxRecords.length - 1;
    }

    if (nextIdx !== lxActiveIdx) {
      lxActiveIdx = nextIdx;
      lxRecords.forEach((rec, i) => {
        rec.el.classList.remove("active", "past", "future");
        if (i === lxActiveIdx) { rec.state = "active"; rec.el.classList.add("active"); }
        else if (lxActiveIdx >= 0 ? i < lxActiveIdx : progressMs >= rec.end) { rec.state = "past"; rec.el.classList.add("past"); rec.words.forEach(clearWordRecord); }
        else { rec.state = "future"; rec.el.classList.add("future"); rec.words.forEach(clearWordRecord); }
      });
      if (lxActiveIdx >= 0) centerLxElement(lxRecords[lxActiveIdx].el);
      else if (progressMs >= 54000 && progressMs < 72000 && lxRecords[8]) centerLxElement(lxRecords[8].el);
      else centerLxElement(lxInterlude);
    }
    if (lxActiveIdx >= 0) updateRecordWords(lxRecords[lxActiveIdx], progressMs);
  }

  function resetLastChristmasUi() {
    if (lxRafId) { window.cancelAnimationFrame(lxRafId); lxRafId = 0; }
    lxActiveIdx = -1;
    if (slideLx) slideLx.classList.remove("is-started");
    if (lxStateTag) lxStateTag.textContent = "ГОТОВО";
    if (lxCuePill) { lxCuePill.textContent = "00:00 / 02:30"; lxCuePill.classList.remove("is-break"); }
    if (lxTrack) lxTrack.style.removeProperty("--karaoke-y");
    lxRecords.forEach((rec) => { rec.state = "future"; rec.el.classList.remove("active", "past"); rec.el.classList.add("future"); rec.words.forEach(clearWordRecord); });
    updateLxInterlude(-1);
  }

  function restartLastChristmas() {
    const audio = audioEngine.audioCache.get("last-christmas");
    if (audio) audio.currentTime = 0;
    resetLastChristmasUi();
    audioEngine.playBgm("last-christmas");
  }

  function lxTick() {
    const audio = audioEngine.audioCache.get("last-christmas");
    if (audioEngine.activeBgmId !== "last-christmas" || !audio) {
      lxRafId = 0;
      return;
    }
    const cur = audio.currentTime || 0;
    const { fadeOutStartSec, hardEndSec } = SHOW_CONFIG.lastChristmas;

    if (cur >= hardEndSec) {
      audioEngine.stopBgm(false, false);
      if (lxStateTag) lxStateTag.textContent = "ЗАВЕРШЕНО";
      if (lxCuePill) { lxCuePill.textContent = "02:30 / 02:30"; lxCuePill.classList.remove("is-break"); }
      lxRafId = 0;
      return;
    }

    // Короткий плавный фейд-аут на последних ~1.8с перед обрывом на 02:30
    if (cur >= fadeOutStartSec && !audioEngine.htmlFadeRafs.has(audio)) {
      const k = Math.max(0, 1 - (cur - fadeOutStartSec) / Math.max(0.2, hardEndSec - fadeOutStartSec));
      audio.volume = audioEngine.bgmVolume * k;
    }

    applyLastChristmasProgress(cur, true);
    lxRafId = window.requestAnimationFrame(lxTick);
  }

  function syncLastChristmasLoop(running) {
    if (lxRafId) { window.cancelAnimationFrame(lxRafId); lxRafId = 0; }
    if (slideLx) slideLx.classList.toggle("is-started", running);
    if (lxStateTag) lxStateTag.textContent = running ? "ПОЁМ ВМЕСТЕ" : "ПАУЗА";
    if (running) {
      lxActiveIdx = -2;
      const audio = audioEngine.audioCache.get("last-christmas");
      applyLastChristmasProgress(audio?.currentTime || 0, true);
      lxRafId = window.requestAnimationFrame(lxTick);
    }
  }

  lxRecords.forEach((rec) => {
    rec.el.addEventListener("click", () => {
      const seekSec = rec.start / 1000;
      let audio = audioEngine.audioCache.get("last-christmas");
      if (!audio) {
        audioEngine.playBgm("last-christmas");
        audio = audioEngine.audioCache.get("last-christmas");
      }
      if (audio) {
        audio.currentTime = seekSec;
        if (audioEngine.activeBgmId !== "last-christmas") audioEngine.playBgm("last-christmas");
        else applyLastChristmasProgress(seekSec, true);
      }
    });
  });

  if (!isControllerWindow && currentSlide === 0 && !heroTitle?.classList.contains("is-revealed")) {
    audioEngine.playBgm("deck-the-halls-cover");
  }
})();
