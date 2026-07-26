/* ============================================================
   ADAM GEZİ — Çoklu Dil Desteği (i18n)
   TR & EN
   ============================================================ */

const translations = {
  tr: {
    // Navbar
    'nav.discover': 'Keşfet',
    'nav.tours': 'Turlar',
    'nav.gallery': 'Galeri',
    'nav.foundation': 'ADAM Vakfı',
    'nav.reservation': 'Rezervasyon',
    'nav.route': 'Rota',

    // Hero
    'hero.badge': 'ADAM Vakfı Kültür Gezileri',
    'hero.title': 'Ankara\'nın<br>Ruhunu Keşfedin',
    'hero.subtitle': 'Hamamönü, Hamamarkası ve Ankara Kalesi\'nin asırlık sokaklarında,<br>ADAM Vakfı\'nın bilgi derinliğiyle tarihe dokunun.',
    'hero.explore': 'Keşfetmeye Başla',
    'hero.book': 'Rehberli Tur Ayır',
    'hero.stat1': 'Tarihi Bölge',
    'hero.stat2': 'Keşif Noktası',
    'hero.stat3': 'Rehberli Tur / Hafta',
    'hero.scroll': 'Aşağı Kaydır',

    // Why ADAM
    'why.tag': 'Farkımız',
    'why.title': 'Neden ADAM ile Keşfetmelisiniz?',
    'why.desc': 'Sıradan bir turdan fazlası. ADAM Vakfı\'nın akademik birikimiyle harmanlanmış, Ankara\'nın tarihi kalbine entelektüel bir yolculuk.',
    'why.card1.title': 'Akademik Derinlik',
    'why.card1.desc': 'Rehberlerimiz ADAM Vakfı\'nın araştırmacı kadrosundan. Anlatılan her hikâye belgelere dayanır.',
    'why.card2.title': 'Yerinden Anlatım',
    'why.card2.desc': 'ADAM Vakfı Hamamönü\'nde. Bu sokaklarda yaşıyor, çalışıyor ve üretiyoruz.',
    'why.card3.title': 'Butik Deneyim',
    'why.card3.desc': 'Küçük gruplarla, kişiye özel ilgi. Maksimum 15 kişilik turlarla samimi bir atmosfer.',
    'why.card4.title': 'Dijital Rehber Ücretsiz',
    'why.card4.desc': 'Mobil uyumlu dijital rotamızı ücretsiz kullanın, kendi başınıza keşfedin.',

    // Discover
    'discover.tag': 'Rotalar',
    'discover.title': 'Keşfedilecek Bölgeler',
    'discover.desc': 'Ankara\'nın en eski yerleşim bölgesinde, üç ayrı rotada zamanda yolculuk.',
    'discover.card1.badge': 'Kültür & Sanat',
    'discover.card1.desc': 'Osmanlı\'dan günümüze uzanan restore edilmiş konakları, Arnavut kaldırımlı sokakları, el sanatları atölyeleri ve kahvecileriyle Ankara\'nın en otantik mahallesi.',
    'discover.card2.badge': 'Tarih & Mimari',
    'discover.card2.desc': 'Hamamönü\'nün hemen ardında, restorasyonla yeniden hayat bulan tarihi yapıları, geleneksel Ankara evleri ve kültür-sanat mekânlarıyla keşfedilmeyi bekleyen saklı hazine.',
    'discover.card3.badge': 'Panorama & Tarih',
    'discover.card3.desc': 'MÖ 2. yüzyıldan bugüne uzanan surları, Anadolu Medeniyetleri Müzesi, panoramik Ankara manzarası ve kale içindeki otantik yaşamıyla şehrin tacı.',
    'discover.detail': 'Detaylı Keşif Rehberi →',

    // Tours
    'tours.tag': 'Tur Seçenekleri',
    'tours.title': 'Size Uygun Keşif Yöntemi',
    'tours.card1.badge': 'Ücretsiz',
    'tours.card1.title': 'Dijital Keşif Rehberi',
    'tours.card1.desc': 'Mobil uyumlu harita ve sesli anlatımla, kendi temponuzda keşfedin.',
    'tours.card1.cta': 'Hemen Başla',
    'tours.card2.badge': 'Randevulu',
    'tours.card2.title': 'Canlı Rehberli Tur',
    'tours.card2.desc': 'ADAM Vakfı rehberleriyle, haftada 2 gün, butik gruplarla derinlemesine keşif.',
    'tours.card2.cta': 'Rezervasyon Yap',
    'tours.card3.badge': 'Özel Grup',
    'tours.card3.title': 'Özel Grup Turları',
    'tours.card3.desc': 'Okul, şirket veya özel gruplar için kişiselleştirilmiş tur deneyimi.',
    'tours.card3.cta': 'Bilgi & Teklif Al',

    // Gallery
    'gallery.tag': 'Görsel Şölen',
    'gallery.title': 'Bölgeden Kareler',

    // Route
    'route.tag': 'Güzergah',
    'route.title': 'Yürüyüş Rotası',
    'route.desc': 'ADAM Vakfı merkezinden başlayan, üç bölgeyi kapsayan yaklaşık 3.5 km\'lik yürüyüş rotası.',
    'route.stop1.title': 'ADAM Vakfı Merkezi',
    'route.stop1.desc': 'Tur başlangıcı. Vakıf tanıtımı ve ikram.',
    'route.stop2.desc': 'Restore konaklar, Tacettin Sultan Camii, Mehmet Akif Evi, sanat sokakları.',
    'route.stop3.desc': 'Geleneksel Ankara evleri, zanaatkâr atölyeleri, tarihi çınaraltı.',
    'route.stop4.desc': 'Kale surları, Anadolu Medeniyetleri Müzesi, panoramik manzara noktası.',
    'route.stop5.title': 'Kaleiçi Serbest Zaman',
    'route.stop5.desc': 'Antikacılar çarşısı, kale restoranları ve serbest keşif. Tur sonu.',

    // Foundation
    'foundation.tag': 'ADAM Vakfı',
    'foundation.title': 'Ankara Düşünce ve Araştırma Merkezi',
    'foundation.desc1': '2007\'den bu yana Hamamönü\'nde; eğitim, araştırma, yayın ve kültür-sanat faaliyetleriyle Ankara\'nın entelektüel hayatına katkı sağlıyor.',
    'foundation.desc2': 'Cuma konferansları, ihtisas programı, dil eğitimleri, atölyeler ve akademik yayınlarıyla ADAM Vakfı\'nı yakından tanıyın.',
    'foundation.visit': 'ADAM Vakfı Web Sitesi',
    'foundation.contact': 'İletişim & Ulaşım',

    // Reservation
    'reservation.tag': 'Rezervasyon',
    'reservation.title': 'Rehberli Tur Randevusu',
    'reservation.desc': 'Haftada 2 gün — Çarşamba ve Cumartesi günleri düzenlenen butik turlarımıza katılın.',
    'form.name': 'Ad Soyad *',
    'form.email': 'E-posta *',
    'form.phone': 'Telefon',
    'form.guests': 'Kişi Sayısı *',
    'form.date': 'Tercih Edilen Tarih *',
    'form.tourType': 'Tur Tipi',
    'form.tourStandard': 'Standart Tur (Bireysel)',
    'form.tourGroup': 'Özel Grup Turu',
    'form.message': 'Mesajınız (isteğe bağlı)',
    'form.submit': 'Rezervasyon Talebi Gönder',
    'form.notice': 'Talebiniz incelendikten sonra e-posta ile teyit edilecektir. Rehberli turlarımız şimdilik ücretsizdir.',

    // Footer
    'footer.desc': 'ADAM Vakfı bünyesinde, Ankara\'nın tarihi kalbine entelektüel yolculuk.',
    'footer.explore': 'Keşfet',
    'footer.tours': 'Turlar',
    'footer.digital': 'Dijital Rehber',
    'footer.guided': 'Rehberli Tur',
    'footer.group': 'Özel Grup',
    'footer.book': 'Rezervasyon',
    'footer.foundation': 'ADAM Vakfı',
    'footer.website': 'Web Sitesi',
    'footer.about': 'Kurumsal',
    'footer.education': 'Eğitimler',
    'footer.contact': 'İletişim',

    // Messages
    'msg.success': '✅ Rezervasyon talebiniz alındı! En kısa sürede e-posta ile dönüş yapacağız.',
    'msg.error': '❌ Bir hata oluştu. Lütfen daha sonra tekrar deneyin veya telefon ile ulaşın.',
    'msg.fill': '⚠️ Lütfen zorunlu alanları doldurun.',

    // Invitation
    'invitation.print': 'Yazdır',
    'invitation.close': 'Kapat',
    'invitation.title': '🎫 Tur Davet Mektubu',
    'invitation.subtitle': 'ADAM Vakfı Kültür Gezileri',
    'invitation.guest': 'Misafir',
    'invitation.guests': 'Kişi Sayısı',
    'invitation.date': 'Tur Tarihi',
    'invitation.type': 'Tur Tipi',
    'invitation.qrTitle': '📱 QR Kodu Taratarak Durak İçeriklerine Ulaşın',
    'invitation.qrAlt': 'Telefonunuzla kodu tarayın, tüm durak noktalarındaki tarihi içeriklere ve haritaya erişin.',
    'invitation.meeting': '📍 Buluşma Noktası',
    'invitation.meetingDesc': 'Sarı Kadı Cami yanı, Sanat Sokağı karşısı',
    'invitation.time': '⏰ Saat: 10:00 (yaklaşık 3 saat)',
    'invitation.maps': '🗺️ Google Maps\'te Aç',
    'invitation.stops': '📖 Duraklarda Web İçeriklerine Erişim',
    'invitation.stopsNote': 'QR kodu taratarak veya yukarıdaki linklere tıklayarak her durak noktasındaki detaylı tarihi içeriklere, görsellere ve bilgilere ulaşabilirsiniz.',
    'invitation.tip': '📋 Yanınızda rahat yürüyüş ayakkabısı ve hava durumuna uygun kıyafet bulundurmanızı öneririz. Turumuz yağmurlu havada da devam eder.',
  },

  en: {
    // Navbar
    'nav.discover': 'Discover',
    'nav.tours': 'Tours',
    'nav.gallery': 'Gallery',
    'nav.foundation': 'ADAM Foundation',
    'nav.reservation': 'Book Now',
    'nav.route': 'Route',

    // Hero
    'hero.badge': 'ADAM Foundation Cultural Tours',
    'hero.title': 'Discover the<br>Soul of Ankara',
    'hero.subtitle': 'Walk through centuries-old streets of Hamamönü, Hamamarkası and Ankara Castle,<br>guided by the intellectual depth of ADAM Foundation.',
    'hero.explore': 'Start Exploring',
    'hero.book': 'Book a Guided Tour',
    'hero.stat1': 'Historic Districts',
    'hero.stat2': 'Points of Interest',
    'hero.stat3': 'Guided Tours / Week',
    'hero.scroll': 'Scroll Down',

    // Why ADAM
    'why.tag': 'Our Difference',
    'why.title': 'Why Explore with ADAM?',
    'why.desc': 'More than just a tour. An intellectual journey into Ankara\'s historic heart, enriched by ADAM Foundation\'s academic heritage.',
    'why.card1.title': 'Academic Depth',
    'why.card1.desc': 'Our guides are researchers from ADAM Foundation. Every story told is backed by documented research.',
    'why.card2.title': 'Local Expertise',
    'why.card2.desc': 'ADAM Foundation is located right in Hamamönü. We live, work and create in these very streets.',
    'why.card3.title': 'Boutique Experience',
    'why.card3.desc': 'Small groups with personal attention. Intimate atmosphere with a maximum of 15 guests per tour.',
    'why.card4.title': 'Free Digital Guide',
    'why.card4.desc': 'Use our mobile-friendly digital route for free and explore at your own pace.',

    // Discover
    'discover.tag': 'Routes',
    'discover.title': 'Areas to Explore',
    'discover.desc': 'A journey through time across three distinct routes in Ankara\'s oldest settlement area.',
    'discover.card1.badge': 'Culture & Arts',
    'discover.card1.desc': 'Ankara\'s most authentic neighborhood featuring restored Ottoman mansions, cobblestone streets, artisan workshops and historic coffeehouses.',
    'discover.card2.badge': 'History & Architecture',
    'discover.card2.desc': 'Just behind Hamamönü, a hidden gem of restored historic buildings, traditional Ankara houses and cultural venues waiting to be discovered.',
    'discover.card3.badge': 'Panorama & History',
    'discover.card3.desc': 'The crown of the city with ramparts dating back to the 2nd century BC, the Museum of Anatolian Civilizations, panoramic views and authentic castle life.',
    'discover.detail': 'Detailed Discovery Guide →',

    // Tours
    'tours.tag': 'Tour Options',
    'tours.title': 'Choose Your Exploration Style',
    'tours.card1.badge': 'Free',
    'tours.card1.title': 'Digital Discovery Guide',
    'tours.card1.desc': 'Explore at your own pace with our mobile-friendly map and audio narration.',
    'tours.card1.cta': 'Start Now',
    'tours.card2.badge': 'By Appointment',
    'tours.card2.title': 'Guided Walking Tour',
    'tours.card2.desc': 'Deep exploration with ADAM Foundation guides, twice a week, in boutique groups.',
    'tours.card2.cta': 'Make a Reservation',
    'tours.card3.badge': 'Private Group',
    'tours.card3.title': 'Private Group Tours',
    'tours.card3.desc': 'Customized tour experiences for schools, companies, or private groups.',
    'tours.card3.cta': 'Request Info',

    // Gallery
    'gallery.tag': 'Visual Feast',
    'gallery.title': 'Glimpses from the District',

    // Route
    'route.tag': 'Itinerary',
    'route.title': 'Walking Route',
    'route.desc': 'Approximately 3.5 km walking route starting from ADAM Foundation, covering all three districts.',
    'route.stop1.title': 'ADAM Foundation Center',
    'route.stop1.desc': 'Tour starting point. Foundation introduction and refreshments.',
    'route.stop2.desc': 'Restored mansions, Tacettin Sultan Mosque, Mehmet Akif Ersoy House, art streets.',
    'route.stop3.desc': 'Traditional Ankara houses, artisan workshops, historic sycamore square.',
    'route.stop4.desc': 'Castle ramparts, Museum of Anatolian Civilizations, panoramic viewpoint.',
    'route.stop5.title': 'Castle Free Time',
    'route.stop5.desc': 'Antique market, castle restaurants and free exploration. End of tour.',

    // Foundation
    'foundation.tag': 'ADAM Foundation',
    'foundation.title': 'Ankara Center for Thought and Research',
    'foundation.desc1': 'Since 2007 in Hamamönü; contributing to Ankara\'s intellectual life through education, research, publishing and cultural activities.',
    'foundation.desc2': 'Get to know ADAM Foundation through Friday conferences, specialization programs, language courses, workshops and academic publications.',
    'foundation.visit': 'ADAM Foundation Website',
    'foundation.contact': 'Contact & Directions',

    // Reservation
    'reservation.tag': 'Reservation',
    'reservation.title': 'Guided Tour Booking',
    'reservation.desc': 'Join our boutique tours held twice a week — on Wednesdays and Saturdays.',
    'form.name': 'Full Name *',
    'form.email': 'Email *',
    'form.phone': 'Phone',
    'form.guests': 'Number of Guests *',
    'form.date': 'Preferred Date *',
    'form.tourType': 'Tour Type',
    'form.tourStandard': 'Standard Tour (Individual)',
    'form.tourGroup': 'Private Group Tour',
    'form.message': 'Your Message (optional)',
    'form.submit': 'Submit Reservation Request',
    'form.notice': 'Your request will be confirmed via email after review. Our guided tours are currently free of charge.',

    // Footer
    'footer.desc': 'An intellectual journey into Ankara\'s historic heart, under the auspices of ADAM Foundation.',
    'footer.explore': 'Explore',
    'footer.tours': 'Tours',
    'footer.digital': 'Digital Guide',
    'footer.guided': 'Guided Tour',
    'footer.group': 'Private Groups',
    'footer.book': 'Reservation',
    'footer.foundation': 'ADAM Foundation',
    'footer.website': 'Website',
    'footer.about': 'About',
    'footer.education': 'Programs',
    'footer.contact': 'Contact',

    // Messages
    'msg.success': '✅ Reservation request received! We\'ll get back to you via email shortly.',
    'msg.error': '❌ An error occurred. Please try again later or contact us by phone.',
    'msg.fill': '⚠️ Please fill in the required fields.',

    // Invitation
    'invitation.print': 'Print',
    'invitation.close': 'Close',
    'invitation.title': '🎫 Tour Invitation Letter',
    'invitation.subtitle': 'ADAM Foundation Cultural Tours',
    'invitation.guest': 'Guest',
    'invitation.guests': 'Number of Guests',
    'invitation.date': 'Tour Date',
    'invitation.type': 'Tour Type',
    'invitation.qrTitle': '📱 Scan QR Code for Stop Contents',
    'invitation.qrAlt': 'Scan with your phone to access historical content at all stops and the map.',
    'invitation.meeting': '📍 Meeting Point',
    'invitation.meetingDesc': 'Next to Sarı Kadı Mosque, across Art Street',
    'invitation.time': '⏰ Time: 10:00 AM (approx. 3 hours)',
    'invitation.maps': '🗺️ Open in Google Maps',
    'invitation.stops': '📖 Access Web Content at Stops',
    'invitation.stopsNote': 'Scan the QR code or click the links above to access detailed historical content, images, and information at each stop.',
    'invitation.tip': '📋 We recommend comfortable walking shoes and weather-appropriate clothing. The tour continues in rainy weather.',
  }
};

/**
 * Belirtilen dildeki çeviriyi getirir
 */
function t(key, lang) {
  return (translations[lang] && translations[lang][key]) || translations['tr'][key] || key;
}

/**
 * Sayfadaki tüm data-i18n elementlerini günceller
 */
function updateI18n(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'tr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');

    // HTML içerebilen elementler (br gibi) için innerHTML, diğerleri için textContent
    if (['hero.title', 'hero.subtitle'].includes(key)) {
      el.innerHTML = t(key, lang);
    } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key, lang);
    } else if (el.tagName === 'OPTION') {
      el.textContent = t(key, lang);
    } else {
      el.textContent = t(key, lang);
    }
  });

  // Dil butonunu güncelle
  const trSpan = document.querySelector('.lang-tr');
  const enSpan = document.querySelector('.lang-en');
  if (trSpan && enSpan) {
    trSpan.classList.toggle('active', lang === 'tr');
    enSpan.classList.toggle('active', lang === 'en');
  }

  localStorage.setItem('adamgezi-lang', lang);
}

/**
 * Aktif dili döndürür
 */
function getCurrentLang() {
  return localStorage.getItem('adamgezi-lang') || 'tr';
}
