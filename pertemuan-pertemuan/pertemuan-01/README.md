# 📅 Kalender Islam & Nasional Indonesia 2025

Aplikasi web kalender dual-mode (Hijriah dan Nasional Indonesia) dengan fitur waktu sholat, jam real-time, dan tanggal penting Islam serta hari libur nasional.

## ✨ Fitur Utama

### 🌙 Mode Kalender Islam (Hijriah)

- **Konversi Tanggal Otomatis**: Algoritma Umm al-Qura untuk konversi Masehi ↔ Hijriah
- **Tanggal Hijriah**: Setiap sel kalender menampilkan tanggal Hijriah
- **Tanggal Penting Islam 2025**:
  - 27 Januari: Isra Mikraj (27 Rajab 1446 H)
  - 14 Februari: Nisfu Sya'ban (15 Sya'ban 1446 H)
  - 1-29 Maret: Ramadhan 1446 H (termasuk Lailatul Qadar)
  - 30-31 Maret: Idul Fitri 1446 H
  - 6 Juni: Hari Arafah (9 Dzulhijjah 1446 H)
  - 7 Juni: Idul Adha 1446 H
  - 27 Juni: Tahun Baru Islam 1447 H
  - 6 Juli: Hari Asyura (10 Muharram 1447 H)
  - 4 September: Maulid Nabi Muhammad SAW
  - 16 Desember: Isra Mikraj (27 Rajab 1447 H)

### 🇮🇩 Mode Kalender Nasional

- **Hari Libur Nasional 2025** (resmi):
  - Tahun Baru, Imlek, Pemilu, Nyepi
  - Idul Fitri, Waisak, Idul Adha
  - Hari Lahir Pancasila, HUT RI ke-80
  - Natal dan lebih banyak lagi
- **Cuti Bersama**: Idul Fitri (1-4 April), Natal (26 Desember)
- **Highlight otomatis** di kalender untuk hari libur dan cuti bersama

### 🕌 Jadwal Sholat Muhammadiyah

- **31 Kota** di seluruh Indonesia
- **Default**: Kebumen (hometown)
- **Kota tersedia**: Jakarta, Bandung, Surabaya, Medan, Makassar, Semarang, Yogyakarta, Malang, dan 23 kota lainnya
- **5 Waktu Wajib**: Subuh, Dzuhur, Ashar, Maghrib, Isya
- **Bonus**: Waktu sholat Jumat (otomatis muncul di hari Jumat)

### ⏰ Jam Real-Time & Countdown

- **Jam WIB**: Format HH:MM:SS, update setiap detik
- **Countdown Sholat**: Hitung mundur otomatis ke waktu sholat berikutnya
- **Informasi lengkap**: "Sholat Dzuhur dalam 2 jam 15 menit lagi (11:49)"

### 🔄 Konverter Tanggal

- Konversi dua arah: Masehi ↔ Hijriah
- Akurat dengan algoritma Umm al-Qura (~95% akurasi)
- Interface sederhana dan mudah digunakan

### 🎨 UI/UX Modern

- **Color Scheme**: Navy Blue & Slate-900 dengan aksen Amber/Gold
- **Responsive Design**: Tailwind CSS
- **Smooth Transitions**: Animasi halus pada semua interaksi
- **Visual Indicators**:
  - 🟡 **Amber**: Hari ini (highlight khusus)
  - 🟢 **Hijau/Emerald**: Tanggal penting Islam
  - 🔴 **Merah**: Hari libur nasional
  - 🟠 **Orange**: Cuti bersama
  - 🟨 **Amber Gelap**: Hari Jumat

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework
- **Vanilla JavaScript**: No dependencies
- **Google Fonts**: Poppins (300, 400, 600, 700)

## 📂 Struktur File

```
pertemuan-01/
├── index.html          # Struktur HTML utama
├── calendar.js         # Logic kalender & konversi Hijriah
├── README.md           # Dokumentasi lengkap
└── COMMIT_MESSAGE.txt  # Template commit message
```

## 🚀 Cara Menggunakan

1. **Buka file**: Double-click `index.html` atau buka dengan browser
2. **Pilih Mode**: Toggle antara "Kalender Islam" dan "Kalender Nasional"
3. **Pilih Kota**: Dropdown untuk memilih kota (waktu sholat)
4. **Lihat Detail**: Sidebar menampilkan tanggal penting bulan ini
5. **Konverter**: Klik "Konverter Tanggal" untuk konversi manual

## 📊 Data & Akurasi

### Waktu Sholat

- **Sumber**: Muhammadiyah (metode perhitungan)
- **Tahun**: 2025
- **Catatan**: Waktu dapat berbeda ±2 menit tergantung lokasi spesifik

### Kalender Hijriah

- **Algoritma**: Umm al-Qura (Saudi Arabia)
- **Akurasi**: ~95% (perbedaan ±1 hari bisa terjadi)
- **Referensi**: Standar internasional untuk konversi Hijriah

### Hari Libur Nasional

- **Sumber**: Keputusan Pemerintah Indonesia
- **Tahun**: 2025
- **Status**: Resmi (libur nasional & cuti bersama)

## 🗂️ Daftar Lengkap Kota

**31 kota/kabupaten dengan jadwal sholat:**

1. **Kebumen** ⭐ (Default)
2. Jakarta
3. Bandung
4. Surabaya
5. Medan
6. Makassar
7. Semarang
8. Yogyakarta
9. Malang
10. Padang
11. Palembang
12. Balikpapan
13. Pontianak
14. Denpasar
15. Ambon
16. Jayapura
17. Manado
18. Mataram
19. Palu
20. Kupang
21. Bengkulu
22. Jambi
23. Bandar Lampung
24. Sorong
25. Timika
26. Gorontalo
27. Palangka Raya
28. Samarinda
29. Banjarmasin
30. Pekanbaru
31. Aceh

## 🎯 Target Pengguna

- Muslim Indonesia yang ingin melihat kalender Hijriah
- Pekerja/pelajar yang butuh info hari libur nasional 2025
- Jamaah yang ingin tahu jadwal sholat di berbagai kota
- Siapapun yang butuh konversi tanggal Masehi-Hijriah

## 📝 Catatan Pengembangan

### Versi 1.0 (Current)

- ✅ Kalender dual-mode (Hijriah & Nasional)
- ✅ Jadwal sholat 31 kota
- ✅ Jam real-time WIB dengan countdown
- ✅ Tanggal penting Islam lengkap 2025
- ✅ Hari libur nasional lengkap 2025
- ✅ Konverter tanggal
- ✅ Responsive design

### Potential Updates (Future)

- [ ] Export kalender ke iCal/Google Calendar
- [ ] Notifikasi browser untuk waktu sholat
- [ ] Dark/Light mode toggle
- [ ] Lokasi otomatis (geolocation API)
- [ ] Kalender tahunan (view 12 bulan)
- [ ] Tambah semua kabupaten di Indonesia
- [ ] Offline mode dengan Service Worker

## 👨‍💻 Developer

Dibuat untuk **RevoU Coding Camp**  
Tahun: 2025  
Teknologi: HTML5, Tailwind CSS, Vanilla JavaScript

## 📄 Lisensi

Free to use for educational purposes.

---

**Last Updated**: November 2026 (Data untuk tahun 2025)  
**Browser Support**: Chrome, Firefox, Safari, Edge (modern browsers)
