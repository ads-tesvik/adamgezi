/* ============================================================
   ADAM GEZİ — Supabase Yapılandırması
   ============================================================
   BU DOSYAYI KENDİ SUPABASE PROJENİZE GÖRE GÜNCELLEYİN.

   Supabase'te ücretsiz proje oluşturmak için:
   1. https://supabase.com → Sign In (GitHub ile)
   2. "New Project" → Organizasyon seç, isim ver (örn: adamgezi)
   3. "Database Password" oluştur (güvenli bir şey, sonra lazım olacak)
   4. "Region" → West Europe (London) veya yakın
   5. "Create Project" → 1-2 dk bekle
   6. Project Settings → API menüsünden:
      - Project URL'yi kopyala → asagidaki SUPABASE_URL'e yapistir
      - anon/public key'i kopyala → asagidaki SUPABASE_ANON_KEY'e yapistir
   7. SQL Editor'da asagidaki CREATE TABLE sorgusunu calistir

   -- TABLO OLUŞTURMA SQL'I (Supabase SQL Editor'de çalıştırın):
   CREATE TABLE randevular (
     id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
     ad_soyad TEXT NOT NULL,
     eposta TEXT NOT NULL,
     telefon TEXT,
     kisi_sayisi TEXT NOT NULL,
     tur_tarihi DATE NOT NULL,
     tur_tipi TEXT DEFAULT 'standart',
     mesaj TEXT,
     durum TEXT DEFAULT 'beklemede',
     created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Row Level Security (RLS) ayari — herkese insert izni:
   ALTER TABLE randevular ENABLE ROW LEVEL SECURITY;
   CREATE POLICY "Herkese insert izni" ON randevular
     FOR INSERT WITH CHECK (true);
   CREATE POLICY "Herkese select izni" ON randevular
     FOR SELECT USING (true);
   ============================================================ */

// ⚠️ BURAYI KENDİ SUPABASE BİLGİLERİNLE GÜNCELLE
const SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';

// Supabase client oluştur (test amaçlı hata vermesin diye try-catch)
let supabase = null;

try {
  if (SUPABASE_URL.includes('YOUR-PROJECT-ID')) {
    console.warn('⚠️ Supabase henüz yapılandırılmadı. Rezervasyon formu demo modunda çalışacak.');
    console.warn('   js/supabase-config.js dosyasındaki SUPABASE_URL ve SUPABASE_ANON_KEY değerlerini güncelleyin.');
  } else {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (e) {
  console.warn('Supabase client oluşturulamadı:', e.message);
}
