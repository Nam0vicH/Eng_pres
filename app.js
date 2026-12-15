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
      "sam-brown-stop": "./public/audio/sam-brown-stop.mp3",
      "baba-yaga-intro": "./public/audio/baba-yaga-intro.mp3",
      "baba-yaga-theme": "./public/audio/baba-yaga-theme.mp3",
      "ca-narrive-quaux-autres": "./public/audio/ca-narrive-quaux-autres.mp3",
      "guess-track-1": "./public/audio/guess-jingle-bells.mp3",
      "guess-track-2": "./public/audio/guess-we-wish.mp3",
      "guess-track-3": "./public/audio/guess-elochka.mp3",
      "guess-track-4": "./public/audio/guess-all-i-want.mp3",
      "guess-track-5": "./public/audio/guess-let-it-snow.mp3",
      "guess-track-6": "./public/audio/guess-happy-new-year.mp3",
      "last-christmas": "./public/audio/last-christmas.mp3",
      "dance-battle": "./public/audio/dance-battle.mp3",
      "zvenit-yanvarskaya-vyuga": "./public/audio/zvenit-yanvarskaya-vyuga.mp3",
      "tombe-la-neige": "./public/audio/tombe-la-neige.mp3",
      "deck-the-halls-karaoke": "./public/audio/deck-the-halls-karaoke.mp3",
      "we-wish-karaoke": "./public/audio/we-wish-karaoke.mp3",
      "sneg-kruzhitsya": "./public/audio/sneg-kruzhitsya.mp3",
      "diamant": "./public/audio/diamant.mp3",
    },

    deckHallsKaraoke: {
      totalLabel: "01:06",
      fadeOutStartSec: 64.5,
      hardEndSec: 66.2,
      breaks: [
        { startSec: 0, endSec: 6.85, label: "Вступление", dotStartSec: 0, dotEndSec: 6.85 },
        { startSec: 14.35, endSec: 22.35, label: "Оркестровая связка", dotStartSec: 14.35, dotEndSec: 22.35, centerIdx: 4 },
        { startSec: 39.08, endSec: 51.75, label: "Проигрыш", dotStartSec: 39.08, dotEndSec: 51.75, centerIdx: 11 },
        { startSec: 64.50, endSec: 66.20, label: "Финал", dotStartSec: 64.50, dotEndSec: 66.20, centerIdx: 14 },
      ],
      lines: [
        { tag: "Куплет 1", startSec: 6.85, endSec: 8.22, text: "Deck the halls with boughs of holly" },
        { startSec: 8.25, endSec: 10.45, text: "Fa la la la la, la la la la" },
        { startSec: 11.25, endSec: 12.62, text: "'Tis the season to be jolly" },
        { startSec: 12.65, endSec: 14.35, text: "Fa la la la la, la la la la" },

        { tag: "Куплет 2", startSec: 22.35, endSec: 25.20, text: "Deck the halls with boughs of holly" },
        { startSec: 26.25, endSec: 27.90, text: "'Tis the season to be jolly" },
        { startSec: 27.95, endSec: 29.65, text: "Fa la la la la, la la la la" },
        { startSec: 30.70, endSec: 32.45, text: "Don we now our gay apparel" },
        { startSec: 32.50, endSec: 34.35, text: "Fa la la, la la la, la la la" },
        { startSec: 35.15, endSec: 37.55, text: "Troll the ancient Yuletide carol" },
        { startSec: 37.65, endSec: 39.08, text: "Fa la la la la, la la la la" },

        { tag: "Финал", startSec: 51.75, endSec: 54.00, text: "Sing we joyous, all together" },
        { startSec: 54.05, endSec: 56.55, text: "Fa la la la la, la la la la" },
        { startSec: 57.55, endSec: 60.45, text: "Heedless of the wind and weather" },
        { startSec: 60.60, endSec: 64.45, text: "Fa la la la la, la la la la!" },
      ],
    },

    zvenitVyuga: {
      totalLabel: "03:03",
      fadeOutStartSec: 180.0,
      hardEndSec: 182.5,
      breaks: [
        { startSec: 0, endSec: 10.11, label: "Вступление", dotStartSec: 0.49, dotEndSec: 10.11 },
      ],
      lines: [
        { tag: "Куплет 1", startSec: 10.11, endSec: 12.72, text: "С любовью встретиться", words: [{ text: "С", startSec: 10.11, endSec: 10.15 }, { text: "любовью", startSec: 10.15, endSec: 11.18 }, { text: "встретиться", startSec: 11.31, endSec: 12.72 }] },
        { startSec: 13.18, endSec: 15.67, text: "проблема трудная.", words: [{ text: "проблема", startSec: 13.18, endSec: 14.34 }, { text: "трудная.", startSec: 14.34, endSec: 15.67 }] },
        { startSec: 16.26, endSec: 18.63, text: "Планета вертится", words: [{ text: "Планета", startSec: 16.26, endSec: 17.41 }, { text: "вертится", startSec: 17.41, endSec: 18.63 }] },
        { startSec: 18.95, endSec: 21.69, text: "круглая, круглая.", words: [{ text: "круглая,", startSec: 18.95, endSec: 20.15 }, { text: "круглая.", startSec: 20.54, endSec: 21.69 }] },
        { startSec: 22.41, endSec: 24.69, text: "Летит планета вдаль", words: [{ text: "Летит", startSec: 22.41, endSec: 23.18 }, { text: "планета", startSec: 23.18, endSec: 24.14 }, { text: "вдаль", startSec: 24.14, endSec: 24.69 }] },
        { startSec: 25.44, endSec: 27.71, text: "сквозь суматоху дней,", words: [{ text: "сквозь", startSec: 25.44, endSec: 26.07 }, { text: "суматоху", startSec: 26.07, endSec: 27.22 }, { text: "дней,", startSec: 27.22, endSec: 27.71 }] },
        { startSec: 28.42, endSec: 31.03, text: "Нелегко, нелегко", words: [{ text: "Нелегко,", startSec: 28.42, endSec: 29.38 }, { text: "нелегко", startSec: 29.86, endSec: 31.03 }] },
        { startSec: 31.64, endSec: 34.01, text: "полюбить на ней.", words: [{ text: "полюбить", startSec: 31.64, endSec: 32.57 }, { text: "на", startSec: 32.8, endSec: 33.44 }, { text: "ней.", startSec: 33.57, endSec: 34.01 }] },
        { tag: "Припев 1", startSec: 36.55, endSec: 39.07, text: "Звенит январская вьюга,", words: [{ text: "Звенит", startSec: 36.55, endSec: 37.03 }, { text: "январская", startSec: 37.03, endSec: 38.18 }, { text: "вьюга,", startSec: 38.18, endSec: 39.07 }] },
        { startSec: 39.48, endSec: 42.13, text: "и ливни хлещут упруго,", words: [{ text: "и", startSec: 39.48, endSec: 39.67 }, { text: "ливни", startSec: 39.67, endSec: 40.49 }, { text: "хлещут", startSec: 40.49, endSec: 41.07 }, { text: "упруго,", startSec: 41.07, endSec: 42.13 }] },
        { startSec: 42.56, endSec: 45.26, text: "И звёзды мчатся по кругу,", words: [{ text: "И", startSec: 42.56, endSec: 42.75 }, { text: "звёзды", startSec: 42.75, endSec: 43.52 }, { text: "мчатся", startSec: 43.52, endSec: 44.14 }, { text: "по", startSec: 44.14, endSec: 44.34 }, { text: "кругу,", startSec: 44.34, endSec: 45.26 }] },
        { startSec: 45.35, endSec: 48.44, text: "и шумят города.", words: [{ text: "и", startSec: 45.35, endSec: 45.68 }, { text: "шумят", startSec: 45.68, endSec: 46.84 }, { text: "города.", startSec: 46.84, endSec: 48.44 }] },
        { startSec: 48.76, endSec: 51.49, text: "Не видят люди друг друга,", words: [{ text: "Не", startSec: 48.76, endSec: 48.9 }, { text: "видят", startSec: 48.9, endSec: 49.72 }, { text: "люди", startSec: 49.72, endSec: 50.3 }, { text: "друг", startSec: 50.3, endSec: 50.49 }, { text: "друга,", startSec: 50.49, endSec: 51.49 }] },
        { startSec: 51.84, endSec: 54.5, text: "проходят мимо друг друга,", words: [{ text: "проходят", startSec: 51.84, endSec: 52.8 }, { text: "мимо", startSec: 52.8, endSec: 53.37 }, { text: "друг", startSec: 53.37, endSec: 53.61 }, { text: "друга,", startSec: 53.61, endSec: 54.5 }] },
        { startSec: 54.96, endSec: 57.56, text: "Теряют люди друг друга,", words: [{ text: "Теряют", startSec: 54.96, endSec: 55.87 }, { text: "люди", startSec: 55.87, endSec: 56.45 }, { text: "друг", startSec: 56.45, endSec: 56.64 }, { text: "друга,", startSec: 56.64, endSec: 57.56 }] },
        { startSec: 57.65, endSec: 62.77, text: "А потом не найдут никогда.", words: [{ text: "А", startSec: 57.65, endSec: 57.94 }, { text: "потом", startSec: 57.94, endSec: 58.68 }, { text: "не", startSec: 59.14, endSec: 59.43 }, { text: "найдут", startSec: 59.43, endSec: 60.17 }, { text: "никогда.", startSec: 60.63, endSec: 62.77 }] },
        { tag: "Куплет 2", startSec: 63.18, endSec: 65.8, text: "В любви ещё одна", words: [{ text: "В", startSec: 63.18, endSec: 63.23 }, { text: "любви", startSec: 63.23, endSec: 63.95 }, { text: "ещё", startSec: 63.95, endSec: 64.62 }, { text: "одна", startSec: 64.62, endSec: 65.8 }] },
        { startSec: 66.26, endSec: 68.75, text: "задача сложная.", words: [{ text: "задача", startSec: 66.26, endSec: 67.41 }, { text: "сложная.", startSec: 67.41, endSec: 68.75 }] },
        { startSec: 69.34, endSec: 71.71, text: "Найдёшь, а вдруг она", words: [{ text: "Найдёшь,", startSec: 69.34, endSec: 70.11 }, { text: "а", startSec: 70.11, endSec: 70.49 }, { text: "вдруг", startSec: 70.49, endSec: 70.87 }, { text: "она", startSec: 70.87, endSec: 71.71 }] },
        { startSec: 72.03, endSec: 74.77, text: "ложная, ложная?", words: [{ text: "ложная,", startSec: 72.03, endSec: 73.23 }, { text: "ложная?", startSec: 73.61, endSec: 74.77 }] },
        { startSec: 75.49, endSec: 77.91, text: "Найдёшь обманную,", words: [{ text: "Найдёшь", startSec: 75.49, endSec: 76.26 }, { text: "обманную,", startSec: 76.26, endSec: 77.91 }] },
        { startSec: 78.52, endSec: 80.79, text: "но в суматохе дней", words: [{ text: "но", startSec: 78.52, endSec: 78.99 }, { text: "в", startSec: 79.14, endSec: 79.19 }, { text: "суматохе", startSec: 79.19, endSec: 80.3 }, { text: "дней", startSec: 80.3, endSec: 80.79 }] },
        { startSec: 81.5, endSec: 84.1, text: "Нелегко, нелегко", words: [{ text: "Нелегко,", startSec: 81.5, endSec: 82.46 }, { text: "нелегко", startSec: 82.94, endSec: 84.1 }] },
        { startSec: 84.72, endSec: 87.14, text: "разобраться в ней.", words: [{ text: "разобраться", startSec: 84.72, endSec: 86.52 }, { text: "в", startSec: 86.64, endSec: 86.69 }, { text: "ней.", startSec: 86.69, endSec: 87.14 }] },
        { tag: "Припев 2", startSec: 89.62, endSec: 92.14, text: "Звенит январская вьюга,", words: [{ text: "Звенит", startSec: 89.62, endSec: 90.11 }, { text: "январская", startSec: 90.11, endSec: 91.26 }, { text: "вьюга,", startSec: 91.26, endSec: 92.14 }] },
        { startSec: 92.56, endSec: 95.21, text: "и ливни хлещут упруго,", words: [{ text: "и", startSec: 92.56, endSec: 92.75 }, { text: "ливни", startSec: 92.75, endSec: 93.57 }, { text: "хлещут", startSec: 93.57, endSec: 94.14 }, { text: "упруго,", startSec: 94.14, endSec: 95.21 }] },
        { startSec: 95.63, endSec: 98.34, text: "И звёзды мчатся по кругу,", words: [{ text: "И", startSec: 95.63, endSec: 95.83 }, { text: "звёзды", startSec: 95.83, endSec: 96.6 }, { text: "мчатся", startSec: 96.6, endSec: 97.22 }, { text: "по", startSec: 97.22, endSec: 97.41 }, { text: "кругу,", startSec: 97.41, endSec: 98.34 }] },
        { startSec: 98.42, endSec: 101.52, text: "и шумят города.", words: [{ text: "и", startSec: 98.42, endSec: 98.76 }, { text: "шумят", startSec: 98.76, endSec: 99.91 }, { text: "города.", startSec: 99.91, endSec: 101.52 }] },
        { startSec: 101.84, endSec: 104.56, text: "Не видят люди друг друга,", words: [{ text: "Не", startSec: 101.84, endSec: 101.98 }, { text: "видят", startSec: 101.98, endSec: 102.8 }, { text: "люди", startSec: 102.8, endSec: 103.37 }, { text: "друг", startSec: 103.37, endSec: 103.57 }, { text: "друга,", startSec: 103.57, endSec: 104.56 }] },
        { startSec: 104.91, endSec: 107.58, text: "проходят мимо друг друга,", words: [{ text: "проходят", startSec: 104.91, endSec: 105.87 }, { text: "мимо", startSec: 105.87, endSec: 106.45 }, { text: "друг", startSec: 106.45, endSec: 106.69 }, { text: "друга,", startSec: 106.69, endSec: 107.58 }] },
        { startSec: 108.04, endSec: 110.64, text: "Теряют люди друг друга,", words: [{ text: "Теряют", startSec: 108.04, endSec: 108.95 }, { text: "люди", startSec: 108.95, endSec: 109.53 }, { text: "друг", startSec: 109.53, endSec: 109.72 }, { text: "друга,", startSec: 109.72, endSec: 110.64 }] },
        { startSec: 110.73, endSec: 116.17, text: "А потом не найдут никогда.", words: [{ text: "А", startSec: 110.73, endSec: 111.02 }, { text: "потом", startSec: 111.02, endSec: 111.75 }, { text: "не", startSec: 112.22, endSec: 112.51 }, { text: "найдут", startSec: 112.51, endSec: 113.24 }, { text: "никогда.", startSec: 113.71, endSec: 116.17 }] },
        { tag: "Куплет 3", startSec: 116.26, endSec: 118.88, text: "А где-то есть моя", words: [{ text: "А", startSec: 116.26, endSec: 116.69 }, { text: "где-то", startSec: 116.69, endSec: 117.33 }, { text: "есть", startSec: 117.46, endSec: 117.7 }, { text: "моя", startSec: 117.7, endSec: 118.88 }] },
        { startSec: 119.34, endSec: 121.82, text: "любовь сердечная,", words: [{ text: "любовь", startSec: 119.34, endSec: 120.15 }, { text: "сердечная,", startSec: 120.15, endSec: 121.82 }] },
        { startSec: 122.41, endSec: 124.78, text: "Неповторимая,", words: [{ text: "Неповторимая,", startSec: 122.41, endSec: 124.78 }] },
        { startSec: 125.11, endSec: 127.85, text: "вечная, вечная.", words: [{ text: "вечная,", startSec: 125.11, endSec: 126.31 }, { text: "вечная.", startSec: 126.69, endSec: 127.85 }] },
        { startSec: 128.57, endSec: 130.99, text: "Её давно ищу,", words: [{ text: "Её", startSec: 128.57, endSec: 129.34 }, { text: "давно", startSec: 129.34, endSec: 129.91 }, { text: "ищу,", startSec: 129.91, endSec: 130.99 }] },
        { startSec: 131.6, endSec: 133.87, text: "но в суматохе дней", words: [{ text: "но", startSec: 131.6, endSec: 132.06 }, { text: "в", startSec: 132.22, endSec: 132.27 }, { text: "суматохе", startSec: 132.27, endSec: 133.37 }, { text: "дней", startSec: 133.37, endSec: 133.87 }] },
        { startSec: 134.58, endSec: 137.18, text: "Нелегко, нелегко", words: [{ text: "Нелегко,", startSec: 134.58, endSec: 135.54 }, { text: "нелегко", startSec: 136.02, endSec: 137.18 }] },
        { startSec: 137.8, endSec: 140.21, text: "повстречаться с ней.", words: [{ text: "повстречаться", startSec: 137.8, endSec: 139.59 }, { text: "с", startSec: 139.72, endSec: 139.77 }, { text: "ней.", startSec: 139.77, endSec: 140.21 }] },
        { tag: "Финал", startSec: 142.7, endSec: 145.22, text: "Звенит январская вьюга,", words: [{ text: "Звенит", startSec: 142.7, endSec: 143.18 }, { text: "январская", startSec: 143.18, endSec: 144.34 }, { text: "вьюга,", startSec: 144.34, endSec: 145.22 }] },
        { startSec: 145.63, endSec: 148.28, text: "а ливни хлещут упруго,", words: [{ text: "а", startSec: 145.63, endSec: 145.83 }, { text: "ливни", startSec: 145.83, endSec: 146.64 }, { text: "хлещут", startSec: 146.64, endSec: 147.22 }, { text: "упруго,", startSec: 147.22, endSec: 148.28 }] },
        { startSec: 148.71, endSec: 151.42, text: "И звёзды мчатся по кругу,", words: [{ text: "И", startSec: 148.71, endSec: 148.9 }, { text: "звёзды", startSec: 148.9, endSec: 149.67 }, { text: "мчатся", startSec: 149.67, endSec: 150.3 }, { text: "по", startSec: 150.3, endSec: 150.49 }, { text: "кругу,", startSec: 150.49, endSec: 151.42 }] },
        { startSec: 151.5, endSec: 154.59, text: "и шумят города.", words: [{ text: "и", startSec: 151.5, endSec: 151.84 }, { text: "шумят", startSec: 151.84, endSec: 152.99 }, { text: "города.", startSec: 152.99, endSec: 154.59 }] },
        { startSec: 154.91, endSec: 157.64, text: "Не видят люди друг друга,", words: [{ text: "Не", startSec: 154.91, endSec: 155.06 }, { text: "видят", startSec: 155.06, endSec: 155.87 }, { text: "люди", startSec: 155.87, endSec: 156.45 }, { text: "друг", startSec: 156.45, endSec: 156.64 }, { text: "друга,", startSec: 156.64, endSec: 157.64 }] },
        { startSec: 157.99, endSec: 160.65, text: "проходят мимо друг друга,", words: [{ text: "проходят", startSec: 157.99, endSec: 158.95 }, { text: "мимо", startSec: 158.95, endSec: 159.53 }, { text: "друг", startSec: 159.53, endSec: 159.77 }, { text: "друга,", startSec: 159.77, endSec: 160.65 }] },
        { startSec: 161.11, endSec: 163.71, text: "Теряют люди друг друга,", words: [{ text: "Теряют", startSec: 161.11, endSec: 162.03 }, { text: "люди", startSec: 162.03, endSec: 162.61 }, { text: "друг", startSec: 162.61, endSec: 162.8 }, { text: "друга,", startSec: 162.8, endSec: 163.71 }] },
        { startSec: 163.81, endSec: 166.32, text: "А потом не найдут", words: [{ text: "А", startSec: 163.81, endSec: 164.1 }, { text: "потом", startSec: 164.1, endSec: 164.83 }, { text: "не", startSec: 165.3, endSec: 165.59 }, { text: "найдут", startSec: 165.59, endSec: 166.32 }] },
        { startSec: 166.93, endSec: 169.85, text: "никогда, никогда,", words: [{ text: "никогда,", startSec: 166.93, endSec: 168.42 }, { text: "никогда,", startSec: 168.42, endSec: 169.85 }] },
        { startSec: 169.91, endSec: 175.37, text: "А потом не найдут никогда.", words: [{ text: "А", startSec: 169.91, endSec: 170.25 }, { text: "потом", startSec: 170.25, endSec: 171.45 }, { text: "не", startSec: 171.45, endSec: 171.69 }, { text: "найдут", startSec: 171.69, endSec: 172.94 }, { text: "никогда.", startSec: 172.94, endSec: 175.37 }] },
      ],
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
      "La petite bête jouait au jardin\nEt j'avais sa tête au creux de ma main\nUn oiseau de plus\nUn oiseau de moins\nTu sais, la différence c'est le chagrin",
      "Il n'y a pas eu école ce matin\nIl n'y aura plus d'enfance au jardin\nUn oiseau de plus\nUn oiseau de moins\nTu sais, la différence c'est le chagrin",
      "La petite bête jouait au jardin\nC'était une fête comme tous les matins\nUn oiseau de toi\nUn oiseau de moi\nVenait ici manger dans notre main",
      "Ça n'arrive qu'aux autres\nMais c'était le nôtre\nTu sais, la différence c'est le chagrin",
    ],

    frenchTranslation: [
      "Маленькое существо играло в саду,\nИ я держал ее голову в ладонях\nОдной птицей больше,\nОдной птицей меньше,\nЗнаешь, разница - это боль",
      "Сегодня утром не было школы,\nБольше не будет ребенка в саду\nОдной птицей больше,\nОдной птицей меньше,\nЗнаешь, разница - это боль",
      "Маленькое существо играло в саду,\nЭто был праздник каждое утро\nТвоя птичка,\nМоя птичка\nПрилетала сюда есть из наших рук",
      "Такое случается только с другими,\nНо случилось с нами\nЗнаешь, разница - это боль",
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
      { id: "guess-track-4", num: "04", title: "All I Want for Christmas Is You", artist: "Mariah Carey · 8 сек" },
      { id: "guess-track-5", num: "05", title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin · 8 сек" },
      { id: "guess-track-6", num: "06", title: "Happy New Year", artist: "ABBA · 8 сек" },
    ],

    weWishKaraoke: {
      totalLabel: "01:11",
      fadeOutStartSec: 68.7,
      hardEndSec: 70.6,
      breaks: [
        { startSec: 0, endSec: 2.57, label: "Вступление", dotStartSec: 1.0, dotEndSec: 2.57 },
        { startSec: 66.92, endSec: 70.6, label: "Финал", dotStartSec: 66.92, dotEndSec: 70.6, centerIdx: 27 },
      ],
      lines: [
        { tag: "Куплет 1", startSec: 2.57, endSec: 4.71, text: "We wish you a Merry Christmas" },
        { startSec: 4.77, endSec: 6.98, text: "We wish you a Merry Christmas" },
        { startSec: 7.01, endSec: 9.24, text: "We wish you a Merry Christmas" },
        { startSec: 9.3, endSec: 11.18, text: "And a Happy New Year" },

        { startSec: 11.57, endSec: 13.71, text: "We wish you a Merry Christmas" },
        { startSec: 13.77, endSec: 15.98, text: "We wish you a Merry Christmas" },
        { startSec: 16.03, endSec: 18.24, text: "We wish you a Merry Christmas" },
        { startSec: 18.3, endSec: 20.18, text: "And a Happy New Year" },

        { tag: "Припев 1", startSec: 20.57, endSec: 22.37, text: "Good tidings to you" },
        { startSec: 22.77, endSec: 24.57, text: "wherever you are" },
        { startSec: 25.03, endSec: 27.24, text: "Good tidings for Christmas" },
        { startSec: 27.3, endSec: 29.18, text: "and a Happy New Year" },

        { tag: "Куплет 2", startSec: 29.57, endSec: 31.71, text: "Now bring us a figgy pudding" },
        { startSec: 31.77, endSec: 33.97, text: "Now bring us a figgy pudding" },
        { startSec: 34.03, endSec: 36.24, text: "Now bring us a figgy pudding" },
        { startSec: 36.3, endSec: 38.17, text: "and bring some in here" },

        { tag: "Припев 2", startSec: 38.5, endSec: 40.31, text: "Good tidings to you" },
        { startSec: 40.77, endSec: 42.57, text: "wherever you are" },
        { startSec: 43.03, endSec: 45.24, text: "Good tidings for Christmas" },
        { startSec: 45.3, endSec: 47.17, text: "and a Happy New Year" },

        { tag: "Финал", startSec: 47.5, endSec: 49.72, text: "We wish you a Merry Christmas" },
        { startSec: 49.77, endSec: 51.98, text: "We wish you a Merry Christmas" },
        { startSec: 52.03, endSec: 54.24, text: "We wish you a Merry Christmas" },
        { startSec: 54.3, endSec: 56.25, text: "and a Happy New Year" },

        { startSec: 56.5, endSec: 58.72, text: "We wish you a Merry Christmas" },
        { startSec: 58.77, endSec: 60.98, text: "We wish you a Merry Christmas" },
        { startSec: 61.03, endSec: 63.24, text: "We wish you a Merry Christmas" },
        { startSec: 63.3, endSec: 66.91, text: "and a Happy New Year" },
      ],
    },

    snegKruzhitsya: {
      totalLabel: "03:57",
      fadeOutStartSec: 235.0,
      hardEndSec: 237.0,
      breaks: [
        { startSec: 0, endSec: 6, label: "Вступление", dotStartSec: 0, dotEndSec: 6 },
        { startSec: 227, endSec: 237, label: "Завершающий проигрыш", dotStartSec: 227, dotEndSec: 237, centerIdx: 31 },
      ],
      lines: [
        { startSec: 6, endSec: 13, text: "Ла-ла-ла, ла-ла-ла, ла-ла-ла-ла-ла" },
        { startSec: 13, endSec: 20, text: "Ла-ла-ла-ла-ла, ла-ла-ла" },
        { startSec: 20, endSec: 27, text: "Ла-ла-ла, ла-ла-ла, ла-ла-ла-ла-ла" },
        { startSec: 27, endSec: 34, text: "Ла-ла-ла-ла-ла, ла-ла-ла" },

        { startSec: 34, endSec: 40.5, text: "Такого снегопада, такого снегопада" },
        { startSec: 40.5, endSec: 47, text: "Давно не помнят здешние места" },
        { startSec: 47, endSec: 53.5, text: "А снег не знал, и падал, а снег не знал, и падал" },
        { startSec: 53.5, endSec: 60, text: "Земля была прекрасна, прекрасна, и чиста" },

        { startSec: 60, endSec: 67, text: "Снег кружится, летает, летает" },
        { startSec: 67, endSec: 74, text: "И поземкою клубя" },
        { startSec: 74, endSec: 81, text: "Заметает зима, заметает" },
        { startSec: 81, endSec: 88, text: "Всё, что было до тебя" },

        { startSec: 88, endSec: 94.75, text: "На выпавший, на белый, на выпавший, на белый" },
        { startSec: 94.75, endSec: 101.5, text: "На этот чистый, невесомый снег" },
        { startSec: 101.5, endSec: 108.25, text: "Ложится самый первый, ложится самый первый" },
        { startSec: 108.25, endSec: 115, text: "И робкий и несмелый, на твой похожий след" },

        { startSec: 115, endSec: 122, text: "Снег кружится, летает, летает" },
        { startSec: 122, endSec: 129, text: "И поземкою клубя" },
        { startSec: 129, endSec: 136, text: "Заметает зима, заметает" },
        { startSec: 136, endSec: 143, text: "Всё, что было до тебя" },

        { startSec: 143, endSec: 150.5, text: "Раскинутся просторы, раскинутся просторы" },
        { startSec: 150.5, endSec: 158, text: "До самой дальней утренней звезды" },
        { startSec: 158, endSec: 165.5, text: "И верю я, что скоро, и верю я, что скоро" },
        { startSec: 165.5, endSec: 173, text: "По снегу доберутся ко мне твои следы" },

        { startSec: 173, endSec: 179, text: "Снег кружится, летает, летает" },
        { startSec: 179, endSec: 186, text: "И поземкою клубя" },
        { startSec: 186, endSec: 193, text: "Заметает зима, заметает" },
        { startSec: 193, endSec: 200, text: "Всё, что было до тебя" },

        { startSec: 200, endSec: 206, text: "Ла-ла-ла, ла-ла-ла, ла-ла-ла-ла-ла" },
        { startSec: 206, endSec: 213, text: "Ла-ла-ла-ла-ла, ла-ла-ла" },
        { startSec: 213, endSec: 220, text: "Ла-ла-ла, ла-ла-ла, ла-ла-ла-ла-ла" },
        { startSec: 220, endSec: 227, text: "Ла-ла-ла-ла-ла, ла-ла-ла" },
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
    const rowsHtml = SHOW_CONFIG.frenchLyrics
      .map((fr, idx) => {
        const ru = SHOW_CONFIG.frenchTranslation[idx] || "";
        return `<p class="letter-stanza letter-stanza--fr">${fr}</p><p class="letter-stanza letter-stanza--ru">${ru}</p>`;
      })
      .join("");
    frenchBodyEl.innerHTML =
      `<h2 class="letter-col-heading">Ça n'arrive qu'aux autres</h2>` +
      `<h2 class="letter-col-heading letter-col-heading--ru">Такое случается только с другими</h2>` +
      rowsHtml;
  }

  const poemBodyEl = document.getElementById("poem-story-body");
  if (poemBodyEl) {
    poemBodyEl.innerHTML = SHOW_CONFIG.chinesePoem.map((p) => `<p>${p}</p>`).join("");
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
  const currentSlideId = () => slides[currentSlide]?.id || "";

  const channel =
    typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("christmas-magic-show") : null;

  function getHostCue() {
    const sid = currentSlideId();
    if (sid === "slide-portal") return "Space — смена кадра: Дом → Хогвартс → Дом";
    if (sid === "slide-3") return "Space / 3 — Sam Brown — Stop! (Выход Снегурочки)";
    if (sid === "slide-2") return "Space — Выход Бабы Яги · B — Тема Бабы Яги · R — Свет гаснет";
    if (sid === "slide-4") return "Space / 5 — Ça n'arrive qu'aux autres";
    if (sid === "slide-5") {
      const q = SHOW_CONFIG.quizQuestions[quizIndex];
      return q ? `Вопрос ${quizIndex + 1}/9: ${q.q}` : "Space — следующий вопрос";
    }
    if (sid === "slide-6") {
      return SHOW_CONFIG.guessTracks.map((t) => `${t.num}: ${t.title}`).join(" · ");
    }
    if (sid === "slide-c4-french-poem") return "Заставка для чтеца · Стихотворение на французском языке";
    if (sid === "slide-c4-deck-halls") return "Space — Старт / Пауза караоке Deck The Halls";
    if (sid === "slide-c4-space") return "Сценка Space Restaurant · → для перехода дальше";
    if (sid === "slide-last-christmas") return "Space / 6 — Старт / Пауза караоке Last Christmas";
    if (sid === "slide-dance-battle") return "Space / 7 — Нарезка Macarena / Jerusalema · R — свет арены";
    if (sid === "slide-c4-tombe") return "Space / 9 — Tombe la neige";
    if (sid === "slide-c4-german") return "Заставка для чтеца · Новогоднее стихотворение на немецком языке";
    if (sid === "slide-c4-whats-this") return "Space — Старт / Пауза видео «What's This?»";
    if (sid === "slide-c4-english-poem") return "Заставка для чтеца · Стихотворение на английском языке";
    if (sid === "slide-c4-vyuga") return "Space / 8 — Старт / Пауза «Звенит январская вьюга»";
    if (sid === "slide-a5-sneg-kruzhitsya") return "Space — «Снег кружится» · усиленный снегопад";
    if (sid === "slide-a5-ded-moroz") return "Space / B — звон колокольчиков (Выход Деда Мороза)";
    if (sid === "slide-a5-diamant") return "Space — Diamant · R — зажечь огни на ёлке";
    if (sid === "slide-9") return "Space — старт / пауза финального караоке";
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
      const prevId = slides[prevSlide]?.id;
      const nextId = slides[currentSlide]?.id;
      if (prevId === "slide-c4-whats-this" && typeof stopWhatsThisVideo === "function") {
        stopWhatsThisVideo();
      }
      if (prevId === "slide-a5-ded-moroz") {
        stopSleighBellsSfx();
      }
      if (nextId === "slide-portal") {
        if (typeof setPortalStep === "function") setPortalStep(0);
        if (typeof audioEngine !== "undefined") audioEngine.stopBgm(false, true);
      } else if (nextId === "slide-2") {
        if (typeof setYagaLightsOut === "function") setYagaLightsOut(false);
        if (typeof audioEngine !== "undefined") audioEngine.stopBgm(false, true);
      } else if (nextId === "slide-a5-diamant") {
        if (typeof setDiamantTreeLit === "function") setDiamantTreeLit(false);
        if (typeof audioEngine !== "undefined") audioEngine.stopBgm(false, true);
      } else if (nextId === "slide-1") {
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

    if (currentSlideId() !== "slide-1") window.clearTimeout(heroTimerId);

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

  function isSlideVisible(indexOrId) {
    if (isControllerWindow) return false;
    const index = typeof indexOrId === "string" ? slides.findIndex((s) => s.id === indexOrId) : indexOrId;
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
    if (!isControllerWindow && currentSlideId() === "slide-1") {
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
      if (currentSlideId() === "slide-1" && !heroManualOverride) {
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
    if (currentSlideId() === "slide-portal") {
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
        alpha: isForeground ? 0.08 + Math.random() * 0.12 : 0.42 + Math.random() * 0.42,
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

    const snowSlideIds = new Set([
      "slide-1",
      "slide-3",
      "slide-last-christmas",
      "slide-c4-french-poem",
      "slide-c4-tombe",
      "slide-c4-german",
      "slide-c4-english-poem",
      "slide-c4-deck-halls",
      "slide-a5-ded-moroz",
      "slide-9",
    ]);

    function render(now) {
      const hasSnowSlide = isContinuous || snowSlideIds.has(currentSlideId());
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
        if (f.plane === "far") {
          ctx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 2.1);
          grad.addColorStop(0, `rgba(255, 250, 240, ${f.alpha})`);
          grad.addColorStop(0.5, `rgba(255, 250, 240, ${f.alpha * 0.38})`);
          grad.addColorStop(1, "rgba(255, 250, 240, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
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
      const hasSnowSlide = isContinuous || snowSlideIds.has(currentSlideId());
      if (hasSnowSlide && !document.hidden && !prefersReducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    });

    rafId = requestAnimationFrame(render);
  }

  // Слайд 4 (Баба Яга): свет гаснет + Тема Бабы Яги
  const slideYagaEl = document.getElementById("slide-2");
  const btnYagaBlackout = document.getElementById("btn-yaga-blackout");
  let yagaLightsOut = false;

  function setYagaLightsOut(forceState) {
    yagaLightsOut = typeof forceState === "boolean" ? forceState : !yagaLightsOut;
    if (slideYagaEl) slideYagaEl.classList.toggle("is-lights-out", yagaLightsOut);
    if (btnYagaBlackout) btnYagaBlackout.classList.toggle("is-playing", yagaLightsOut);
    if (currentSlideId() === "slide-2") {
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
      if (!isSlideVisible("slide-2") || document.hidden) { rafId = 0; ctx.clearRect(0, 0, width, height); return; }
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
      if (isSlideVisible("slide-2") && !document.hidden) {
        if (!rafId) { lastTime = performance.now(); rafId = requestAnimationFrame(render); }
      } else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; ctx.clearRect(0, 0, width, height); }
    };
    activeRafControllers.push(sync);
    sync();
  }

  function initScopedSparkles(canvasId, slideId, rgbPalette, dir = 1, windX = 0, customCount = null) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !stage || isControllerWindow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const count = customCount || (windX ? 96 : 36);
    const isHeavy = count >= 120;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: isHeavy ? 1.8 + Math.random() * 4.4 : windX ? 1.4 + Math.random() * 3.4 : 1.5 + Math.random() * 2.8,
      speedY: (isHeavy ? 42 + Math.random() * 52 : windX ? 34 + Math.random() * 44 : 16 + Math.random() * 24) * dir,
      phase: Math.random() * Math.PI * 2,
      alpha: windX ? 0.34 + Math.random() * 0.56 : 0.28 + Math.random() * 0.56,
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
      if (!isSlideVisible(slideId) || document.hidden) { rafId = 0; ctx.clearRect(0, 0, width, height); return; }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y += (p.speedY / height) * dt;
          p.x += (windX / width + Math.sin(t * 1.1 + p.phase) * 0.018) * dt;
          if (dir > 0 && p.y > 1.04) { p.y = -0.04; p.x = Math.random(); }
          if (dir < 0 && p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
          if (p.x > 1.05) p.x = -0.05;
          if (p.x < -0.05) p.x = 1.05;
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
      if (isSlideVisible(slideId) && !document.hidden) {
        if (!rafId) { lastTime = performance.now(); rafId = requestAnimationFrame(render); }
      } else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; ctx.clearRect(0, 0, width, height); }
    };
    activeRafControllers.push(sync);
    sync();
  }

  function initHeroGoldSparkles() {
    const canvas = document.getElementById("hero-gold-sparkles");
    if (!canvas || !stage || isControllerWindow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    // Редкие золотые искры с медленным мерцанием вокруг карточки
    const sparks = [
      [0.08, 0.24], [0.11, 0.48], [0.07, 0.62], [0.13, 0.16], [0.19, 0.11],
      [0.34, 0.08], [0.66, 0.09], [0.82, 0.12], [0.89, 0.22], [0.92, 0.44],
      [0.91, 0.61], [0.87, 0.17], [0.22, 0.91], [0.42, 0.93], [0.58, 0.92],
      [0.77, 0.90], [0.17, 0.78], [0.83, 0.77],
    ].map(([nx, ny], i) => ({
      nx,
      ny,
      r: 2.2 + (i % 3) * 1.15,
      speed: 0.75 + (i % 5) * 0.18,
      phase: i * 1.37,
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

    function render(now) {
      if (!isSlideVisible("slide-1") || document.hidden) {
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
        return;
      }
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const s of sparks) {
        const px = s.nx * width;
        const py = s.ny * height;
        const wave = prefersReducedMotion ? 0.55 : 0.12 + 0.88 * Math.pow(0.5 + 0.5 * Math.sin(t * s.speed + s.phase), 2.2);
        const halo = ctx.createRadialGradient(px, py, 0, px, py, s.r * 4.2);
        halo.addColorStop(0, `rgba(255, 246, 200, ${0.85 * wave})`);
        halo.addColorStop(0.35, `rgba(247, 201, 72, ${0.42 * wave})`);
        halo.addColorStop(1, "rgba(247, 201, 72, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, s.r * 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Тонкий 4-лучевой блеск в центре искры
        const arm = s.r * (1.8 + 0.9 * wave);
        ctx.strokeStyle = `rgba(255, 249, 219, ${0.75 * wave})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - arm, py);
        ctx.lineTo(px + arm, py);
        ctx.moveTo(px, py - arm);
        ctx.lineTo(px, py + arm);
        ctx.stroke();
      }

      if (!prefersReducedMotion) rafId = requestAnimationFrame(render);
    }

    const sync = () => {
      if (isSlideVisible("slide-1") && !document.hidden) {
        if (!rafId) rafId = requestAnimationFrame(render);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };
    activeRafControllers.push(sync);
    sync();
  }

  initSnowfall();
  initHeroGoldSparkles();
  initYagaCanvas();
  initScopedSparkles("sneg-sparkles-canvas", "slide-3", [[255, 255, 255], [157, 194, 231]], 1);
  initScopedSparkles("lx-sparkles-canvas", "slide-last-christmas", [[247, 201, 72], [250, 234, 206]], 1);
  initScopedSparkles("battle-sparkles-canvas", "slide-dance-battle", [[247, 201, 72], [196, 54, 72], [66, 183, 149]], 1);
  initScopedSparkles("vyuga-blizzard-canvas", "slide-c4-vyuga", [[255, 255, 255], [206, 226, 244], [157, 194, 231]], 1, 165);
  initScopedSparkles("space-sparkles-canvas", "slide-c4-space", [[247, 201, 72], [157, 194, 231], [250, 234, 206]], -1);
  initScopedSparkles("tombe-sparkles-canvas", "slide-c4-tombe", [[255, 255, 255], [247, 201, 72]], 1);
  initScopedSparkles("deck-karaoke-sparkles", "slide-c4-deck-halls", [[247, 201, 72], [250, 234, 206]], 1);
  initScopedSparkles("sneg-heavy-canvas", "slide-a5-sneg-kruzhitsya", [[255, 255, 255], [206, 226, 244], [250, 234, 206]], 1, -54, 156);
  initScopedSparkles("ded-moroz-sparkles", "slide-a5-ded-moroz", [[247, 201, 72], [206, 226, 244], [255, 255, 255]], -1, 0, 48);
  initScopedSparkles("diamant-sparkles", "slide-a5-diamant", [[247, 201, 72], [250, 234, 206], [196, 54, 72]], 1, 0, 52);
  initScopedSparkles("karaoke-sparkles-canvas", "slide-9", [[247, 201, 72], [250, 234, 206]], 1);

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

        if (e?.code === "Space" && currentSlideId() === "slide-1") return;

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



    playBgm(trackId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "play-bgm", trackId }); return; }
      const src = SHOW_CONFIG.audioFiles[trackId];
      if (!src) {
        this.stopBgm(false, true);
        return;
      }
      if (this.activeBgmId === trackId) return;

      if (typeof whatsThisVideo !== "undefined" && whatsThisVideo && !whatsThisVideo.paused) {
        whatsThisVideo.pause();
      }

      let htmlAudio = this.audioCache.get(trackId);
      const isExcerpt = trackId.startsWith("guess-track-");
      if (isExcerpt) {
        const gIdx = SHOW_CONFIG.guessTracks.findIndex((t) => t.id === trackId);
        if (gIdx !== -1) lastGuessTrackIndex = gIdx;
      }
      const syncedCtrl = typeof syncedKaraokes !== "undefined" ? syncedKaraokes.get(trackId) : null;
      const isOneShot = isExcerpt || Boolean(syncedCtrl) || trackId === "dance-battle" || trackId === "baba-yaga-intro";
      if (!htmlAudio) {
        htmlAudio = new Audio();
        htmlAudio.preload = "auto";
        htmlAudio.loop = !isOneShot;
        htmlAudio.src = src;
        if (trackId === "dance-battle" || trackId === "baba-yaga-intro") {
          htmlAudio.onended = () => {
            if (this.activeBgmId === trackId) this.stopBgm(false, false);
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
      const fadeMs = trackId === "baba-yaga-intro" ? 120 : syncedCtrl ? 350 : Math.round(SHOW_CONFIG.audioFadeSeconds * 1000);
      const hardEnd = syncedCtrl?.hardEndSec || 9999;
      if (isExcerpt || (htmlAudio.paused && !syncedCtrl) || htmlAudio.currentTime >= hardEnd - 0.5) {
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
          updateAudioUI(null, `Нет файла: ${trackId}.mp3`);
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
          if (syncedCtrl) syncedCtrl.syncLoop(true);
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
        if (syncedCtrl) syncedCtrl.syncLoop(true);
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
      const syncedCtrl = typeof syncedKaraokes !== "undefined" ? syncedKaraokes.get(trackId) : null;
      if (syncedCtrl) syncedCtrl.syncLoop(false);
      updateAudioUI(null, "MP3: Пауза");
      broadcastState();
    }

    toggleBgm(trackId) {
      if (isControllerWindow) { sendCommandToProjector({ action: "toggle-bgm", trackId }); return; }
      if (this.activeBgmId === trackId) {
        if (typeof syncedKaraokes !== "undefined" && syncedKaraokes.has(trackId)) { this.pauseBgm(trackId); return; }
        this.stopBgm(false, true);
        return;
      }
      return this.playBgm(trackId);
    }

    stopBgm(_unused = false, smoothFade = true) {
      if (isControllerWindow) { sendCommandToProjector({ action: "stop-bgm" }); return; }
      if (this.excerptTimer) { window.clearTimeout(this.excerptTimer); this.excerptTimer = null; }
      this.pendingAutoplayUnlock = null;
      const dyingCtrl = typeof syncedKaraokes !== "undefined" && this.activeBgmId ? syncedKaraokes.get(this.activeBgmId) : null;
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

      if (dyingCtrl) dyingCtrl.resetUi();
      updateAudioUI(null, "MP3: Стоп");
      broadcastState();
    }
  }

  const audioEngine = new MagicSoundEngine();

  var bellsSfxAudio = null;
  function stopSleighBellsSfx() {
    if (!bellsSfxAudio) return;
    bellsSfxAudio.pause();
    bellsSfxAudio.currentTime = 0;
  }

  function playSleighBellsSfx() {
    if (isControllerWindow) { sendCommandToProjector({ action: "bells-sfx" }); return; }
    try {
      if (!bellsSfxAudio) {
        bellsSfxAudio = new Audio("./public/audio/bells-jingling.mp3");
        bellsSfxAudio.preload = "auto";
      }
      bellsSfxAudio.pause();
      bellsSfxAudio.currentTime = 0;
      bellsSfxAudio.volume = Math.max(0.15, Math.min(1, audioEngine.bgmVolume));
      bellsSfxAudio.play().catch(() => {});
      setBadgeText("SFX: Колокольчики");
    } catch (_) {}
  }

  const btnSbBells = document.getElementById("btn-sb-bells");
  if (btnSbBells) btnSbBells.addEventListener("click", (e) => { e.currentTarget.blur(); playSleighBellsSfx(); });

  let magicCtx = null;
  function playMagicSparkleSfx() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!magicCtx) magicCtx = new Ctx();
      if (magicCtx.state === "suspended") magicCtx.resume().catch(() => {});
      const now = magicCtx.currentTime;
      const vol = Math.max(0.18, Math.min(1, audioEngine.bgmVolume));
      const sparkleNotes = [783.99, 987.77, 1174.66, 1479.98, 1567.98, 1975.53, 2349.32, 3135.96];
      sparkleNotes.forEach((freq, idx) => {
        const osc = magicCtx.createOscillator();
        const harmonic = magicCtx.createOscillator();
        const gain = magicCtx.createGain();
        const t0 = now + idx * 0.065;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t0);
        harmonic.type = "triangle";
        harmonic.frequency.setValueAtTime(freq * 2, t0);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(0.13 * vol, t0 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0006, t0 + 1.05);
        osc.connect(gain);
        harmonic.connect(gain);
        gain.connect(magicCtx.destination);
        osc.start(t0);
        harmonic.start(t0);
        osc.stop(t0 + 1.1);
        harmonic.stop(t0 + 1.1);
      });
      setBadgeText("SFX: Магия зажжения ёлки");
    } catch (_) {}
  }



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

    const slideTombeEl = document.getElementById("slide-c4-tombe");
    if (slideTombeEl) slideTombeEl.classList.toggle("is-tombe-live", activeTrackId === "tombe-la-neige");

    const slideA5SnegEl = document.getElementById("slide-a5-sneg-kruzhitsya");
    if (slideA5SnegEl) slideA5SnegEl.classList.toggle("is-sneg-song-live", activeTrackId === "sneg-kruzhitsya");

    const slideDiamantEl = document.getElementById("slide-a5-diamant");
    if (slideDiamantEl) slideDiamantEl.classList.toggle("is-diamant-live", activeTrackId === "diamant");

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



  if (bgmVolumeInput) {
    bgmVolumeInput.addEventListener("input", (e) => {
      audioEngine.setBgmVolume(e.target.value);
      if (typeof whatsThisVideo !== "undefined" && whatsThisVideo) {
        whatsThisVideo.volume = audioEngine.bgmVolume;
      }
    });
  }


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
    if (ctrlHostCue && currentSlideId() === "slide-5") ctrlHostCue.textContent = getHostCue();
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
     8. СЛАЙД 6: 6 ПОДАРОЧНЫХ БИРОК «УГАДАЙ МЕЛОДИЮ»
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
    if (currentSlideId() === "slide-dance-battle") renderContextControls();
  }

  function cycleBattleSideMode() {
    const order = ["mix", "warm", "cool"];
    const next = order[(order.indexOf(battleSideMode) + 1) % order.length];
    setBattleSideMode(next);
  }

  // Слайд 20: Выход Деда Мороза (колокольчики SFX)
  const btnDedBells = document.getElementById("btn-ded-bells");
  if (btnDedBells) btnDedBells.addEventListener("click", (e) => { e.currentTarget.blur(); playSleighBellsSfx(); });

  // Слайд 22: Diamant + зажжение огней на ёлке
  const slideDiamantEl = document.getElementById("slide-a5-diamant");
  const diamantTreeStage = document.getElementById("diamant-tree-stage");
  const diamantLightsWrap = document.getElementById("diamant-tree-lights");
  const btnDiamantTree = document.getElementById("btn-diamant-tree");
  let diamantTreeLit = false;

  if (diamantLightsWrap) {
    const bulbCoords = [
      [49.0, 18.0], [39.0, 26.0], [46.0, 29.5], [60.0, 26.0],
      [33.0, 36.0], [41.2, 38.8], [49.5, 40.0], [57.8, 38.8], [66.0, 36.0],
      [26.5, 47.0], [37.2, 49.8], [49.5, 51.0], [61.8, 49.8], [74.0, 47.0],
      [27.0, 58.0], [33.9, 60.9], [43.8, 62.8], [55.2, 62.8], [66.6, 60.9], [73.5, 58.0],
      [19.5, 70.0], [26.5, 73.0], [38.0, 75.2], [49.5, 76.0], [61.0, 75.2], [72.5, 73.0], [84.0, 70.0],
      [21.0, 80.0], [40.3, 83.5], [59.7, 83.5], [79.0, 80.0],
    ];
    bulbCoords.forEach(([x, y], idx) => {
      const dot = document.createElement("span");
      dot.className = "diamant-bulb";
      dot.style.setProperty("--bx", `${x}%`);
      dot.style.setProperty("--by", `${y}%`);
      dot.style.setProperty("--b-idx", String(idx));
      dot.style.setProperty("--tw-dur", `${(1.8 + ((idx * 17) % 14) / 10).toFixed(2)}s`);
      dot.style.setProperty("--tw-delay", `${(-((idx * 23) % 20) / 10).toFixed(2)}s`);
      diamantLightsWrap.appendChild(dot);
    });
  }

  function setDiamantTreeLit(forceState, playChime = false) {
    diamantTreeLit = typeof forceState === "boolean" ? forceState : !diamantTreeLit;
    if (slideDiamantEl) slideDiamantEl.classList.toggle("is-tree-lit", diamantTreeLit);
    if (btnDiamantTree) btnDiamantTree.classList.toggle("is-playing", diamantTreeLit);
    if (diamantTreeLit && playChime) playMagicSparkleSfx();
    if (currentSlideId() === "slide-a5-diamant") {
      renderContextControls();
      broadcastState();
    }
  }

  if (diamantTreeStage) diamantTreeStage.addEventListener("click", () => setDiamantTreeLit(undefined, true));
  if (btnDiamantTree) btnDiamantTree.addEventListener("click", (e) => { e.currentTarget.blur(); setDiamantTreeLit(undefined, true); });

  /* =========================================================
     9. КОНТЕКСТ В ПУЛЬТЕ И ГОРЯЧИЕ КЛАВИШИ ВЕДУЩЕГО
     ========================================================= */
  function renderContextControls() {
    if (!sbContextButtons) return;
    const actionsBySlideId = {
      "slide-1": [
        { label: "Сменить фразу (Space)", run: () => (isControllerWindow ? sendCommandToProjector({ action: "slide-primary" }) : toggleHeroPhrase()), primary: true },
        { label: "Deck The Halls (Cover)", bgm: "deck-the-halls-cover" },
      ],
      "slide-portal": [
        { label: "След. кадр (Space)", run: () => (isControllerWindow ? sendCommandToProjector({ action: "slide-primary" }) : setPortalStep(portalStep + 1)), primary: true },
        { label: "1 · Дом", active: portalStep === 0, run: () => (isControllerWindow ? sendCommandToProjector({ action: "portal-step", step: 0 }) : setPortalStep(0)) },
        { label: "2 · Хогвартс", active: portalStep === 1, run: () => (isControllerWindow ? sendCommandToProjector({ action: "portal-step", step: 1 }) : setPortalStep(1)) },
        { label: "3 · Дом", active: portalStep === 2, run: () => (isControllerWindow ? sendCommandToProjector({ action: "portal-step", step: 2 }) : setPortalStep(2)) },
      ],
      "slide-3": [
        { label: "Sam Brown — Stop! (Space)", bgm: "sam-brown-stop", primary: true },
      ],
      "slide-2": [
        { label: "Выход Бабы Яги (Space)", bgm: "baba-yaga-intro", primary: true },
        { label: "Тема Бабы Яги (B)", bgm: "baba-yaga-theme" },
        { label: yagaLightsOut ? "Вернуть свет (R)" : "Свет гаснет (R)", active: yagaLightsOut, run: () => (isControllerWindow ? sendCommandToProjector({ action: "yaga-lights" }) : setYagaLightsOut()) },
      ],
      "slide-4": [
        { label: "Ça n'arrive qu'aux autres (Space)", bgm: "ca-narrive-quaux-autres", primary: true },
      ],
      "slide-5": [
        { label: "← Назад", run: () => stepQuiz(-1) },
        { label: "Дальше (Space)", run: () => stepQuiz(1), primary: true },
      ],
      "slide-6": [
        ...SHOW_CONFIG.guessTracks.map((t) => ({ label: `${t.num} · ${t.title}`, bgm: t.id })),
        { label: "Раскрыть активный (R)", run: () => revealGuessCol(lastGuessTrackIndex), primary: true },
      ],
      "slide-last-christmas": [
        { label: "Старт / Пауза Last Christmas (Space)", bgm: "last-christmas", primary: true },
        { label: "↺ Сначала", run: () => (isControllerWindow ? sendCommandToProjector({ action: "restart-synced", trackId: "last-christmas" }) : syncedKaraokes.get("last-christmas")?.restart()) },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      "slide-dance-battle": [
        { label: "▶ / ■ Старт баттла (Space)", bgm: "dance-battle", primary: true },
        { label: "Свет: Оба", active: battleSideMode === "mix", run: () => setBattleSideMode("mix") },
        { label: "Macarena (Красный)", active: battleSideMode === "warm", run: () => setBattleSideMode("warm") },
        { label: "Jerusalema (Бирюза)", active: battleSideMode === "cool", run: () => setBattleSideMode("cool") },
      ],
      "slide-c4-vyuga": [
        { label: "Старт / Пауза «Январская вьюга» (Space)", bgm: "zvenit-yanvarskaya-vyuga", primary: true },
        { label: "↺ Сначала", run: () => (isControllerWindow ? sendCommandToProjector({ action: "restart-synced", trackId: "zvenit-yanvarskaya-vyuga" }) : syncedKaraokes.get("zvenit-yanvarskaya-vyuga")?.restart()) },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      "slide-c4-tombe": [
        { label: "Tombe la neige (Space)", bgm: "tombe-la-neige", primary: true },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      "slide-c4-whats-this": [
        { label: "▶ / ⏸ Старт / Пауза видео (Space)", run: () => (isControllerWindow ? sendCommandToProjector({ action: "video-toggle" }) : toggleWhatsThisVideo()), primary: true },
        { label: "↺ Сначала", run: () => (isControllerWindow ? sendCommandToProjector({ action: "video-restart" }) : restartWhatsThisVideo()) },
        { label: "■ Стоп видео", run: () => (isControllerWindow ? sendCommandToProjector({ action: "video-stop" }) : stopWhatsThisVideo()) },
      ],
      "slide-c4-deck-halls": [
        { label: "Старт / Пауза Deck The Halls (Space)", bgm: "deck-the-halls-karaoke", primary: true },
        { label: "↺ Сначала", run: () => (isControllerWindow ? sendCommandToProjector({ action: "restart-synced", trackId: "deck-the-halls-karaoke" }) : syncedKaraokes.get("deck-the-halls-karaoke")?.restart()) },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      "slide-a5-sneg-kruzhitsya": [
        { label: "Старт / Пауза «Снег кружится» (Space)", bgm: "sneg-kruzhitsya", primary: true },
        { label: "↺ Сначала", run: () => (isControllerWindow ? sendCommandToProjector({ action: "restart-synced", trackId: "sneg-kruzhitsya" }) : syncedKaraokes.get("sneg-kruzhitsya")?.restart()) },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      "slide-a5-ded-moroz": [
        { label: "🔔 Звон колокольчиков (Space / B)", run: () => playSleighBellsSfx(), primary: true },
      ],
      "slide-a5-diamant": [
        { label: "▶ / ■ Diamant (Space)", bgm: "diamant", primary: true },
        { label: diamantTreeLit ? "Погасить огни (R)" : "🎄 Зажечь ёлку (R)", active: diamantTreeLit, run: () => (isControllerWindow ? sendCommandToProjector({ action: "diamant-tree" }) : setDiamantTreeLit(undefined, true)) },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
      "slide-9": [
        { label: "Старт / Пауза финала (Space)", bgm: "we-wish-karaoke", primary: true },
        { label: "↺ Сначала", run: () => (isControllerWindow ? sendCommandToProjector({ action: "restart-synced", trackId: "we-wish-karaoke" }) : syncedKaraokes.get("we-wish-karaoke")?.restart()) },
        { label: "■ Стоп (M)", run: () => audioEngine.stopBgm(false, true) },
      ],
    };

    const list = actionsBySlideId[currentSlideId()] || [];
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
    const sid = currentSlideId();
    if (sid === "slide-1") toggleHeroPhrase();
    else if (sid === "slide-portal") setPortalStep(portalStep + 1);
    else if (sid === "slide-3") audioEngine.toggleBgm("sam-brown-stop");
    else if (sid === "slide-2") audioEngine.toggleBgm("baba-yaga-intro");
    else if (sid === "slide-4") audioEngine.toggleBgm("ca-narrive-quaux-autres");
    else if (sid === "slide-5") handleQuizAdvance();
    else if (sid === "slide-6") audioEngine.toggleBgm(SHOW_CONFIG.guessTracks[lastGuessTrackIndex]?.id || "guess-track-1");
    else if (sid === "slide-last-christmas") audioEngine.toggleBgm("last-christmas");
    else if (sid === "slide-dance-battle") audioEngine.toggleBgm("dance-battle");
    else if (sid === "slide-c4-vyuga") audioEngine.toggleBgm("zvenit-yanvarskaya-vyuga");
    else if (sid === "slide-c4-tombe") audioEngine.toggleBgm("tombe-la-neige");
    else if (sid === "slide-c4-whats-this") toggleWhatsThisVideo();
    else if (sid === "slide-c4-deck-halls") audioEngine.toggleBgm("deck-the-halls-karaoke");
    else if (sid === "slide-a5-sneg-kruzhitsya") audioEngine.toggleBgm("sneg-kruzhitsya");
    else if (sid === "slide-a5-ded-moroz") playSleighBellsSfx();
    else if (sid === "slide-a5-diamant") audioEngine.toggleBgm("diamant");
    else if (sid === "slide-9") audioEngine.toggleBgm("we-wish-karaoke");
  }

  function runQuickTrackHotkey(slotIndex) {
    if (isControllerWindow) { sendCommandToProjector({ action: "quick-track", slotIndex }); return; }
    if (currentSlideId() === "slide-6" && SHOW_CONFIG.guessTracks[slotIndex]) {
      lastGuessTrackIndex = slotIndex;
      audioEngine.toggleBgm(SHOW_CONFIG.guessTracks[slotIndex].id);
      return;
    }
    const trackOrder = [
      "deck-the-halls-cover",
      null,
      "sam-brown-stop",
      "baba-yaga-theme",
      "ca-narrive-quaux-autres",
      "last-christmas",
      "dance-battle",
      "zvenit-yanvarskaya-vyuga",
      "tombe-la-neige",
    ];
    if (trackOrder[slotIndex]) audioEngine.toggleBgm(trackOrder[slotIndex]);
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
    } else if (/^Digit[1-9]$/.test(e.code)) {
      e.preventDefault(); runQuickTrackHotkey(Number(e.code.replace("Digit", "")) - 1);
    } else if (e.code === "KeyR") {
      e.preventDefault();
      const sid = currentSlideId();
      if (sid === "slide-2") setYagaLightsOut();
      else if (sid === "slide-6") revealGuessCol(lastGuessTrackIndex);
      else if (sid === "slide-dance-battle") cycleBattleSideMode();
      else if (sid === "slide-a5-diamant") setDiamantTreeLit(undefined, true);
    } else if (e.code === "KeyB") {
      e.preventDefault();
      const sid = currentSlideId();
      if (sid === "slide-2") audioEngine.toggleBgm("baba-yaga-theme");
      else if (sid === "slide-a5-ded-moroz") playSleighBellsSfx();
    }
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
        else if (msg.action === "play-bgm") audioEngine.playBgm(msg.trackId);
        else if (msg.action === "portal-step") setPortalStep(msg.step);
        else if (msg.action === "yaga-lights") setYagaLightsOut();
        else if (msg.action === "diamant-tree") setDiamantTreeLit(undefined, true);
        else if (msg.action === "bells-sfx") playSleighBellsSfx();
        else if (msg.action === "pause-bgm") audioEngine.pauseBgm(msg.trackId);
        else if (msg.action === "stop-bgm") audioEngine.stopBgm(false, true);
        else if (msg.action === "restart-synced") syncedKaraokes.get(msg.trackId)?.restart();
        else if (msg.action === "video-toggle") toggleWhatsThisVideo();
        else if (msg.action === "video-restart") restartWhatsThisVideo();
        else if (msg.action === "video-stop") stopWhatsThisVideo();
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
      if (!isSlideVisible("slide-7") || document.hidden) { rafId = 0; particles.length = 0; ctx.clearRect(0, 0, width, height); return; }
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
      if (isSlideVisible("slide-7") && !document.hidden) {
        if (!rafId) { lastTime = performance.now(); burstTimer = 0.06; rafId = requestAnimationFrame(render); }
      } else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; particles.length = 0; ctx.clearRect(0, 0, width, height); }
    };
    activeRafControllers.push(sync);
    sync();
  }
  initFireworks();

  /* =========================================================
     11. СИНХРОНИЗИРОВАННОЕ КАРАОКЕ ПО MP3 (ОБЩИЙ ДВИЖОК)
     ========================================================= */
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  };

  function clearWordRecord(word) {
    if (word.state !== "idle") { word.el.classList.remove("singing", "sung", "future"); word.state = "idle"; }
    if (word.fill !== -999) { word.el.style.removeProperty("--syl-progress"); word.fill = -999; }
    if (word.glow !== 0) { word.el.style.removeProperty("--ll-glow"); word.glow = 0; }
    if (word.lift !== 0) { word.el.style.transform = ""; word.lift = 0; }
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

  function createAudioSyncedKaraoke({
    trackId,
    slideEl,
    viewportEl,
    trackEl,
    interludeEl,
    config,
    breaks,
  }) {
    const dots = interludeEl ? Array.from(interludeEl.querySelectorAll(".ll-interlude-dot")) : [];
    const records = [];

    if (trackEl) {
      config.lines.forEach((cfg, index) => {
        const p = document.createElement("p");
        p.className = "lyric-line future";
        p.dataset.lyricIdx = String(index);

        const wordSpecs = Array.isArray(cfg.words) && cfg.words.length ? cfg.words : null;
        const rawWords = wordSpecs ? wordSpecs.map((w) => w.text) : cfg.text.split(/\s+/).filter(Boolean);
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

          let wStart;
          let wEnd;
          if (wordSpecs) {
            wStart = wordSpecs[wIdx].startSec * 1000;
            wEnd = Math.max(wStart + 40, wordSpecs[wIdx].endSec * 1000);
          } else {
            const weight = Math.max(2, wordText.length) / totalChars;
            const wDur = Math.max(180, duration * weight);
            wStart = wCursor;
            wEnd = wIdx === rawWords.length - 1 ? end : wStart + wDur;
            wCursor = wEnd;
          }
          return { el: span, start: wStart, end: wEnd, state: "idle", fill: -999, glow: 0, lift: 0 };
        });

        if (cfg.echo) {
          const echoSpan = document.createElement("span");
          echoSpan.className = "lyric-echo";
          echoSpan.textContent = cfg.echo;
          p.appendChild(echoSpan);
        }

        trackEl.appendChild(p);
        records.push({ index, el: p, start, end, state: "future", words });
      });
    }

    let rafId = 0;
    let activeIdx = -1;

    function centerEl(targetEl) {
      if (!viewportEl || !trackEl || !targetEl) return;
      if (viewportEl.scrollTop !== 0) viewportEl.scrollTop = 0;
      const targetY = Math.round(viewportEl.clientHeight * 0.42 - (targetEl.offsetTop + targetEl.offsetHeight / 2));
      trackEl.style.setProperty("--karaoke-y", `${targetY}px`);
    }

    function findBreak(sec) {
      return breaks.find((b) => sec >= b.startSec && sec < b.endSec) || null;
    }

    function updateBreakDots(activeBreak, progressMs) {
      if (!interludeEl) return;
      interludeEl.classList.toggle("active", Boolean(activeBreak));
      if (!activeBreak) {
        dots.forEach((d) => { d.classList.remove("lit"); d.style.transform = ""; });
        return;
      }
      const spanStart = (activeBreak.dotStartSec ?? activeBreak.startSec) * 1000;
      const spanLen = Math.max(500, ((activeBreak.dotEndSec ?? activeBreak.endSec) - (activeBreak.dotStartSec ?? activeBreak.startSec)) * 1000);
      const p = clamp01((progressMs - spanStart) / spanLen);
      dots.forEach((dot, i) => {
        const s = i / dots.length;
        const e = (i + 1) / dots.length;
        dot.classList.toggle("lit", p >= s);
        const lift = p >= s && p < e && !prefersReducedMotion ? Math.sin(((p - s) / (e - s)) * Math.PI) * 7 : 0;
        dot.style.transform = lift === 0 ? "" : `translate3d(0, ${(-lift).toFixed(2)}px, 0)`;
      });
    }

    function applyProgress(timeSec, isRunning) {
      const progressMs = timeSec * 1000;
      const activeBreak = isRunning ? findBreak(timeSec) : null;

      updateBreakDots(activeBreak, progressMs);

      let nextIdx = -1;
      if (activeBreak) {
        nextIdx = -1;
      } else if (records.length) {
        for (let i = 0; i < records.length; i++) {
          const rec = records[i];
          if (progressMs >= rec.start && progressMs < rec.end) { nextIdx = i; break; }
          if (progressMs >= rec.end && i < records.length - 1 && progressMs < records[i + 1].start) { nextIdx = i; break; }
        }
        if (progressMs >= records[records.length - 1].end) nextIdx = records.length - 1;
      }

      if (nextIdx !== activeIdx) {
        activeIdx = nextIdx;
        records.forEach((rec, i) => {
          rec.el.classList.remove("active", "past", "future");
          if (i === activeIdx) { rec.state = "active"; rec.el.classList.add("active"); }
          else if (activeIdx >= 0 ? i < activeIdx : progressMs >= rec.end) { rec.state = "past"; rec.el.classList.add("past"); rec.words.forEach(clearWordRecord); }
          else { rec.state = "future"; rec.el.classList.add("future"); rec.words.forEach(clearWordRecord); }
        });
        if (activeIdx >= 0) centerEl(records[activeIdx].el);
        else if (activeBreak?.centerIdx !== undefined && records[activeBreak.centerIdx]) centerEl(records[activeBreak.centerIdx].el);
        else centerEl(interludeEl);
      }
      if (activeIdx >= 0) updateRecordWords(records[activeIdx], progressMs);
    }

    function resetUi() {
      if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
      activeIdx = -1;
      if (slideEl) slideEl.classList.remove("is-started");
      if (trackEl) trackEl.style.removeProperty("--karaoke-y");
      records.forEach((rec) => { rec.state = "future"; rec.el.classList.remove("active", "past"); rec.el.classList.add("future"); rec.words.forEach(clearWordRecord); });
      updateBreakDots(null, -1);
    }

    function restart() {
      const audio = audioEngine.audioCache.get(trackId);
      if (audio) audio.currentTime = 0;
      resetUi();
      audioEngine.playBgm(trackId);
    }

    function tick() {
      const audio = audioEngine.audioCache.get(trackId);
      if (audioEngine.activeBgmId !== trackId || !audio) { rafId = 0; return; }
      const cur = audio.currentTime || 0;
      const { fadeOutStartSec, hardEndSec } = config;

      if (cur >= hardEndSec) {
        audioEngine.stopBgm(false, false);
        rafId = 0;
        return;
      }

      if (cur >= fadeOutStartSec && !audioEngine.htmlFadeRafs.has(audio)) {
        const k = Math.max(0, 1 - (cur - fadeOutStartSec) / Math.max(0.2, hardEndSec - fadeOutStartSec));
        audio.volume = audioEngine.bgmVolume * k;
      }

      applyProgress(cur, true);
      rafId = window.requestAnimationFrame(tick);
    }

    function syncLoop(running) {
      if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
      if (slideEl) slideEl.classList.toggle("is-started", running);
      if (running) {
        activeIdx = -2;
        const audio = audioEngine.audioCache.get(trackId);
        applyProgress(audio?.currentTime || 0, true);
        rafId = window.requestAnimationFrame(tick);
      }
    }

    records.forEach((rec) => {
      rec.el.addEventListener("click", () => {
        const seekSec = rec.start / 1000;
        let audio = audioEngine.audioCache.get(trackId);
        if (!audio) {
          audioEngine.playBgm(trackId);
          audio = audioEngine.audioCache.get(trackId);
        }
        if (audio) {
          audio.currentTime = seekSec;
          if (audioEngine.activeBgmId !== trackId) audioEngine.playBgm(trackId);
          else applyProgress(seekSec, true);
        }
      });
    });

    return { trackId, hardEndSec: config.hardEndSec, syncLoop, resetUi, restart };
  }

  const syncedKaraokes = new Map();

  const lastChristmasCtrl = createAudioSyncedKaraoke({
    trackId: "last-christmas",
    slideEl: document.getElementById("slide-last-christmas"),
    viewportEl: document.getElementById("lx-viewport"),
    trackEl: document.getElementById("lx-lyrics"),
    interludeEl: document.getElementById("lx-interlude"),
    config: SHOW_CONFIG.lastChristmas,
    breaks: [
      { startSec: 0, endSec: 4, label: "Вступление… 00:00–00:18", dotStartSec: 0, dotEndSec: 18 },
      { startSec: 4, endSec: 18, labelPrefix: "Вокализы (ah / oh)", dotStartSec: 0, dotEndSec: 18 },
      { startSec: 54, endSec: 72, labelPrefix: "Проигрыш", dotStartSec: 54, dotEndSec: 72, centerIdx: 8 },
    ],
  });
  syncedKaraokes.set("last-christmas", lastChristmasCtrl);

  const vyugaCtrl = createAudioSyncedKaraoke({
    trackId: "zvenit-yanvarskaya-vyuga",
    slideEl: document.getElementById("slide-c4-vyuga"),
    viewportEl: document.getElementById("vyuga-viewport"),
    trackEl: document.getElementById("vyuga-lyrics"),
    interludeEl: document.getElementById("vyuga-interlude"),
    config: SHOW_CONFIG.zvenitVyuga,
    breaks: SHOW_CONFIG.zvenitVyuga.breaks,
  });
  syncedKaraokes.set("zvenit-yanvarskaya-vyuga", vyugaCtrl);

  const deckHallsCtrl = createAudioSyncedKaraoke({
    trackId: "deck-the-halls-karaoke",
    slideEl: document.getElementById("slide-c4-deck-halls"),
    viewportEl: document.getElementById("deck-viewport"),
    trackEl: document.getElementById("deck-lyrics"),
    interludeEl: document.getElementById("deck-interlude"),
    config: SHOW_CONFIG.deckHallsKaraoke,
    breaks: SHOW_CONFIG.deckHallsKaraoke.breaks,
  });
  syncedKaraokes.set("deck-the-halls-karaoke", deckHallsCtrl);

  const weWishCtrl = createAudioSyncedKaraoke({
    trackId: "we-wish-karaoke",
    slideEl: document.getElementById("slide-9"),
    viewportEl: document.getElementById("karaoke-viewport"),
    trackEl: document.getElementById("karaoke-lyrics"),
    interludeEl: document.getElementById("karaoke-interlude"),
    config: SHOW_CONFIG.weWishKaraoke,
    breaks: SHOW_CONFIG.weWishKaraoke.breaks,
  });
  syncedKaraokes.set("we-wish-karaoke", weWishCtrl);

  const snegCtrl = createAudioSyncedKaraoke({
    trackId: "sneg-kruzhitsya",
    slideEl: document.getElementById("slide-a5-sneg-kruzhitsya"),
    viewportEl: document.getElementById("sneg-viewport"),
    trackEl: document.getElementById("sneg-lyrics"),
    interludeEl: document.getElementById("sneg-interlude"),
    config: SHOW_CONFIG.snegKruzhitsya,
    breaks: SHOW_CONFIG.snegKruzhitsya.breaks,
  });
  syncedKaraokes.set("sneg-kruzhitsya", snegCtrl);

  /* =========================================================
     12. СЛАЙД 15: ВИДЕО «WHAT'S THIS?» (ПРОСТО ЗАПУСК)
     ========================================================= */
  const whatsThisVideo = document.getElementById("whats-this-video");
  const btnWhatsThisToggle = document.getElementById("btn-whats-this-toggle");
  const btnWhatsThisRestart = document.getElementById("btn-whats-this-restart");

  function toggleWhatsThisVideo() {
    if (!whatsThisVideo) return;
    if (whatsThisVideo.paused || whatsThisVideo.ended) {
      audioEngine.stopBgm(false, false);
      whatsThisVideo.volume = audioEngine.bgmVolume;
      whatsThisVideo.play().catch(() => {});
    } else {
      whatsThisVideo.pause();
    }
  }

  function restartWhatsThisVideo() {
    if (!whatsThisVideo) return;
    audioEngine.stopBgm(false, false);
    whatsThisVideo.currentTime = 0;
    whatsThisVideo.volume = audioEngine.bgmVolume;
    whatsThisVideo.play().catch(() => {});
  }

  function stopWhatsThisVideo() {
    if (!whatsThisVideo) return;
    whatsThisVideo.pause();
    whatsThisVideo.currentTime = 0;
    if (ctrlHostCue && currentSlideId() === "slide-c4-whats-this") {
      ctrlHostCue.textContent = getHostCue();
    }
  }

  if (whatsThisVideo) {
    whatsThisVideo.addEventListener("click", toggleWhatsThisVideo);
    whatsThisVideo.addEventListener("play", () => {
      if (btnWhatsThisToggle) btnWhatsThisToggle.classList.add("is-playing");
      setBadgeText("VIDEO: What's This?");
      broadcastState();
    });
    whatsThisVideo.addEventListener("pause", () => {
      if (btnWhatsThisToggle) btnWhatsThisToggle.classList.remove("is-playing");
      setBadgeText("VIDEO: Пауза");
      broadcastState();
    });
    whatsThisVideo.addEventListener("ended", () => {
      if (btnWhatsThisToggle) btnWhatsThisToggle.classList.remove("is-playing");
      setBadgeText("VIDEO: Завершено");
      broadcastState();
    });
  }

  if (btnWhatsThisToggle) {
    btnWhatsThisToggle.addEventListener("click", (e) => {
      e.currentTarget.blur();
      toggleWhatsThisVideo();
    });
  }
  if (btnWhatsThisRestart) {
    btnWhatsThisRestart.addEventListener("click", (e) => {
      e.currentTarget.blur();
      restartWhatsThisVideo();
    });
  }

  if (!isControllerWindow && currentSlideId() === "slide-1" && !heroTitle?.classList.contains("is-revealed")) {
    audioEngine.playBgm("deck-the-halls-cover");
  }
})();
