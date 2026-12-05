/* Lightweight UI translations for the GhostGames landing page. Language choice is stored locally. */
(function () {
  'use strict';
  var languages = [
    ['vi', 'Tiếng Việt'], ['en', 'English'], ['es', 'Español'], ['zh', '中文'],
    ['hi', 'हिन्दी'], ['pt', 'Português'], ['ar', 'العربية'], ['bn', 'বাংলা'],
    ['ru', 'Русский'], ['ja', '日本語'], ['fr', 'Français'], ['de', 'Deutsch']
  ];
  var text = {
    vi: { language: 'Ngôn ngữ', all: 'Tất cả', zombies: 'Zombie', fps: 'Bắn súng', openWorld: 'Thế giới mở', classics: 'Cổ điển', sports: 'Thể thao', skill: 'Kỹ năng', rpg: 'Nhập vai', strategy: 'Chiến thuật', arcade: 'Arcade', retro: 'Retro', rom: 'Tải ROM của bạn', playNow: 'Chơi ngay', browseAll: 'Xem tất cả', badge: 'Thư viện game trên trình duyệt', headline1: 'Chơi game kinh điển', headline2: 'tức thì', sub1: 'Zombie, bắn súng, thế giới mở / không cần cài đặt', sub2: 'Chơi miễn phí ngay trên trình duyệt, sẵn sàng chỉ trong vài giây.', play: 'CHƠI', playNowCard: 'CHƠI NGAY', freeBrowser: 'CHƠI MIỄN PHÍ · TRÊN TRÌNH DUYỆT', gameOfDay: 'Game hôm nay', gameOfDayAria: 'Game hôm nay: {title}. Chơi ngay', ariaPlay: 'Chơi {title}' },
    en: { language: 'Language', all: 'All', zombies: 'Zombies', fps: 'FPS', openWorld: 'Open World', classics: 'Classics', sports: 'Sports', skill: 'Skill', rpg: 'RPG', strategy: 'Strategy', arcade: 'Arcade', retro: 'Retro', rom: 'Load your own ROM', playNow: 'Play now', browseAll: 'Browse all', badge: 'Browser games library', headline1: 'Play the classics', headline2: 'instantly', sub1: 'Zombies, shooters, open worlds / no installs', sub2: 'Free to play in your browser, ready in seconds.', play: 'PLAY', playNowCard: 'PLAY NOW', freeBrowser: 'PLAY FREE · IN BROWSER', gameOfDay: 'Game of the day', gameOfDayAria: 'Game of the day: {title}. Play now', ariaPlay: 'Play {title}' },
    es: { language: 'Idioma', all: 'Todo', zombies: 'Zombis', fps: 'FPS', openWorld: 'Mundo abierto', classics: 'Clásicos', sports: 'Deportes', skill: 'Habilidad', rpg: 'RPG', strategy: 'Estrategia', arcade: 'Arcade', retro: 'Retro', rom: 'Carga tu propia ROM', playNow: 'Jugar ahora', browseAll: 'Ver todos', badge: 'Biblioteca de juegos en navegador', headline1: 'Juega a los clásicos', headline2: 'al instante', sub1: 'Zombis, acción y mundos abiertos / sin instalar', sub2: 'Gratis en tu navegador, listo en segundos.', play: 'JUGAR', playNowCard: 'JUGAR AHORA', freeBrowser: 'GRATIS · EN EL NAVEGADOR', gameOfDay: 'Juego del día', gameOfDayAria: 'Juego del día: {title}. Jugar ahora', ariaPlay: 'Jugar a {title}' },
    zh: { language: '语言', all: '全部', zombies: '僵尸', fps: '射击', openWorld: '开放世界', classics: '经典', sports: '体育', skill: '技巧', rpg: '角色扮演', strategy: '策略', arcade: '街机', retro: '复古', rom: '加载自己的 ROM', playNow: '立即游玩', browseAll: '浏览全部', badge: '浏览器游戏库', headline1: '即刻畅玩', headline2: '经典游戏', sub1: '僵尸、射击、开放世界 / 无需安装', sub2: '浏览器免费畅玩，几秒即可开始。', play: '游玩', playNowCard: '立即游玩', freeBrowser: '免费游玩 · 浏览器即开', gameOfDay: '今日游戏', gameOfDayAria: '今日游戏：{title}。立即游玩', ariaPlay: '游玩 {title}' },
    hi: { language: 'भाषा', all: 'सभी', zombies: 'ज़ॉम्बी', fps: 'शूटर', openWorld: 'ओपन वर्ल्ड', classics: 'क्लासिक', sports: 'खेल', skill: 'कौशल', rpg: 'आरपीजी', strategy: 'रणनीति', arcade: 'आर्केड', retro: 'रेट्रो', rom: 'अपना ROM लोड करें', playNow: 'अभी खेलें', browseAll: 'सभी देखें', badge: 'ब्राउज़र गेम लाइब्रेरी', headline1: 'क्लासिक गेम खेलें', headline2: 'तुरंत', sub1: 'ज़ॉम्बी, शूटर और ओपन वर्ल्ड / इंस्टॉल की ज़रूरत नहीं', sub2: 'ब्राउज़र में मुफ़्त खेलें, कुछ ही सेकंड में तैयार।', play: 'खेलें', playNowCard: 'अभी खेलें', freeBrowser: 'मुफ़्त खेलें · ब्राउज़र में', gameOfDay: 'आज का गेम', gameOfDayAria: 'आज का गेम: {title}। अभी खेलें', ariaPlay: '{title} खेलें' },
    pt: { language: 'Idioma', all: 'Todos', zombies: 'Zumbis', fps: 'Tiro', openWorld: 'Mundo aberto', classics: 'Clássicos', sports: 'Esportes', skill: 'Habilidade', rpg: 'RPG', strategy: 'Estratégia', arcade: 'Arcade', retro: 'Retrô', rom: 'Carregar sua ROM', playNow: 'Jogar agora', browseAll: 'Ver todos', badge: 'Biblioteca de jogos no navegador', headline1: 'Jogue os clássicos', headline2: 'na hora', sub1: 'Zumbis, tiro e mundos abertos / sem instalação', sub2: 'Grátis no navegador, pronto em segundos.', play: 'JOGAR', playNowCard: 'JOGAR AGORA', freeBrowser: 'GRÁTIS · NO NAVEGADOR', gameOfDay: 'Jogo do dia', gameOfDayAria: 'Jogo do dia: {title}. Jogue agora', ariaPlay: 'Jogar {title}' },
    ar: { language: 'اللغة', all: 'الكل', zombies: 'زومبي', fps: 'تصويب', openWorld: 'عالم مفتوح', classics: 'كلاسيكيات', sports: 'رياضة', skill: 'مهارة', rpg: 'ألعاب تقمص الأدوار', strategy: 'استراتيجية', arcade: 'أركيد', retro: 'ريترو', rom: 'حمّل ملف ROM الخاص بك', playNow: 'العب الآن', browseAll: 'تصفح الكل', badge: 'مكتبة ألعاب المتصفح', headline1: 'العب الألعاب الكلاسيكية', headline2: 'فورًا', sub1: 'زومبي وتصويب وعوالم مفتوحة / بلا تثبيت', sub2: 'العب مجانًا في المتصفح، وابدأ خلال ثوانٍ.', play: 'العب', playNowCard: 'العب الآن', freeBrowser: 'مجانًا · في المتصفح', gameOfDay: 'لعبة اليوم', gameOfDayAria: 'لعبة اليوم: {title}. العب الآن', ariaPlay: 'العب {title}' },
    bn: { language: 'ভাষা', all: 'সব', zombies: 'জম্বি', fps: 'শুটার', openWorld: 'ওপেন ওয়ার্ল্ড', classics: 'ক্লাসিক', sports: 'খেলাধুলা', skill: 'দক্ষতা', rpg: 'আরপিজি', strategy: 'কৌশল', arcade: 'আর্কেড', retro: 'রেট্রো', rom: 'নিজের ROM চালু করুন', playNow: 'এখনই খেলুন', browseAll: 'সব দেখুন', badge: 'ব্রাউজার গেম লাইব্রেরি', headline1: 'ক্লাসিক গেম খেলুন', headline2: 'এখনই', sub1: 'জম্বি, শুটার ও ওপেন ওয়ার্ল্ড / ইনস্টল লাগবে না', sub2: 'ব্রাউজারে বিনামূল্যে খেলুন, কয়েক সেকেন্ডেই শুরু।', play: 'খেলুন', playNowCard: 'এখনই খেলুন', freeBrowser: 'বিনামূল্যে · ব্রাউজারে', gameOfDay: 'আজকের গেম', gameOfDayAria: 'আজকের গেম: {title}। এখনই খেলুন', ariaPlay: '{title} খেলুন' },
    ru: { language: 'Язык', all: 'Все', zombies: 'Зомби', fps: 'Шутеры', openWorld: 'Открытый мир', classics: 'Классика', sports: 'Спорт', skill: 'Навыки', rpg: 'РПГ', strategy: 'Стратегии', arcade: 'Аркады', retro: 'Ретро', rom: 'Загрузить свой ROM', playNow: 'Играть', browseAll: 'Все игры', badge: 'Библиотека браузерных игр', headline1: 'Играй в классику', headline2: 'мгновенно', sub1: 'Зомби, шутеры и открытые миры / без установки', sub2: 'Бесплатно в браузере — запуск за секунды.', play: 'ИГРАТЬ', playNowCard: 'ИГРАТЬ', freeBrowser: 'БЕСПЛАТНО · В БРАУЗЕРЕ', gameOfDay: 'Игра дня', gameOfDayAria: 'Игра дня: {title}. Играть', ariaPlay: 'Играть: {title}' },
    ja: { language: '言語', all: 'すべて', zombies: 'ゾンビ', fps: 'シューティング', openWorld: 'オープンワールド', classics: 'クラシック', sports: 'スポーツ', skill: 'スキル', rpg: 'RPG', strategy: 'ストラテジー', arcade: 'アーケード', retro: 'レトロ', rom: 'ROMを読み込む', playNow: '今すぐプレイ', browseAll: 'すべて見る', badge: 'ブラウザーゲームライブラリ', headline1: '名作ゲームを', headline2: 'すぐにプレイ', sub1: 'ゾンビ、シューター、オープンワールド / インストール不要', sub2: 'ブラウザーで無料プレイ。数秒ですぐ開始。', play: 'プレイ', playNowCard: '今すぐプレイ', freeBrowser: '無料 · ブラウザーですぐ', gameOfDay: '今日のゲーム', gameOfDayAria: '今日のゲーム：{title}。今すぐプレイ', ariaPlay: '{title}をプレイ' },
    fr: { language: 'Langue', all: 'Tout', zombies: 'Zombies', fps: 'Tir', openWorld: 'Monde ouvert', classics: 'Classiques', sports: 'Sports', skill: 'Adresse', rpg: 'RPG', strategy: 'Stratégie', arcade: 'Arcade', retro: 'Rétro', rom: 'Charger votre ROM', playNow: 'Jouer', browseAll: 'Tout parcourir', badge: 'Bibliothèque de jeux navigateur', headline1: 'Jouez aux classiques', headline2: 'instantanément', sub1: 'Zombies, jeux de tir et mondes ouverts / sans installation', sub2: 'Gratuit dans votre navigateur, prêt en quelques secondes.', play: 'JOUER', playNowCard: 'JOUER', freeBrowser: 'GRATUIT · DANS LE NAVIGATEUR', gameOfDay: 'Jeu du jour', gameOfDayAria: 'Jeu du jour : {title}. Jouer', ariaPlay: 'Jouer à {title}' },
    de: { language: 'Sprache', all: 'Alle', zombies: 'Zombies', fps: 'Shooter', openWorld: 'Offene Welt', classics: 'Klassiker', sports: 'Sport', skill: 'Geschick', rpg: 'RPG', strategy: 'Strategie', arcade: 'Arcade', retro: 'Retro', rom: 'Eigenes ROM laden', playNow: 'Jetzt spielen', browseAll: 'Alle ansehen', badge: 'Browser-Spielesammlung', headline1: 'Klassiker spielen', headline2: 'sofort', sub1: 'Zombies, Shooter und offene Welten / keine Installation', sub2: 'Kostenlos im Browser spielen und in Sekunden loslegen.', play: 'SPIELEN', playNowCard: 'JETZT SPIELEN', freeBrowser: 'KOSTENLOS · IM BROWSER', gameOfDay: 'Spiel des Tages', gameOfDayAria: 'Spiel des Tages: {title}. Jetzt spielen', ariaPlay: '{title} spielen' }
  };
  var catKeys = { All: 'all', Zombies: 'zombies', FPS: 'fps', 'Open World': 'openWorld', 'Classic Shooter': 'classics', Sports: 'sports', Skill: 'skill', RPG: 'rpg', Strategy: 'strategy', Arcade: 'arcade', Retro: 'retro' };
  var current = 'vi';
  try { var saved = localStorage.getItem('gg:language'); if (text[saved]) current = saved; } catch (_) {}
  function t(key) { return (text[current] && text[current][key]) || text.vi[key] || key; }
  function ensureLanguageSelect() {
    if (document.getElementById('ggLanguage') || !document.body) return;
    if (!document.getElementById('ggLanguageStyle')) {
      var style = document.createElement('style');
      style.id = 'ggLanguageStyle';
      style.textContent = '.gg-language-global{position:fixed;top:76px;right:12px;z-index:400;display:flex;align-items:center;padding:4px;border:1px solid rgba(255,255,255,.14);border-radius:14px;background:rgba(8,12,20,.86);box-shadow:0 8px 24px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.gg-language-global .lang-select{min-width:112px;height:36px;padding:0 24px 0 9px;border:1px solid rgba(255,255,255,.15);border-radius:10px;background:#101722;color:#eafaff;font:500 13px system-ui,sans-serif}.gg-language-global .lang-globe{padding:0 5px;color:#5fe3ff;font-size:15px}@media(max-width:700px){.gg-language-global{top:66px;right:8px}.gg-language-global .lang-select{min-width:100px;height:34px}}';
      document.head.appendChild(style);
    }
    var wrap = document.createElement('label');
    wrap.className = 'gg-language-global';
    wrap.innerHTML = '<span class="lang-globe" aria-hidden="true">◎</span><select class="lang-select" id="ggLanguage"></select>';
    document.body.appendChild(wrap);
  }
  function apply() {
    ensureLanguageSelect();
    document.documentElement.lang = current;
    var ids = { badgeTxt: 'badge', h1a: 'headline1', h1b: 'headline2', sub1: 'sub1', sub2: 'sub2', ctaLabel: 'playNow', vpLabel: 'browseAll' };
    Object.keys(ids).forEach(function (id) { var el = document.getElementById(id); if (el) el.textContent = t(ids[id]); });
    document.querySelectorAll('#links a').forEach(function (a) {
      var category = a.getAttribute('data-cat');
      var key = catKeys[category];
      var translated = key ? t(key) : (a.getAttribute('href') === 'retro/' ? t('rom') : (a.classList.contains('xc') && category ? t(catKeys[category] || category) : null));
      if (translated && a.textContent !== translated) a.textContent = translated;
    });
    var select = document.getElementById('ggLanguage');
    if (select) {
      if (!select.options.length) languages.forEach(function (item) { var option = document.createElement('option'); option.value = item[0]; option.textContent = item[1]; select.appendChild(option); });
      select.value = current;
      select.setAttribute('aria-label', t('language'));
      select.title = t('language');
    }
  }
  function setLanguage(code) {
    if (!text[code]) return;
    current = code;
    try { localStorage.setItem('gg:language', code); } catch (_) {}
    apply();
    document.dispatchEvent(new CustomEvent('gg:languagechange', { detail: { language: current } }));
  }
  window.GG_I18N = { t: t, getLanguage: function () { return current; }, setLanguage: setLanguage, languages: languages };
  function bindLanguageControl() {
    var select = document.getElementById('ggLanguage');
    if (select && !select.dataset.ggLanguageBound) {
      select.dataset.ggLanguageBound = '1';
      select.addEventListener('change', function () { setLanguage(this.value); });
    }
    var links = document.getElementById('links');
    if (links && window.MutationObserver && !links.dataset.ggLanguageObserved) {
      links.dataset.ggLanguageObserved = '1';
      new MutationObserver(function () { apply(); }).observe(links, { childList: true, subtree: true });
    }
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindLanguageControl, { once: true });
  else bindLanguageControl();
  /* This script is loaded after the relevant markup, but keep early application as well. */
  apply();
})();
