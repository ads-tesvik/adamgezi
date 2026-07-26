/* ============================================================
   ADAM GEZİ — Ana Uygulama Kodu
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Her init ayrı try/catch içinde çalışır: bu sayfada olmayan bir
  // elementten (ör. detay sayfalarında langToggle/menuToggle yok)
  // kaynaklanan hata, diğer init'lerin çalışmasını engellemesin.
  const initler = [
    initLanguage,
    applyAdminSiteSettings,
    initNavbar,
    initMobileMenu,
    initSmoothScroll,
    initRezervasyonForm,
    initDavetModal,
    initDetayModal,
    initScrollReveal,
    initDateRestriction,
    initDiscoverCardClicks,
    loadMisafirFotograflar,
  ];

  initler.forEach((fn) => {
    try {
      fn();
    } catch (e) {
      console.warn(`[ADAM Gezi] ${fn.name} çalıştırılamadı:`, e);
    }
  });
});

/* ------------------------------------------------------------------ */
/*  1. ÇOKLU DİL (i18n)                                               */
/* ------------------------------------------------------------------ */

function initLanguage() {
  const currentLang = getCurrentLang();
  updateI18n(currentLang);

  const toggle = document.getElementById('langToggle');
  if (!toggle) return; // Bu sayfada dil butonu yok (ör. detay sayfaları)

  toggle.addEventListener('click', () => {
    const nextLang = getCurrentLang() === 'tr' ? 'en' : 'tr';
    updateI18n(nextLang);
    animateLanguageSwitch();
  });
}

function animateLanguageSwitch() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;
  btn.style.transform = 'scale(0.9)';
  setTimeout(() => (btn.style.transform = ''), 150);
}

/* ------------------------------------------------------------------ */
/*  2. NAVBAR SCROLL EFEKTI                                           */
/* ------------------------------------------------------------------ */

function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ------------------------------------------------------------------ */
/*  3. MOBIL MENÜ                                                     */
/* ------------------------------------------------------------------ */

function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  if (!menuToggle || !mobileMenu || !mobileClose) return;
  const mobileLinks = mobileMenu.querySelectorAll('a');

  function openMenu() {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Escape ile kapat
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      closeMenu();
    }
  });
}

/* ------------------------------------------------------------------ */
/*  4. YUMUŞAK KAYDIRMA                                               */
/* ------------------------------------------------------------------ */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarEl = document.getElementById('navbar');
        const navbarHeight = navbarEl ? navbarEl.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });
}

/* ------------------------------------------------------------------ */
/*  5. REZERVASYON FORMU                                               */
/* ------------------------------------------------------------------ */

function initRezervasyonForm() {
  const form = document.getElementById('rezervasyonForm');
  const mesajDiv = document.getElementById('rezervasyonMesaj');
  const btn = document.getElementById('rezervasyonBtn');
  if (!form) return; // Bu sayfada rezervasyon formu yok (ör. detay sayfaları)

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validasyon
    const adSoyad = document.getElementById('adSoyad').value.trim();
    const eposta = document.getElementById('eposta').value.trim();
    const kisiSayisi = document.getElementById('kisiSayisi').value;
    const turTarihi = document.getElementById('turTarihi').value;

    if (!adSoyad || !eposta || !kisiSayisi || !turTarihi) {
      showMesaj('fill', 'error');
      return;
    }

    // E-posta validasyonu
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
      showMesaj('Lütfen geçerli bir e-posta adresi girin.', 'error');
      return;
    }

    // Loading state
    setFormLoading(true);

    const formData = {
      ad_soyad: adSoyad,
      eposta: eposta,
      telefon: document.getElementById('telefon').value.trim(),
      kisi_sayisi: kisiSayisi,
      tur_tarihi: turTarihi,
      tur_tipi: document.getElementById('turTipi').value,
      mesaj: document.getElementById('mesaj').value.trim(),
    };

    const success = await submitRezervasyon(formData);

    setFormLoading(false);

    if (success) {
      showMesaj('success', 'success');
      // Davet mektubu göster
      setTimeout(() => {
        generateDavetMektubu(formData);
      }, 600);
      form.reset();
      setTimeout(() => {
        mesajDiv.classList.add('hidden');
      }, 8000);
    } else {
      showMesaj('error', 'error');
    }
  });
}

/* ------------------------------------------------------------------ */
/*  5B. DAVET MEKTUBU & QR KOD                                        */
/* ------------------------------------------------------------------ */

const ADAM_ADRES = 'Hacettepe Mh. Tanış Sk. No:2/A, Hamamönü Altındağ/Ankara';
const ADAM_MAPS_LINK = 'https://www.google.com/maps/search/Hacettepe+Mahallesi+Tan%C4%B1%C5%9F+Sokak+No:2%2FA+Hamam%C3%B6n%C3%BC+Alt%C4%B1nda%C4%9F+Ankara';
const SITE_URL = window.location.origin + window.location.pathname.replace('index.html', '');

function generateDavetMektubu(formData) {
  const lang = getCurrentLang();
  const turTarihiFormatted = formatTarih(formData.tur_tarihi, lang);
  const turTipiText = formData.tur_tipi === 'ozel-grup'
    ? (lang === 'tr' ? 'Özel Grup Turu' : 'Private Group Tour')
    : (lang === 'tr' ? 'Standart Tur' : 'Standard Tour');

  // QR kod içeriği: site URL + kişi bilgisi + durak linkleri
  const qrData = JSON.stringify({
    site: SITE_URL,
    ad: formData.ad_soyad,
    kisi: formData.kisi_sayisi,
    tarih: formData.tur_tarihi,
    tip: formData.tur_tipi,
    bulusma: ADAM_ADRES,
    maps: ADAM_MAPS_LINK,
    duraklar: {
      hamamonu: SITE_URL + 'kesfet/hamamonu.html',
      hamamarkasi: SITE_URL + 'kesfet/hamamarkasi.html',
      kale: SITE_URL + 'kesfet/ankara-kalesi.html',
    }
  });

  const content = document.getElementById('davetContent');
  content.innerHTML = `
    <div class="davet-header">
      <div class="davet-logo">◆ ADAM <strong>GEZİ</strong></div>
      <h2>${lang === 'tr' ? '🎫 Tur Davet Mektubu' : '🎫 Tour Invitation Letter'}</h2>
      <p class="davet-subtitle">${lang === 'tr' ? 'ADAM Vakfı Kültür Gezileri' : 'ADAM Foundation Cultural Tours'}</p>
    </div>

    <div class="davet-bilgiler">
      <div class="davet-bilgi">
        <div class="bilgi-label">${lang === 'tr' ? 'Misafir' : 'Guest'}</div>
        <div class="bilgi-deger">${escapeHtml(formData.ad_soyad)}</div>
      </div>
      <div class="davet-bilgi">
        <div class="bilgi-label">${lang === 'tr' ? 'Kişi Sayısı' : 'Guests'}</div>
        <div class="bilgi-deger">${formData.kisi_sayisi}</div>
      </div>
      <div class="davet-bilgi">
        <div class="bilgi-label">${lang === 'tr' ? 'Tur Tarihi' : 'Tour Date'}</div>
        <div class="bilgi-deger">${turTarihiFormatted}</div>
      </div>
      <div class="davet-bilgi">
        <div class="bilgi-label">${lang === 'tr' ? 'Tur Tipi' : 'Tour Type'}</div>
        <div class="bilgi-deger">${turTipiText}</div>
      </div>
    </div>

    <div class="davet-qr-section">
      <h4>📱 ${lang === 'tr' ? 'QR Kodu Taratarak Durak İçeriklerine Ulaşın' : 'Scan QR Code for Stop Contents'}</h4>
      <div class="qr-container" id="qrContainer"></div>
      <p class="qr-alt">${lang === 'tr' ? 'Telefonunuzla kodu tarayın, tüm durak noktalarındaki tarihi içeriklere ve haritaya erişin.' : 'Scan with your phone to access historical content at all stops and the map.'}</p>
    </div>

    <div class="davet-bulusma">
      <h4>📍 ${lang === 'tr' ? 'Buluşma Noktası' : 'Meeting Point'}</h4>
      <p><strong>ADAM Vakfı</strong> — ${ADAM_ADRES}</p>
      <p>${lang === 'tr' ? 'Sarı Kadı Cami yanı, Sanat Sokağı karşısı' : 'Next to Sarı Kadı Mosque, across Art Street'}</p>
      <p>⏰ ${lang === 'tr' ? 'Saat: 10:00 (yaklaşık 3 saat)' : 'Time: 10:00 AM (approx. 3 hours)'}</p>
      <a href="${ADAM_MAPS_LINK}" target="_blank" rel="noopener" class="maps-link">🗺️ Google Maps'te Aç</a>
    </div>

    <div style="margin-top:16px; padding:12px 16px; background:var(--color-cream); border-radius:var(--radius-md);">
      <h4 style="font-size:0.9rem; color:var(--color-primary); margin-bottom:8px;">📖 ${lang === 'tr' ? 'Duraklarda Web İçeriklerine Erişim' : 'Access Web Content at Stops'}</h4>
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; font-size:0.8rem;">
        <a href="${SITE_URL}kesfet/hamamonu.html" target="_blank" style="color:var(--color-gold-dark); text-decoration:underline;">🏠 Hamamönü</a>
        <a href="${SITE_URL}kesfet/hamamarkasi.html" target="_blank" style="color:var(--color-gold-dark); text-decoration:underline;">🏛️ Hamamarkası</a>
        <a href="${SITE_URL}kesfet/ankara-kalesi.html" target="_blank" style="color:var(--color-gold-dark); text-decoration:underline;">🏰 Ankara Kalesi</a>
      </div>
      <p style="font-size:0.72rem; color:var(--color-text-muted); margin-top:6px;">${lang === 'tr' ? 'QR kodu taratarak veya yukarıdaki linklere tıklayarak her durak noktasındaki detaylı tarihi içeriklere, görsellere ve bilgilere ulaşabilirsiniz.' : 'Scan the QR code or click the links above to access detailed historical content, images, and information at each stop.'}</p>
    </div>

    <p class="davet-not">${lang === 'tr' ? '📋 Yanınızda rahat yürüyüş ayakkabısı ve hava durumuna uygun kıyafet bulundurmanızı öneririz. Turumuz yağmurlu havada da devam eder.' : '📋 We recommend comfortable walking shoes and weather-appropriate clothing. The tour continues in rainy weather.'}</p>
  `;

  // QR kodu oluştur
  setTimeout(() => {
    const qrContainer = document.getElementById('qrContainer');
    if (qrContainer && window.QRCode) {
      qrContainer.innerHTML = '';
      new QRCode(qrContainer, {
        text: qrData,
        width: 160,
        height: 160,
        colorDark: '#1a2744',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M,
      });
    }
  }, 100);

  // Modalı göster
  const overlay = document.getElementById('davetOverlay');
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Kaydır
  overlay.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* --- Davet modalını kapatma --- */

function initDavetModal() {
  const overlay = document.getElementById('davetOverlay');
  const closeBtn = document.getElementById('davetClose');
  const kapatBtn = document.getElementById('davetKapat');
  if (!overlay) return; // Bu sayfada davet mektubu modalı yok

  function closeDavet() {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeDavet);
  if (kapatBtn) kapatBtn.addEventListener('click', closeDavet);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeDavet();
    });
  }

  // Escape ile kapat
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && !overlay.classList.contains('hidden')) {
      closeDavet();
    }
  });
}

async function submitRezervasyon(data) {
  // Supabase yapılandırılmamışsa demo modu
  if (!supabase) {
    console.log('📋 Demo Modu — Rezervasyon verisi:', data);
    // Demo modunda da başarılı say — kullanıcı deneyimi için
    return true;
  }

  try {
    const { error } = await supabase.from('randevular').insert([data]);

    if (error) {
      console.error('Supabase hatası:', error);
      return false;
    }

    return true;
  } catch (e) {
    console.error('Bağlantı hatası:', e);
    return false;
  }
}

function setFormLoading(isLoading) {
  const btn = document.getElementById('rezervasyonBtn');
  const span = btn.querySelector('span');

  if (isLoading) {
    btn.disabled = true;
    span.innerHTML = '<span class="loading-spinner"></span> Gönderiliyor...';
  } else {
    btn.disabled = false;
    const lang = getCurrentLang();
    span.textContent = t('form.submit', lang);
  }
}

function showMesaj(type, msgType) {
  const mesajDiv = document.getElementById('rezervasyonMesaj');
  mesajDiv.classList.remove('hidden', 'success', 'error');

  const lang = getCurrentLang();

  if (msgType === 'success') {
    mesajDiv.classList.add('success');
    mesajDiv.textContent = t('msg.success', lang);
  } else if (msgType === 'error') {
    mesajDiv.classList.add('error');
    mesajDiv.textContent = t('msg.' + type, lang);
  }

  // Mesaja kaydır
  mesajDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ------------------------------------------------------------------ */
/*  5C. DETAY MODAL (Keşfet kartları tıklanınca)                      */
/* ------------------------------------------------------------------ */

const DETAY_SAYFALAR = {
  'hamamonu': 'kesfet/hamamonu.html',
  'hamamarkasi': 'kesfet/hamamarkasi.html',
  'ankara-kalesi': 'kesfet/ankara-kalesi.html',
};

function initDetayModal() {
  const overlay = document.getElementById('detayOverlay');
  const closeBtn = document.getElementById('detayClose');
  const kapatBtn = document.getElementById('detayKapatBtn');
  if (!overlay) return; // Bu sayfada detay modalı yok

  function closeDetay() {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeDetay);
  if (kapatBtn) kapatBtn.addEventListener('click', closeDetay);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeDetay();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && !overlay.classList.contains('hidden')) {
      closeDetay();
    }
  });
}

function initDiscoverCardClicks() {
  // Tüm "Detaylı Keşif Rehberi →" linklerini yakala
  document.querySelectorAll('.bolge-card .btn-text').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      const slug = extractSlug(href);
      if (slug) openDetayModal(slug);
    });
  });

  // Bolge kartlarının kendilerine tıklanınca da açılsın
  document.querySelectorAll('.bolge-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function(e) {
      // Eğer linke tıklanmadıysa (card'ın başka bir yerine tıklandıysa)
      if (!e.target.closest('a')) {
        const link = this.querySelector('.btn-text');
        if (link) {
          const slug = extractSlug(link.getAttribute('href'));
          if (slug) openDetayModal(slug);
        }
      }
    });
  });
}

function extractSlug(href) {
  if (!href || href === '#') return null;
  const match = href.match(/kesfet\/(.+)\.html/);
  return match ? match[1] : null;
}

async function openDetayModal(slug) {
  const overlay = document.getElementById('detayOverlay');
  const body = document.getElementById('detayModalBody');
  const tamSayfaLink = document.getElementById('detayTamSayfa');

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  body.innerHTML = '<div class="detay-loading">⏳ Yükleniyor...</div>';

  if (tamSayfaLink) tamSayfaLink.href = `kesfet/${slug}.html`;

  // Admin panelinden kaydedilmiş özel içerik var mı kontrol et
  const adminIcerik = JSON.parse(localStorage.getItem('adam_icerik_' + slug) || 'null');

  // Bölge adları
  const bolgeAdlari = {
    'hamamonu': { tr: 'Hamamönü', en: 'Hamamönü', tagTr: 'Kültür & Sanat Rotası', tagEn: 'Culture & Arts Route', descTr: 'Osmanlı\'dan günümüze uzanan restore edilmiş konakları, Arnavut kaldırımlı sokakları, el sanatları atölyeleri ve tarihi camileriyle Ankara\'nın en otantik mahallesi.', descEn: 'Ankara\'s most authentic neighborhood featuring restored Ottoman mansions, cobblestone streets and artisan workshops.' },
    'hamamarkasi': { tr: 'Hamamarkası', en: 'Hamamarkası', tagTr: 'Tarih & Mimari Rotası', tagEn: 'History & Architecture Route', descTr: 'Hamamönü\'nün hemen ardında, restorasyonla yeniden hayat bulan tarihi yapıları ve geleneksel Ankara evleriyle keşfedilmeyi bekleyen saklı hazine.', descEn: 'A hidden gem of restored historic buildings and traditional Ankara houses waiting to be discovered.' },
    'ankara-kalesi': { tr: 'Ankara Kalesi', en: 'Ankara Castle', tagTr: 'Panorama & Tarih Rotası', tagEn: 'Panorama & History Route', descTr: 'MÖ 2. yüzyıldan bugüne uzanan surları, Anadolu Medeniyetleri Müzesi ve panoramik Ankara manzarasıyla şehrin tacı.', descEn: 'The crown of the city with ramparts dating back to the 2nd century BC and the Museum of Anatolian Civilizations.' }
  };

  const bilgi = bolgeAdlari[slug];
  const lang = getCurrentLang();

  // İçerik bloklarını renderla (admin içeriği veya varsayılan)
  let icerikHTML = '';

  if (adminIcerik && adminIcerik.length > 0) {
    // Admin içeriğini renderla
    adminIcerik.forEach(blok => {
      if (blok.tip === 'baslik') {
        icerikHTML += `<h2 style="font-family:var(--font-display);font-size:1.8rem;color:var(--color-primary);margin:40px 0 20px;">${escHtml(blok.icerik)}</h2>`;
      } else if (blok.tip === 'metin') {
        icerikHTML += `<p style="font-size:1rem;color:var(--color-text-light);line-height:1.85;margin-bottom:18px;">${escHtml(blok.icerik)}</p>`;
      } else if (blok.tip === 'gorsel') {
        // Görsel bloğu: URL, IndexedDB gorsel_id, veya fallback
        const wideClass = blok.genis ? 'wide' : '';
        const gorselId = blok.gorsel_id || '';
        const gorselUrl = blok.gorsel_url || '';
        const ack = escHtml(blok.aciklama || '');
        const idx = Date.now() + Math.random(); // unique id for async loading

        icerikHTML += `
          <div style="margin:32px 0;">
            <div style="border-radius:var(--radius-lg);overflow:hidden;aspect-ratio:${blok.genis?'16/9':'4/3'};background:var(--color-cream);position:relative;" id="gorselKonteyner_${idx}">
              <div class="gorsel-fallback" style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--color-text-muted);font-size:0.85rem;">🖼️ ${ack || 'Görsel yükleniyor...'}</div>
              ${ack ? `<span style="position:absolute;bottom:0;left:0;right:0;padding:12px 16px;background:linear-gradient(to top,rgba(0,0,0,0.7),transparent);color:white;font-size:0.8rem;font-weight:500;">${ack}</span>` : ''}
            </div>
          </div>`;

        // Async: IndexedDB'den veya URL'den yükle
        (async () => {
          const container = document.getElementById('gorselKonteyner_' + idx);
          if (!container) return;
          let src = gorselUrl;

          // IndexedDB'de yerel görsel varsa onu kullan
          if (gorselId) {
            try {
              const dbData = await gorselOkuMain(gorselId);
              if (dbData) src = dbData;
            } catch(e) { /* IndexedDB yoksa URL'e düş */ }
          }

          if (src) {
            const img = document.createElement('img');
            img.src = src;
            img.alt = ack;
            img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg);';
            img.onerror = function() { this.style.display = 'none'; };
            img.onload = function() {
              const fb = container.querySelector('.gorsel-fallback');
              if (fb) fb.style.display = 'none';
            };
            container.insertBefore(img, container.firstChild);
          }
        })();
      }
    });
  } else {
    // Varsayılan — statik sayfayı fetch et
    try {
      const url = DETAY_SAYFALAR[slug];
      const response = await fetch(url);
      if (response.ok) {
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const styles = doc.querySelectorAll('style');
        let styleHTML = '';
        styles.forEach(s => { styleHTML += s.outerHTML; });
        const hero = doc.querySelector('.detay-hero');
        const heroHTML = hero ? hero.outerHTML : '';
        const content = doc.querySelector('.detay-content');
        let contentHTML = '';
        if (content) {
          const clone = content.cloneNode(true);
          const geriLink = clone.querySelector('.geri-link');
          if (geriLink) { geriLink.href = '#'; }
          contentHTML = clone.outerHTML;
        }
        body.innerHTML = styleHTML + heroHTML + contentHTML;
        body.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
        document.querySelector('.detay-modal').scrollTop = 0;
        return;
      }
    } catch (e) { /* fallback: dinamik hero ile göster */ }
  }

  // Hero + içerik birleştir
  const heroHTML = `
    <section class="detay-hero" style="min-height:45vh;display:flex;align-items:flex-end;padding:80px 0 40px;color:white;background:linear-gradient(135deg,var(--color-primary-dark),var(--color-primary),#2d1f15);position:relative;">
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(26,39,68,0.9),rgba(26,39,68,0.3));"></div>
      <div style="position:relative;z-index:2;max-width:var(--container-max);margin:0 auto;padding:0 24px;width:100%;">
        <span style="display:inline-block;padding:6px 16px;background:rgba(201,169,110,0.25);color:var(--color-gold-light);border-radius:50px;font-size:0.8rem;font-weight:600;">${lang === 'en' ? bilgi.tagEn : bilgi.tagTr}</span>
        <h1 style="font-family:var(--font-display);font-size:clamp(2rem,5vw,3rem);font-weight:700;margin:16px 0;">${bilgi[lang] || bilgi.tr}</h1>
        <p style="font-size:1.05rem;color:rgba(255,255,255,0.7);max-width:620px;line-height:1.7;">${lang === 'en' ? bilgi.descEn : bilgi.descTr}</p>
      </div>
    </section>
    <div style="padding:48px 40px;max-width:900px;margin:0 auto;">
      ${icerikHTML || '<p style="color:var(--color-text-light);text-align:center;">Bu bölge için henüz içerik eklenmemiş. Admin panelinden içerik ekleyebilirsiniz.</p>'}
      <div style="margin-top:40px;padding:20px;background:var(--color-cream);border-radius:var(--radius-lg);">
        <h4 style="font-size:0.9rem;color:var(--color-primary);margin-bottom:4px;">📍 ${lang === 'tr' ? 'Buluşma Noktası' : 'Meeting Point'}</h4>
        <p style="font-size:0.85rem;color:var(--color-text-light);">ADAM Vakfı, Hacettepe Mh. Tanış Sk. No:2/A, Hamamönü Altındağ/Ankara</p>
        <a href="https://www.google.com/maps/search/Hacettepe+Mahallesi+Tan%C4%B1%C5%9F+Sokak+No:2%2FA+Hamam%C3%B6n%C3%BC+Alt%C4%B1nda%C4%9F+Ankara" target="_blank" style="color:var(--color-gold-dark);font-size:0.85rem;">🗺️ Google Maps'te Aç</a>
      </div>
    </div>
  `;

  body.innerHTML = heroHTML;
  document.querySelector('.detay-modal').scrollTop = 0;
}

// Global escapeHtml fonksiyonu (app.js genelinde kullanılsın)
function escHtml(s) { return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

/* ------------------------------------------------------------------ */
/*  MISAFİR FOTOĞRAFLARI                                              */
/* ------------------------------------------------------------------ */

function loadMisafirFotograflar() {
  const grid = document.getElementById('misafirGrid');
  const empty = document.getElementById('misafirEmpty');
  if (!grid) return;

  const fotograflar = JSON.parse(localStorage.getItem('adam_misafir_fotograflar') || '[]');
  const yayinda = fotograflar.filter(f => f.yayinda !== false);

  if (!yayinda.length) {
    if (empty) empty.style.display = 'block';
    return;
  }

  if (empty) empty.style.display = 'none';

  yayinda.forEach(f => {
    const kart = document.createElement('div');
    kart.className = 'misafir-kart';

    const basHarf = (f.ad_soyad || '?')[0].toUpperCase();
    const isimSinifi = f.ad_soyad ? 'm-isim' : 'm-isim anonim';
    const isim = f.ad_soyad || 'İsimsiz Gezgin';

    kart.innerHTML = `
      <img class="m-foto" src="${escHtml(f.gorsel_url || f.gorsel_data || '')}" alt="${escHtml(f.aciklama || 'Misafir fotoğrafı')}" loading="lazy" onerror="this.remove();this.parentElement.remove();checkMisafirEmpty()">
      <div class="m-bilgi">
        <div class="m-avatar">${basHarf}</div>
        <div>
          <span class="${isimSinifi}">${escHtml(isim)}</span>
          ${f.aciklama ? `<span class="m-aciklama">${escHtml(f.aciklama)}</span>` : ''}
        </div>
      </div>
    `;
    grid.appendChild(kart);
  });

  // Boş kalan kartları temizle
  window.checkMisafirEmpty = function() {
    const kalan = grid.querySelectorAll('.misafir-kart');
    if (!kalan.length && empty) empty.style.display = 'block';
  };
}

// IndexedDB'den admin panelinde yüklenen yerel görseli okuma
function gorselOkuMain(id) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('adamgezi_db', 1);
    req.onsuccess = function() {
      const db = req.result;
      try {
        const tx = db.transaction('gorseller', 'readonly');
        const getReq = tx.objectStore('gorseller').get(id);
        getReq.onsuccess = function() { resolve(getReq.result?.data || null); };
        getReq.onerror = function() { resolve(null); };
      } catch(e) { resolve(null); }
    };
    req.onerror = function() { resolve(null); };
    req.onupgradeneeded = function(e) { e.target.result.createObjectStore('gorseller', { keyPath: 'id' }); };
  });
}

/* ------------------------------------------------------------------ */
/*  6. SCROLL-REVEAL ANIMASYONU                                       */
/* ------------------------------------------------------------------ */

function initScrollReveal() {
  // Animasyon uygulanacak elementler
  const revealElements = document.querySelectorAll(
    '.feature-card, .bolge-card, .tur-card, .rota-durak, .galeri-item, .info-card'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}

/* ------------------------------------------------------------------ */
/*  7. TARİH KISITLAMASI (sadece Çarşamba & Cumartesi)                */
/* ------------------------------------------------------------------ */

function initDateRestriction() {
  const dateInput = document.getElementById('turTarihi');
  if (!dateInput) return;

  // Bugünden itibaren
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  // Tarih seçildiğinde gün kontrolü
  dateInput.addEventListener('change', function () {
    const selected = new Date(this.value + 'T12:00:00'); // saat dilimi sorunu olmasın
    const day = selected.getDay(); // 0=Pazar, 3=Çarşamba, 6=Cumartesi

    // UTC kaymasıyla başa çıkmak için lokal gün hesapla
    const localDay = new Date(
      selected.getFullYear(),
      selected.getMonth(),
      selected.getDate()
    ).getDay();

    if (localDay !== 3 && localDay !== 6) {
      const lang = getCurrentLang();
      const warning =
        lang === 'tr'
          ? '⚠️ Turlarımız sadece Çarşamba ve Cumartesi günleri düzenlenmektedir. Lütfen bu günlerden birini seçin.'
          : '⚠️ Our tours are held only on Wednesdays and Saturdays. Please select one of these days.';

      alert(warning);
      this.value = '';
    }
  });

  // Çarşamba ve Cumartesi'yi görsel olarak belirt
  dateInput.addEventListener('focus', function () {
    this.setAttribute(
      'title',
      getCurrentLang() === 'tr'
        ? 'Sadece Çarşamba ve Cumartesi günleri'
        : 'Only Wednesdays and Saturdays'
    );
  });
}

/* ------------------------------------------------------------------ */
/*  8. YARDIMCI FONKSİYONLAR                                          */
/* ------------------------------------------------------------------ */

// Sayfa yüklendiğinde hash varsa ilgili bölüme kaydır
window.addEventListener('load', () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        const navbarEl = document.getElementById('navbar');
        const navbarHeight = navbarEl ? navbarEl.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }, 300);
    }
  }
});

/* ------------------------------------------------------------------ */
/*  9. YARDIMCI FONKSİYONLAR                                          */
/* ------------------------------------------------------------------ */

function formatTarih(dateStr, lang) {
  if (!dateStr) return '—';
  const parts = dateStr.split('-');
  const gun = parseInt(parts[2], 10);
  const aylarTr = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const aylarEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  if (lang === 'en') {
    return `${aylarEn[parseInt(parts[1], 10) - 1]} ${gun}, ${parts[0]}`;
  }
  return `${gun} ${aylarTr[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
}

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

/* ------------------------------------------------------------------ */
/*  ADMIN SİTE AYARLARINI SAYFAYA UYGULA                             */
/* ------------------------------------------------------------------ */

function applyAdminSiteSettings() {
  const saved = localStorage.getItem('adam_site_ayarlari');
  if (!saved) return;

  let ayar;
  try { ayar = JSON.parse(saved); } catch(e) { return; }

  // --- HERO ---
  if (ayar.hero) {
    const heroImg = document.querySelector('.hero-bg-photo');
    if (heroImg && ayar.hero.gorsel_url) {
      heroImg.src = ayar.hero.gorsel_url;
      heroImg.onerror = function() { this.remove(); };
    }

    // Hero metinlerini güncelle (i18n sonrası çalıştığı için direkt DOM'a yaz)
    if (ayar.hero.baslik_tr || ayar.hero.alt_baslik_tr) {
      const lang = getCurrentLang();
      const titleEl = document.querySelector('.hero-title');
      const subEl = document.querySelector('.hero-subtitle');
      if (titleEl && ayar.hero['baslik_' + lang]) {
        titleEl.innerHTML = ayar.hero['baslik_' + lang];
      }
      if (subEl && ayar.hero['alt_baslik_' + lang]) {
        subEl.innerHTML = ayar.hero['alt_baslik_' + lang];
      }
    }
  }

  // --- KEŞFET KARTLARI ---
  if (ayar.kesfet) {
    const kartlar = document.querySelectorAll('.bolge-card');
    const slugs = ['hamamonu', 'hamamarkasi', 'ankara-kalesi'];
    kartlar.forEach((kart, i) => {
      const slug = slugs[i];
      if (!slug || !ayar.kesfet[slug]) return;
      const k = ayar.kesfet[slug];

      // Görsel
      const img = kart.querySelector('.bolge-image img');
      if (img && k.gorsel_url) {
        img.src = k.gorsel_url;
      }

      // Başlık
      const h3 = kart.querySelector('h3');
      if (h3 && k.baslik) h3.textContent = k.baslik;

      // Açıklama
      const p = kart.querySelector('.bolge-body > p');
      if (p) {
        const lang = getCurrentLang();
        const ack = k['aciklama_' + lang] || k.aciklama_tr || '';
        if (ack) p.textContent = ack;
      }
    });
  }

  // --- GALERİ ---
  if (ayar.galeri && ayar.galeri.length > 0) {
    const galeriGrid = document.querySelector('.galeri-grid');
    if (galeriGrid) {
      galeriGrid.innerHTML = ayar.galeri.map((g, i) => {
        const klasses = ['galeri-item'];
        if (g.genis) klasses.push('wide');
        if (g.tall) klasses.push('tall');
        const imgTag = g.gorsel_url
          ? `<img src="${g.gorsel_url}" alt="${escHtml(g.aciklama||'')}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.style.background='linear-gradient(135deg,#1a2744,#3d2a1a)';this.remove()">`
          : '';
        return `<div class="${klasses.join(' ')}" style="background:var(--color-primary-dark);">${imgTag}<span>${escHtml(g.aciklama||'')}</span></div>`;
      }).join('');
    }
  }
}
