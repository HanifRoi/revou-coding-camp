# Kalender Islam & Nasional Indonesia

Aplikasi web kalender sederhana yang menampilkan:

- **Kalender Hijriah** dengan tanggal Islam
- **Kalender Nasional Indonesia** dengan jadwal hari libur nasional
- **Jadwal Sholat Muhammadiyah** untuk 31 kota/kabupaten di Indonesia (termasuk Kebumen)
- **Konverter Tanggal** antara Gregorian dan Hijriah

## 🚀 Cara Menggunakan

1. **Buka file `index.html`** di browser
2. **Pilih mode kalender:**
   - **Kalender Islam** - untuk melihat tanggal Hijriah dan tanggal penting Islam
   - **Kalender Nasional** - untuk melihat tanggal Indonesia dan hari libur nasional
3. **Pilih lokasi** dari dropdown untuk melihat jadwal sholat sesuai kota Anda
4. **Gunakan konverter tanggal** untuk mengonversi tanggal Gregorian ke Hijriah

## 📱 Fitur Lengkap

### Kalender Hijriah

- Menampilkan tanggal Hijriah saat ini
- Kalender bulan ini dengan format Hijriah
- Daftar tanggal penting Islam (Ramadhan, Idul Fitri, Maulid, Isra Mikraj, dll)
- Font Latin untuk kemudahan membaca

### Kalender Nasional Indonesia

- Menampilkan tanggal Indonesia saat ini
- Kalender dengan penanda hari libur nasional (warna biru)
- Daftar lengkap hari libur dan peringatan nasional 2025
- Kategori hari libur: Nasional, Keagamaan, Internasional

### Jadwal Sholat (Muhammadiyah)

- **31 kota/kabupaten tersedia** termasuk **Kebumen**
- Waktu sholat 5 waktu: Subuh, Dzuhur, Ashar, Maghrib, Isya
- Waktu sholat Jumat (hanya tampil di hari Jumat)
- Dropdown selector untuk memilih lokasi
- Otomatis update waktu saat ganti kota

### Konverter Tanggal

- Konversi tanggal Gregorian (Masehi) ke Hijriah
- Algoritma Umm al-Qura (akurasi ~95%)
- Interface sederhana dan mudah digunakan

## 🎨 Desain

- **Tema Hijriah**: Navy Blue dengan aksen Amber/Gold (keemasan)
- **Tema Nasional**: Indigo/Purple dengan aksen White (putih)
- **Responsif**: Tampilan bagus di HP maupun Desktop

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur halaman yang semantik
- **Tailwind CSS** - Framework CSS utility-first untuk styling modern
- **Vanilla JavaScript** - Logika aplikasi tanpa dependency eksternal
- **Algoritma Umm al-Qura** - Untuk konversi kalender Hijriah

## 🗂️ Daftar Kota Jadwal Sholat

**31 kota/kabupaten tersedia:**

1. Kebumen ⭐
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

## 📁 Struktur File

```
pertemuan-pertemuan/
└── pertemuan-01/
    ├── index.html       (File utama aplikasi)
    ├── calendar.js      (Logika JavaScript)
    └── README.md        (Dokumentasi ini)
```

## 👨‍💻 Dibuat dengan Kiro

Aplikasi ini dibuat menggunakan **Kiro** sebagai alat bantu pengembangan dalam **Revou Coding Camp**.

### Konsep yang Dipelajari:

1. **HTML5 Structure** - Semantik HTML
2. **CSS Styling** - Tailwind CSS utility-first
3. **JavaScript Logic** - Date manipulation, DOM manipulation
4. **Responsive Design** - Mobile-first approach
5. **State Management** - Mode switching (Hijriah ↔ Nasional)

## 📝 Catatan Penting

- **Waktu sholat** menggunakan perhitungan Muhammadiyah untuk masing-masing koordinat kota
- **Kalender Hijriah** menggunakan algoritma Umm al-Qura dengan akurasi ~95%
- **Hari libur nasional** menggunakan data resmi tahun 2025 (dapat di-update setiap tahun)
- **Tidak ada emoji** yang bermasalah - semua menggunakan font Latin standar
- **Default lokasi** adalah Kebumen (dapat diubah via dropdown)

## 🎯 Fitur yang Dapat Dikembangkan

- [ ] Integrasi API real-time untuk jadwal sholat
- [ ] Deteksi lokasi otomatis via GPS
- [ ] Notifikasi reminder waktu sholat
- [ ] Export kalender ke format iCal/Google Calendar
- [ ] Dark/Light mode toggle
- [ ] Tambah lebih banyak kota (semua kabupaten di Indonesia)
- [ ] Offline mode dengan Service Worker
- [ ] Multilanguage support (English, Arab)

## 📄 License

Free to use for educational purposes.

---

**Selamat menggunakan! 🌙**
