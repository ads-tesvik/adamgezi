-- ============================================================
-- ADAM GEZİ — Supabase Veritabanı Kurulum SQL'i
-- ============================================================
-- Bu kodu Supabase SQL Editor'de çalıştırın:
-- 1. https://supabase.com → projenize girin
-- 2. Sol menüden "SQL Editor" → "New Query"
-- 3. Bu kodun tamamını yapıştırın → "Run"
-- ============================================================

-- REZERVASYON TABLOSU
CREATE TABLE IF NOT EXISTS randevular (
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

-- ROW LEVEL SECURITY (RLS) — herkes insert yapabilsin
ALTER TABLE randevular ENABLE ROW LEVEL SECURITY;

-- Herkese insert izni (ziyaretçiler rezervasyon yapabilsin)
CREATE POLICY "Herkese_insert" ON randevular
  FOR INSERT WITH CHECK (true);

-- Herkese select izni (admin paneli okuyabilsin)
CREATE POLICY "Herkese_select" ON randevular
  FOR SELECT USING (true);

-- Admin update yapabilsin (anon key ile durum güncelleme)
CREATE POLICY "Herkese_update" ON randevular
  FOR UPDATE USING (true);

-- Admin silebilsin
CREATE POLICY "Herkese_delete" ON randevular
  FOR DELETE USING (true);
