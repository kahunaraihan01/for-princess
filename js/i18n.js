/* =============================================
   I18N.JS — Language Switch (EN ↔ ID)
   ============================================= */

const i18n = (() => {
  let currentLang = 'en';

  const translations = {
    en: {
      // Intro
      'gift-hint': '✨ tap here to open donitaa ✨',

      // Hero
      'hero-eyebrow': 'a love letter in bloom',
      'hero-line1': 'For You,',
      'hero-line2': 'My Donita',
      'hero-sub': 'Every petal holds a whisper of how much you mean to me.',
      'scroll-btn': 'Scroll to discover',

      // Message
      'msg-label': 'from my heart',
      'msg-title': 'Donita, you are my<br/><em>wildest dream</em><br/>come true.',
      'msg-body-1': 'In a world full of ordinary moments, you are the extraordinary one. The way you laugh, the way you care, the way you simply exist — it fills every corner of my world with something I never knew I needed.',
      'msg-body-2': 'These flowers are not enough. No words ever could be. But they carry every unspoken feeling I hold for you, pressed between their petals like tiny love letters waiting to be found.',
      'msg-signature': '— Always yours 🌹',

      // Reasons
      'reasons-eyebrow': 'a thousand reasons why',
      'reasons-title': 'Why I Love You, <em>Donitaa</em>',
      'reason-1-title': 'Your Smile',
      'reason-1-desc': 'It lights up every room and every corner of my heart simultaneously.',
      'reason-2-title': 'Your Soul',
      'reason-2-desc': 'Rare, genuine, and more beautiful than any flower ever grown.',
      'reason-3-title': 'Your Kindness',
      'reason-3-desc': 'The way you love the world makes me want to be better every single day.',
      'reason-4-title': 'Your Laughter',
      'reason-4-desc': 'The best sound in the universe. My favourite melody, always.',
      'reason-5-title': 'Your Strength',
      'reason-5-desc': 'You carry so much grace through everything. I admire you endlessly.',
      'reason-6-title': 'Simply You',
      'reason-6-desc': 'Every version of you, every moment — you are more than enough.',

      // Garden
      'garden-eyebrow': 'our secret garden',
      'garden-title': 'A Garden Grown<br/><em>Just For Donita</em>',
      'garden-note': '✨ hover each flower to discover its meaning ✨',
      'flower-rose': 'Rose',
      'flower-rose-meaning': 'Endless Love',
      'flower-cherry': 'Cherry Blossom',
      'flower-cherry-meaning': 'Gentle Beauty',
      'flower-lotus': 'Lotus',
      'flower-lotus-meaning': 'Pure Heart',
      'flower-hibiscus': 'Hibiscus',
      'flower-hibiscus-meaning': 'Delicate Passion',
      'flower-daisy': 'Daisy',
      'flower-daisy-meaning': 'True Devotion',
      'flower-tulip': 'Tulip',
      'flower-tulip-meaning': 'Perfect Happiness',
      'flower-sunflower': 'Sunflower',
      'flower-sunflower-meaning': 'Warmth & Joy',

      // Gallery
      'gallery-eyebrow': 'captured in time',
      'gallery-title': "Donita's Beautiful<br/><em>Moments</em>",
      'gallery-c1': 'you',
      'gallery-c2': 'are',
      'gallery-c3': 'so',
      'gallery-c4': 'beautiful',

      // Finale
      'finale-eyebrow': 'always & forever',
      'finale-title': 'Donita, You Are Loved<br/><em>Beyond Words</em>',
      'finale-body': 'No matter where life takes us, know that somewhere in the universe, there is a garden blooming with every feeling I have ever held for you. You deserve the world. You deserve all the flowers. You deserve everything.',
      'finale-sig': 'Made with love just for Donita, Happy Graduation Day Donitaaa 🤗🤗🌸',

      // Footer
      'footer-text': '🌸From Kahuna, crafted with love & petals for Donitaa🌸',
    },

    id: {
      // Intro
      'gift-hint': '✨ ketuk disini untuk membuka donitaa ✨',

      // Hero
      'hero-eyebrow': 'surat cinta dalam mekar',
      'hero-line1': 'Untukmu,',
      'hero-line2': 'Donitaa-ku',
      'hero-sub': 'Setiap kelopak menyimpan bisikan tentang betapa berartinya kamu bagiku.',
      'scroll-btn': 'Gulir untuk menemukan',

      // Message
      'msg-label': 'dari hatiku',
      'msg-title': 'Donita, kamu adalah<br/><em>mimpi terindahku</em><br/>yang menjadi nyata.',
      'msg-body-1': 'Di dunia yang penuh dengan momen biasa, kamu adalah satu-satunya yang luar biasa. Caramu tertawa, caramu peduli, caramu ada — semuanya mengisi setiap sudut duniaku dengan sesuatu yang tak pernah kusadari aku butuhkan.',
      'msg-body-2': 'Bunga-bunga ini tidak cukup. Tak ada kata yang pernah cukup. Tapi mereka membawa setiap perasaan yang tak terucap yang kusimpan untukmu, terselip di antara kelopaknya seperti surat cinta kecil yang menunggu untuk ditemukan.',
      'msg-signature': '— Selalu milikmu 🌹',

      // Reasons
      'reasons-eyebrow': 'seribu alasan mengapa',
      'reasons-title': 'Mengapa Aku Mencintaimu, <em>Donitaa</em>',
      'reason-1-title': 'Senyummu',
      'reason-1-desc': 'Menerangi setiap ruangan dan setiap sudut hatiku secara bersamaan.',
      'reason-2-title': 'Jiwamu',
      'reason-2-desc': 'Langka, tulus, dan lebih indah dari bunga mana pun yang pernah tumbuh.',
      'reason-3-title': 'Kebaikanmu',
      'reason-3-desc': 'Caramu mencintai dunia membuatku ingin menjadi lebih baik setiap harinya.',
      'reason-4-title': 'Tawamu',
      'reason-4-desc': 'Suara terbaik di alam semesta. Melodi favoritku, selalu.',
      'reason-5-title': 'Kekuatanmu',
      'reason-5-desc': 'Kamu membawa begitu banyak keanggunan dalam segalanya. Aku mengagumimu tanpa henti.',
      'reason-6-title': 'Dirimu Apa Adanya',
      'reason-6-desc': 'Setiap versi dirimu, setiap momen — kamu lebih dari cukup.',

      // Garden
      'garden-eyebrow': 'taman rahasia kita',
      'garden-title': 'Taman yang Tumbuh<br/><em>Hanya Untuk Donita</em>',
      'garden-note': '✨ arahkan kursormu ke bunga untuk menemukan maknanya yaaa ✨',
      'flower-rose': 'Mawar',
      'flower-rose-meaning': 'Cinta Abadi',
      'flower-cherry': 'Bunga Sakura',
      'flower-cherry-meaning': 'Keindahan Lembut',
      'flower-lotus': 'Teratai',
      'flower-lotus-meaning': 'Hati yang Murni',
      'flower-hibiscus': 'Kembang Sepatu',
      'flower-hibiscus-meaning': 'Gairah Halus',
      'flower-daisy': 'Aster',
      'flower-daisy-meaning': 'Kesetiaan Sejati',
      'flower-tulip': 'Tulip',
      'flower-tulip-meaning': 'Kebahagiaan Sempurna',
      'flower-sunflower': 'Bunga Matahari',
      'flower-sunflower-meaning': 'Kehangatan & Keceriaan',

      // Gallery
      'gallery-eyebrow': 'terabadikan dalam waktu',
      'gallery-title': 'Momen Indah<br/><em>Donita</em>',
      'gallery-c1': 'kamu',
      'gallery-c2': 'sangat',
      'gallery-c3': 'begitu',
      'gallery-c4': 'cantik',

      // Finale
      'finale-eyebrow': 'selalu & selamanya',
      'finale-title': 'Donita, Kamu Dicintai<br/><em>Melampaui Kata-kata</em>',
      'finale-body': 'Ke mana pun hidup membawa kita, ketahuilah bahwa di suatu tempat di alam semesta ini, ada taman yang bermekaran dengan setiap perasaan yang pernah kusimpan untukmu. Kamu pantas mendapatkan dunia. Kamu pantas mendapatkan semua bunga. Kamu pantas mendapatkan segalanya.',
      'finale-sig': 'Dibuat dengan cinta, hanya untuk Donita, Selamat Atas Kelulusanmu Donitaaa 🤗🤗🌸',

      // Footer
      'footer-text': '🌸Dari Kahuna, dirangkai dengan cinta & kelopak bunga untuk Donitaa 🌸',
    }
  };

  const applyLang = (lang) => {
    currentLang = lang;
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Update toggle button text
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) {
      const label = btn.querySelector('.lang-label');
      if (label) label.textContent = lang === 'en' ? 'ID' : 'EN';
    }

    // Update html lang attribute
    document.documentElement.lang = lang === 'en' ? 'en' : 'id';
  };

  const toggle = () => {
    applyLang(currentLang === 'en' ? 'id' : 'en');
  };

  const init = () => {
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) btn.addEventListener('click', toggle);
  };

  return { init, toggle, applyLang, getCurrentLang: () => currentLang };
})();

document.addEventListener('DOMContentLoaded', i18n.init);
