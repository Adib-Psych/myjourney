# Adib Asrori — Perjalanan Dua Dekade (Website Portfolio)

**Psikolog Klinis & Spesialis MHPSS Internasional**  
*Dari Kebun Kopi ke Garis Terdepan Krisis Dunia — 2004 hingga 2026*

---

## 🌿 Tentang Proyek

Website personal branding / portfolio naratif untuk **Adib Asrori** — psikolog klinis berlisensi dengan lebih dari dua dekade pengalaman di bidang Mental Health and Psychosocial Support (MHPSS) dalam konteks kemanusiaan. Situs ini menyajikan kisah hidupnya dalam enam bab — dari kebun kopi di Ngantang, Malang, hingga garis terdepan krisis global di South Sudan, Myanmar, Syria, dan Afghanistan — dan akhirnya kembali ke akar.

---

## ✅ Fitur yang Sudah Diimplementasikan

### Halaman & Konten
- **`home.html`** — Landing page dengan hero section, animated stat counters, 6 chapter card grid, about section (2-column), CTA section, footer. **Konten NYATA dari dokumen Word Adib.**
- **`ch1.html`** — Bab 1: Akar | 2004–2012 — Kebun kopi Ngantang, kakek, respons gempa pertama, magang klinis, keputusan karir terbesar. **Konten NYATA.**
- **`ch2.html`** — Bab 2: Belajar & Panggilan Pertama | 2004–2012 — S.Psi UMM, Magister UGM (CBT thesis), dosen, Sadar Hati HIV/AIDS Program, turning point keputusan karir. **Konten NYATA.**
- **`ch3.html`** — Bab 3: Langkah Pertama ke Kancah Internasional | 2013–2017 — IOM Indonesia (~1.884 jam klinis), UN Stress Counsellor certification Bangkok, MSF Belgium Rohingya (~3.683 jam klinis), UNSW digital platform. **Konten NYATA.**
- **`ch4.html`** — Bab 4: Perjalanan Karir Internasional | 2018–2024 — South Sudan (INTERSOS), Myanmar 5 tahun (UNFPA), kudeta militer, UN Laissez-Passer, 8.000+ peserta dilatih, 75 IAT providers, Co-Chair MHPSS Working Group. **Konten NYATA.**
- **`ch5.html`** — Bab 5: Misi Darurat di Tiga Benua | 2024–2025 — UNFPA Syria (Lebanon-Syria crisis), WHO Ethiopia workshop, ACF Rakhine suicidal prevention protocol, UNFPA Afghanistan. **Konten NYATA.**
- **`ch6.html`** — Bab 6: Kembali ke Akar — Wakaf Sebagai Doa | 2025–2026 — Bonsari Coffee, MOU Wakaf Produktif (27 Nov 2025), Bon's Cafe social enterprise, kunjungan ke makam kakek. **Konten NYATA.**
- **`quiz.html`** — Kuis interaktif bilingual (opsional, 3 layar: intro, pertanyaan, hasil)

### Desain & Fitur Teknis
- **Bilingual toggle EN ↔ ID** dengan `data-en` / `data-id` attributes, disimpan di `localStorage`
- **DRAFT watermark system** — diagonal bg text + fixed ribbon (mudah dihapus saat publish)
- **Chapter progress bar** dengan 6 dots, pulsing active dot, responsive
- **Accordion cards** dengan smooth animation, keyboard navigation, ARIA attributes
- **Scroll-reveal animations** dengan stagger delay menggunakan IntersectionObserver
- **Animated stat counters** (9.300 jam klinis, 8.000+ peserta, 10+ negara, 20+ tahun)
- **Responsive layout** + mobile hamburger navigation
- **Prev/Next chapter navigation** di setiap halaman bab
- **Aksesibilitas penuh** — ARIA, focus-visible, prefers-reduced-motion

### Desain Sistem (Design System)
| Chapter | Judul | Warna Aksen | Background |
|---------|-------|-------------|------------|
| Ch.1 | Akar | `#4CAF82` | `#EAF7EF` |
| Ch.2 | Belajar & Panggilan | `#0468B1` | `#EBF4FC` |
| Ch.3 | Langkah Internasional | `#00689D` | `#E5F4FA` |
| Ch.4 | Karir Internasional | `#E5A823` | `#FDF6E3` |
| Ch.5 | Misi Darurat | `#EE4B4B` | `#FDEAEA` |
| Ch.6 | Kembali ke Akar | `#7C5CBF` | `#F0ECFB` |

**Typography:** Google Fonts — Playfair Display (headings) + Inter (body)  
**Primary Colors:** `#0468B1`, `#1F3569`, `#00AEEF`

---

## 📁 Struktur File

```
home.html          ← Landing page
ch1.html           ← Bab 1: Akar
ch2.html           ← Bab 2: Belajar & Panggilan
ch3.html           ← Bab 3: Langkah Internasional
ch4.html           ← Bab 4: Karir Internasional
ch5.html           ← Bab 5: Misi Darurat
ch6.html           ← Bab 6: Kembali ke Akar
quiz.html          ← Kuis bilingual (opsional)
css/
  style.css        ← Global styles, design tokens, shared components
  chapter.css      ← Chapter-specific styles
  home.css         ← Home page styles
  quiz.css         ← Quiz styles
js/
  home.js          ← Lang toggle, stat counters, scroll reveal
  chapter.js       ← Accordion, progress dots, navigation
  quiz.js          ← Quiz engine
uploads/
  adib_website_content_6pages.docx  ← Source content (Indonesian)
```

---

## 📊 Statistik Kunci (Dari Dokumen Konten)

| Statistik | Nilai |
|-----------|-------|
| Jam Klinis | ~9.300 (3.1× standar APA) |
| Peserta Dilatih | 8.000+ |
| Negara Bertugas | 10+ |
| Tahun Pelayanan | 20+ |
| IAT Providers Bersertifikat | 75 |
| Tahun MHPSS Internasional | 17+ |

---

## 🗺️ Ringkasan Perjalanan per Bab

| Bab | Periode | Highlight |
|-----|---------|-----------|
| Ch.1 — Akar | 2004–2012 | Kebun kopi Ngantang, kakek, S.Psi UMM, Magister UGM |
| Ch.2 — Belajar | 2004–2012 | RSJ Soerojo, dosen UMM, Sadar Hati AusAID, titik balik |
| Ch.3 — Langkah Int'l | 2013–2017 | IOM Jakarta, UN Stress Counsellor, MSF Belgium, platform Rohingya |
| Ch.4 — Karir Int'l | 2018–2024 | South Sudan, Myanmar 5 tahun, kudeta, UN LP, 8.000+ dilatih |
| Ch.5 — Darurat | 2024–2025 | Syria/Lebanon, WHO Ethiopia, ACF Rakhine, Afghanistan |
| Ch.6 — Kembali | 2025–2026 | Bonsari Coffee, MOU Wakaf Produktif, Bon's Cafe |

---

## 🚧 Fitur Belum Diimplementasikan / Perlu Dikembangkan

- [ ] **English translation** — data-en attribute sudah ada di semua halaman, tapi teks bahasa Inggrisnya masih perlu diisi dengan terjemahan yang akurat dan natural
- [ ] **Foto & media nyata** — placeholder icons masih digunakan; perlu foto asli Adib, kebun kopi, foto misi, dll.
- [ ] **Quiz content** — pertanyaan kuis bilingual masih placeholder; perlu diisi konten bermakna
- [ ] **About/Bio page** terpisah (opsional)
- [ ] **Contact/CV download section** (opsional)
- [ ] **Hapus watermark DRAFT** sebelum publish — hapus `#draft-bg-text` dan `#draft-ribbon` dari semua halaman
- [ ] **SEO optimization** — meta descriptions sudah ada, perlu Open Graph tags

---

## 🚀 Langkah Berikutnya yang Direkomendasikan

1. **Review konten per bab** — apakah semua detail sudah sesuai/akurat
2. **Tambah foto** — hero photos, chapter illustrations, personal photos
3. **Isi terjemahan Bahasa Inggris** (data-en attributes)
4. **Isi konten quiz** dengan pertanyaan yang bermakna tentang perjalanan MHPSS
5. **Hapus watermark DRAFT** saat siap publish
6. **Deploy** via Publish tab

---

## 🌐 Cara Deploy

Pergi ke **Publish tab** untuk mempublikasikan website dan mendapatkan URL live. Publish tab akan menangani semua proses deployment secara otomatis.

---

*Dibangun dengan ❤️ untuk komunitas kemanusiaan. Dari Malang ke dunia — dan kembali lagi. 🌿*
