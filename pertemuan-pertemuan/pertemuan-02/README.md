# Pertemuan 2 - HTML Dasar & Tailwind CSS

**Tanggal:** 1 Desember 2026

## Materi Hari Ini

Hari ini kita mempelajari dasar-dasar HTML dan Tailwind CSS untuk membuat halaman web yang elegan.

### 1. HTML (Hyper Text Markup Language)

HTML adalah bahasa markup standar untuk membuat halaman web. HTML menjelaskan struktur halaman web.

#### Elemen HTML Utama:

- **Heading**: `<h1>` hingga `<h6>` - Untuk judul
- **Paragraf**: `<p>` - Untuk teks
- **List**:
  - Unordered: `<ul>` dengan `<li>`
  - Ordered: `<ol>` dengan `<li>`
- **Table**: `<table>`, `<tr>`, `<th>`, `<td>` - Untuk data tabular
- **Image**: `<img>` - Untuk gambar
- **Link**: `<a>` - Untuk hyperlink
- **Form**: `<form>`, `<input>`, `<textarea>`, `<select>` - Untuk input

### 2. Tailwind CSS v4

Tailwind CSS adalah framework CSS utility-first yang memungkinkan kita membuat desain dengan menulis class HTML langsung.

#### Fitur Tailwind CSS:

- Utility-first classes untuk styling cepat
- Responsive design dengan break点
- Dark mode support
- Custom configuration via JavaScript

#### Konfigurasi yang digunakan:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#ec4899",
      },
    },
  },
};
```

### 3. Struktur HTML Modern

Dalam praktik hari ini, kita menggunakan struktur HTML yang:

- Menggunakan semantic elements
- Desain card-based
- Grid layout untuk responsivitas
- Glassmorphism effects dengan backdrop-blur
- Gradient backgrounds untuk tampilan aesthetic

### 4. Praktik

Membuat halaman HTML dengan:

- Header dengan navigation
- Section-card untuk setiap topic
- Form dengan styling modern
- Table dengan hover effects
- Image dengan shadow dan rounded corners
- Footer dengan backdrop-blur

