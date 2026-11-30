// ===================================
// KALENDER ISLAM & NASIONAL INDONESIA
// ===================================

// Data Waktu Sholat Muhammadiyah untuk 31 Kota di Indonesia
const SHOLAT_TIMES = {
    kebumen: { subuh: "04:27", dzuhur: "11:49", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:18" },
    jakarta: { subuh: "04:28", dzuhur: "11:51", ashar: "15:03", maghrib: "17:55", isya: "19:02", jumat: "12:20" },
    bandung: { subuh: "04:30", dzuhur: "11:52", ashar: "15:04", maghrib: "17:56", isya: "19:03", jumat: "12:21" },
    surabaya: { subuh: "04:25", dzuhur: "11:48", ashar: "14:59", maghrib: "17:50", isya: "18:58", jumat: "12:16" },
    medan: { subuh: "04:40", dzuhur: "12:03", ashar: "15:15", maghrib: "18:02", isya: "19:10", jumat: "12:30" },
    makassar: { subuh: "04:28", dzuhur: "11:55", ashar: "15:08", maghrib: "17:58", isya: "19:05", jumat: "12:25" },
    semarang: { subuh: "04:28", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:17" },
    yogyakarta: { subuh: "04:28", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:17" },
    malang: { subuh: "04:26", dzuhur: "11:49", ashar: "14:59", maghrib: "17:49", isya: "18:56", jumat: "12:18" },
    padang: { subuh: "04:35", dzuhur: "12:00", ashar: "15:10", maghrib: "18:00", isya: "19:08", jumat: "12:28" },
    palembang: { subuh: "04:32", dzuhur: "11:58", ashar: "15:08", maghrib: "17:58", isya: "19:05", jumat: "12:25" },
    balikpapan: { subuh: "04:25", dzuhur: "11:52", ashar: "15:02", maghrib: "17:52", isya: "18:59", jumat: "12:20" },
    pontianak: { subuh: "04:28", dzuhur: "11:55", ashar: "15:05", maghrib: "17:55", isya: "19:02", jumat: "12:25" },
    denpasar: { subuh: "04:30", dzuhur: "11:52", ashar: "15:04", maghrib: "17:56", isya: "19:03", jumat: "12:21" },
    ambon: { subuh: "04:25", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:16" },
    jayapura: { subuh: "04:25", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:16" },
    manado: { subuh: "04:25", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:16" },
    mataram: { subuh: "04:28", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:17" },
    palu: { subuh: "04:27", dzuhur: "11:52", ashar: "15:02", maghrib: "17:52", isya: "18:59", jumat: "12:20" },
    kupang: { subuh: "04:32", dzuhur: "11:55", ashar: "15:05", maghrib: "17:55", isya: "19:02", jumat: "12:23" },
    bengkulu: { subuh: "04:33", dzuhur: "11:58", ashar: "15:08", maghrib: "17:58", isya: "19:05", jumat: "12:25" },
    jambi: { subuh: "04:30", dzuhur: "11:55", ashar: "15:05", maghrib: "17:55", isya: "19:02", jumat: "12:23" },
    bandarlampung: { subuh: "04:32", dzuhur: "11:58", ashar: "15:08", maghrib: "17:58", isya: "19:05", jumat: "12:25" },
    sorong: { subuh: "04:25", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:16" },
    timika: { subuh: "04:25", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:16" },
    gorontalo: { subuh: "04:25", dzuhur: "11:48", ashar: "14:58", maghrib: "17:48", isya: "18:55", jumat: "12:16" },
    palangkaraya: { subuh: "04:28", dzuhur: "11:55", ashar: "15:05", maghrib: "17:55", isya: "19:02", jumat: "12:23" },
    samarinda: { subuh: "04:25", dzuhur: "11:52", ashar: "15:02", maghrib: "17:52", isya: "18:59", jumat: "12:20" },
    banjarmasin: { subuh: "04:28", dzuhur: "11:55", ashar: "15:05", maghrib: "17:55", isya: "19:02", jumat: "12:23" },
    pekanbaru: { subuh: "04:33", dzuhur: "11:58", ashar: "15:08", maghrib: "17:58", isya: "19:05", jumat: "12:25" },
    aceh: { subuh: "04:42", dzuhur: "12:05", ashar: "15:17", maghrib: "18:04", isya: "19:12", jumat: "12:32" }
};

// Daftar kota untuk dropdown
const CITIES = [
    { value: 'kebumen', label: 'Kebumen' },
    { value: 'jakarta', label: 'Jakarta' },
    { value: 'bandung', label: 'Bandung' },
    { value: 'surabaya', label: 'Surabaya' },
    { value: 'medan', label: 'Medan' },
    { value: 'makassar', label: 'Makassar' },
    { value: 'semarang', label: 'Semarang' },
    { value: 'yogyakarta', label: 'Yogyakarta' },
    { value: 'malang', label: 'Malang' },
    { value: 'padang', label: 'Padang' },
    { value: 'palembang', label: 'Palembang' },
    { value: 'balikpapan', label: 'Balikpapan' },
    { value: 'pontianak', label: 'Pontianak' },
    { value: 'denpasar', label: 'Denpasar' },
    { value: 'ambon', label: 'Ambon' },
    { value: 'jayapura', label: 'Jayapura' },
    { value: 'manado', label: 'Manado' },
    { value: 'mataram', label: 'Mataram' },
    { value: 'palu', label: 'Palu' },
    { value: 'kupang', label: 'Kupang' },
    { value: 'bengkulu', label: 'Bengkulu' },
    { value: 'jambi', label: 'Jambi' },
    { value: 'bandarlampung', label: 'Bandar Lampung' },
    { value: 'sorong', label: 'Sorong' },
    { value: 'timika', label: 'Timika' },
    { value: 'gorontalo', label: 'Gorontalo' },
    { value: 'palangkaraya', label: 'Palangka Raya' },
    { value: 'samarinda', label: 'Samarinda' },
    { value: 'banjarmasin', label: 'Banjarmasin' },
    { value: 'pekanbaru', label: 'Pekanbaru' },
    { value: 'aceh', label: 'Aceh' }
];

let selectedCity = 'kebumen'; // Default Kebumen

// Calendar navigation state
let currentViewMonth = new Date().getMonth();
let currentViewYear = new Date().getFullYear();

// Bulan Hijriah
const ISLAMIC_MONTHS = [
    "Muharam", "Safar", "Rabi'ul Awal", "Rabi'ul Akhir", 
    "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban", 
    "Ramadhan", "Syawal", "Dzul Qa'dah", "Dzul Hijjah"
];

// Tanggal Penting Islam 2025 (Fixed Gregorian Dates)
// Format: "day-month-year" (Gregorian)
const IMPORTANT_DATES = {
    // Muharram 1446 H (Juli 2024 - ongoing)
    "7-1-2025": { name: "Hari ke-7 Muharram", hijri: "7 Muharram 1446 H", type: "minor" },
    
    // Rajab 1446 H
    "27-1-2025": { name: "Isra Mikraj Nabi Muhammad SAW", hijri: "27 Rajab 1446 H", type: "major" },
    
    // Sya'ban 1446 H
    "14-2-2025": { name: "Nisfu Sya'ban", hijri: "15 Sya'ban 1446 H", type: "minor" },
    
    // Ramadhan 1446 H
    "1-3-2025": { name: "Awal Ramadhan 1446 H", hijri: "1 Ramadhan 1446 H", type: "major" },
    "10-3-2025": { name: "10 Hari Terakhir Ramadhan", hijri: "10 Ramadhan 1446 H", type: "minor" },
    "17-3-2025": { name: "Nuzulul Quran", hijri: "17 Ramadhan 1446 H", type: "major" },
    "21-3-2025": { name: "Lailatul Qadar (perkiraan)", hijri: "21 Ramadhan 1446 H", type: "major" },
    "23-3-2025": { name: "Lailatul Qadar (perkiraan)", hijri: "23 Ramadhan 1446 H", type: "major" },
    "25-3-2025": { name: "Lailatul Qadar (perkiraan)", hijri: "25 Ramadhan 1446 H", type: "major" },
    "27-3-2025": { name: "Lailatul Qadar (perkiraan)", hijri: "27 Ramadhan 1446 H", type: "major" },
    "29-3-2025": { name: "Lailatul Qadar (perkiraan)", hijri: "29 Ramadhan 1446 H", type: "major" },
    
    // Syawal 1446 H
    "30-3-2025": { name: "Idul Fitri 1446 H", hijri: "1 Syawal 1446 H", type: "major" },
    "31-3-2025": { name: "Idul Fitri (Hari ke-2)", hijri: "2 Syawal 1446 H", type: "major" },
    
    // Dzulqa'dah & Dzulhijjah 1446 H
    "27-5-2025": { name: "Awal Dzulqa'dah (Bulan Haram)", hijri: "1 Dzulqa'dah 1446 H", type: "minor" },
    "26-6-2025": { name: "Awal Dzulhijjah 1446 H", hijri: "1 Dzulhijjah 1446 H", type: "minor" },
    "1-7-2025": { name: "Awal 10 Hari Dzulhijjah", hijri: "6 Dzulhijjah 1446 H", type: "minor" },
    "5-7-2025": { name: "Hari Tarwiyah", hijri: "8 Dzulhijjah 1446 H", type: "minor" },
    "6-7-2025": { name: "Hari Arafah", hijri: "9 Dzulhijjah 1446 H", type: "major" },
    "7-7-2025": { name: "Idul Adha 1446 H", hijri: "10 Dzulhijjah 1446 H", type: "major" },
    "8-7-2025": { name: "Hari Tasyriq ke-1", hijri: "11 Dzulhijjah 1446 H", type: "minor" },
    "9-7-2025": { name: "Hari Tasyriq ke-2", hijri: "12 Dzulhijjah 1446 H", type: "minor" },
    "10-7-2025": { name: "Hari Tasyriq ke-3", hijri: "13 Dzulhijjah 1446 H", type: "minor" },
    
    // Muharram 1447 H
    "26-7-2025": { name: "Tahun Baru Islam 1447 H", hijri: "1 Muharram 1447 H", type: "major" },
    "4-8-2025": { name: "Hari Asyura", hijri: "10 Muharram 1447 H", type: "major" },
    
    // Rabi'ul Awal 1447 H
    "3-10-2025": { name: "Maulid Nabi Muhammad SAW", hijri: "12 Rabi'ul Awal 1447 H", type: "major" },
    
    // Rajab 1447 H
    "16-1-2026": { name: "Isra Mikraj Nabi Muhammad SAW", hijri: "27 Rajab 1447 H", type: "major" },
    
    // Ramadhan 1447 H (2026)
    "18-2-2026": { name: "Awal Ramadhan 1447 H", hijri: "1 Ramadhan 1447 H", type: "major" },
    
    // November 2026 - tidak ada tanggal Islam penting
};

// Hari Libur & Peringatan Nasional Indonesia 2025-2026
// Format: "day-month-year" (Gregorian)
const NATIONAL_DATES = {
    // Januari 2025
    "1-1-2025": { name: "Tahun Baru Masehi 2025", type: "libur" },
    "29-1-2025": { name: "Tahun Baru Imlek 2576 Kongzili", type: "libur" },
    
    // Februari 2025
    "2-2-2025": { name: "Hari Lahan Basah Sedunia", type: "peringatan" },
    "12-2-2025": { name: "Pemilu Serentak 2025", type: "libur" },
    "14-2-2025": { name: "Hari Kasih Sayang", type: "peringatan" },
    "21-2-2025": { name: "Hari Bahasa Ibu Internasional", type: "peringatan" },
    
    // Maret 2025
    "1-3-2025": { name: "Hari Kehakiman Nasional", type: "peringatan" },
    "8-3-2025": { name: "Hari Perempuan Internasional", type: "peringatan" },
    "21-3-2025": { name: "Hari Puisi Sedunia", type: "peringatan" },
    "22-3-2025": { name: "Hari Air Sedunia", type: "peringatan" },
    "29-3-2025": { name: "Hari Suci Nyepi (Tahun Baru Saka 1947)", type: "libur" },
    "30-3-2025": { name: "Hari Raya Idul Fitri 1446 H", type: "libur" },
    "31-3-2025": { name: "Hari Raya Idul Fitri 1446 H (Hari ke-2)", type: "libur" },
    
    // April 2025
    "1-4-2025": { name: "Cuti Bersama Idul Fitri", type: "cuti" },
    "2-4-2025": { name: "Cuti Bersama Idul Fitri", type: "cuti" },
    "3-4-2025": { name: "Cuti Bersama Idul Fitri", type: "cuti" },
    "4-4-2025": { name: "Cuti Bersama Idul Fitri", type: "cuti" },
    "7-4-2025": { name: "Hari Kesehatan Sedunia", type: "peringatan" },
    "18-4-2025": { name: "Wafat Isa Almasih", type: "libur" },
    "21-4-2025": { name: "Hari Kartini", type: "peringatan" },
    "22-4-2025": { name: "Hari Bumi", type: "peringatan" },
    
    // Mei 2025
    "1-5-2025": { name: "Hari Buruh Internasional", type: "libur" },
    "2-5-2025": { name: "Hari Pendidikan Nasional", type: "peringatan" },
    "12-5-2025": { name: "Hari Raya Waisak 2569 BE", type: "libur" },
    "15-5-2025": { name: "Hari Keluarga Internasional", type: "peringatan" },
    "17-5-2025": { name: "Hari Buku Nasional", type: "peringatan" },
    "20-5-2025": { name: "Hari Kebangkitan Nasional", type: "peringatan" },
    "29-5-2025": { name: "Kenaikan Isa Almasih", type: "libur" },
    
    // Juni 2025
    "1-6-2025": { name: "Hari Lahir Pancasila", type: "libur" },
    "5-6-2025": { name: "Hari Lingkungan Hidup Sedunia", type: "peringatan" },
    "7-6-2025": { name: "Hari Raya Idul Adha 1446 H", type: "libur" },
    "26-6-2025": { name: "Tahun Baru Islam 1447 H", type: "libur" },
    
    // Juli 2025
    "17-7-2025": { name: "Hari Keadilan Internasional", type: "peringatan" },
    
    // Agustus 2025
    "17-8-2025": { name: "Hari Kemerdekaan RI ke-80", type: "libur" },
    
    // September 2025
    "3-9-2025": { name: "Maulid Nabi Muhammad SAW", type: "libur" },
    
    // Oktober 2025
    "1-10-2025": { name: "Hari Kesaktian Pancasila", type: "peringatan" },
    "2-10-2025": { name: "Hari Batik Nasional", type: "peringatan" },
    "5-10-2025": { name: "Hari Guru Sedunia", type: "peringatan" },
    "16-10-2025": { name: "Hari Pangan Sedunia", type: "peringatan" },
    "24-10-2025": { name: "Hari PBB", type: "peringatan" },
    "28-10-2025": { name: "Hari Sumpah Pemuda", type: "peringatan" },
    
    // November 2025
    "5-11-2025": { name: "Hari Cinta Puspa dan Satwa Nasional", type: "peringatan" },
    "10-11-2025": { name: "Hari Pahlawan", type: "peringatan" },
    "12-11-2025": { name: "Hari Ayah Nasional", type: "peringatan" },
    "25-11-2025": { name: "Hari Guru Nasional", type: "peringatan" },
    
    // Desember 2025
    "1-12-2025": { name: "Hari AIDS Sedunia", type: "peringatan" },
    "10-12-2025": { name: "Hari HAM Internasional", type: "peringatan" },
    "22-12-2025": { name: "Hari Ibu", type: "peringatan" },
    "25-12-2025": { name: "Hari Raya Natal", type: "libur" },
    "26-12-2025": { name: "Cuti Bersama Natal", type: "cuti" },
    
    // 2026 (untuk testing November 2026)
    "1-1-2026": { name: "Tahun Baru Masehi 2026", type: "libur" },
    "10-11-2026": { name: "Hari Pahlawan", type: "peringatan" },
    "25-11-2026": { name: "Hari Guru Nasional", type: "peringatan" }
};

// ===================================
// CALENDAR NAVIGATION
// ===================================

function previousMonth() {
    currentViewMonth--;
    if (currentViewMonth < 0) {
        currentViewMonth = 11;
        currentViewYear--;
    }
    updateCalendarView();
}

function nextMonth() {
    currentViewMonth++;
    if (currentViewMonth > 11) {
        currentViewMonth = 0;
        currentViewYear++;
    }
    updateCalendarView();
}

function resetToToday() {
    const now = new Date();
    currentViewMonth = now.getMonth();
    currentViewYear = now.getFullYear();
    updateCalendarView();
}

function updateCalendarView() {
    renderCalendar();
    renderImportantIslamicDates();
    renderNationalHolidays();
    updateMonthYearDisplay();
}

function updateMonthYearDisplay() {
    const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const displayText = `${monthNames[currentViewMonth]} ${currentViewYear}`;
    document.getElementById('currentMonthYear').textContent = displayText;
    
    // Update title based on whether viewing current month
    const now = new Date();
    const isCurrentMonth = currentViewMonth === now.getMonth() && currentViewYear === now.getFullYear();
    document.getElementById('calendarTitle').textContent = isCurrentMonth ? 
        'Kalender Bulan Ini' : 
        `Kalender ${monthNames[currentViewMonth]} ${currentViewYear}`;
}

// ===================================
// FUNGSI KONVERSI HIJRIAH
// ===================================

function gregorianToHijri(date) {
    const hijriEpoch = new Date(622, 6, 19);
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysSinceEpoch = Math.floor((date - hijriEpoch) / msPerDay);
    
    let hijriYear = Math.floor(daysSinceEpoch / 354) + 1;
    let testDate = hijriToGregorian(hijriYear, 1, 1);
    
    while (date < testDate) {
        hijriYear--;
        testDate = hijriToGregorian(hijriYear, 1, 1);
    }
    
    let remainingDays = daysSinceEpoch - (hijriToGregorian(hijriYear, 1, 1) - hijriEpoch) / msPerDay;
    let hijriMonth = 0;
    let hijriDay = Math.floor(remainingDays) + 1;
    let daysAccumulated = 0;
    
    for (let i = 0; i < 12; i++) {
        const daysInMonth = ((i + 1) % 2 === 1 && i < 11) || (i === 11 && isLeapHijri(hijriYear)) ? 30 : 29;
        
        if (daysAccumulated + daysInMonth >= hijriDay) {
            hijriMonth = i;
            hijriDay = hijriDay - daysAccumulated;
            break;
        }
        
        daysAccumulated += daysInMonth;
    }
    
    return { year: hijriYear, month: hijriMonth, day: hijriDay };
}

function hijriToGregorian(year, month, day) {
    const referenceDate = new Date(2023, 6, 19);
    const referenceHijriYear = 1444;
    const yearDiff = year - referenceHijriYear;
    const monthDiff = month;
    const daysDiff = Math.round(yearDiff * 354.367 + monthDiff * 29.5 + (day - 1));
    return new Date(referenceDate.getTime() + daysDiff * 24 * 60 * 60 * 1000);
}

function isLeapHijri(year) {
    const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
    return leapYears.includes(year % 30);
}

function formatHijriDate(date) {
    const hijri = gregorianToHijri(date);
    return {
        full: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year} H`,
        day: hijri.day,
        month: hijri.month,
        year: hijri.year
    };
}

// ===================================
// FUNGSI RENDER
// ===================================

function renderCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    const now = new Date();
    const today = now.getDate();
    const todayMonth = now.getMonth();
    const todayYear = now.getFullYear();
    
    const year = currentViewYear;
    const month = currentViewMonth;
    
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Empty cells
    for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'h-20';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Date cells
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dayOfWeek = date.getDay();
        const dateKey = `${day}-${month + 1}-${year}`;
        const nationalDate = NATIONAL_DATES[dateKey];
        const islamicDate = IMPORTANT_DATES[dateKey];
        const hijri = formatHijriDate(date);
        const isToday = day === today && month === todayMonth && year === todayYear;
        
        const dayCell = document.createElement('div');
        dayCell.className = 'h-20 flex flex-col items-center justify-center rounded-lg p-2 text-center transition-all duration-300 border';
        
        // Highlight hari ini
        if (isToday) {
            dayCell.className += ' bg-amber-500 border-amber-400 ring-2 ring-amber-300';
            dayCell.innerHTML = `
                <div class="font-bold text-lg text-white">${day}</div>
                <div class="text-xs text-white">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs text-white font-semibold">Hari Ini</div>
            `;
        }
        // Hari libur nasional
        else if (nationalDate && nationalDate.type === 'libur') {
            dayCell.className += ' bg-red-900/40 border-red-400';
            dayCell.innerHTML = `
                <div class="font-bold text-lg text-white">${day}</div>
                <div class="text-xs text-red-200">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs font-semibold mt-1 text-red-100">🏖️ Libur</div>
            `;
        }
        // Cuti bersama
        else if (nationalDate && nationalDate.type === 'cuti') {
            dayCell.className += ' bg-orange-900/30 border-orange-400';
            dayCell.innerHTML = `
                <div class="font-bold text-lg text-white">${day}</div>
                <div class="text-xs text-orange-200">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs font-semibold mt-1 text-orange-100">📅 Cuti</div>
            `;
        }
        // Hari peringatan nasional
        else if (nationalDate && nationalDate.type === 'peringatan') {
            dayCell.className += ' bg-purple-900/30 border-purple-400';
            dayCell.innerHTML = `
                <div class="font-bold text-white">${day}</div>
                <div class="text-xs text-purple-200">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs text-purple-300">🎗️</div>
            `;
        }
        // Hari penting Islam
        else if (islamicDate) {
            const bgColor = islamicDate.type === 'major' ? 'bg-emerald-900/40' : 'bg-teal-900/30';
            dayCell.className += ` ${bgColor} border-emerald-400`;
            dayCell.innerHTML = `
                <div class="font-bold text-lg text-white">${day}</div>
                <div class="text-xs text-emerald-200">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs font-semibold mt-1 text-emerald-100">⭐ Islam</div>
            `;
        }
        // Hari Jumat
        else if (dayOfWeek === 5) {
            dayCell.className += ' bg-amber-900/30 border-amber-400';
            dayCell.innerHTML = `
                <div class="font-bold">${day}</div>
                <div class="text-xs text-amber-200">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs text-amber-300">Jumat</div>
            `;
        }
        // Hari biasa
        else {
            dayCell.className += ' bg-white/5 hover:bg-white/10 border-white/5';
            dayCell.innerHTML = `
                <div class="font-bold">${day}</div>
                <div class="text-xs text-gray-400">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
            `;
        }
        
        calendarGrid.appendChild(dayCell);
    }
}

function renderSholatSchedule() {
    const sholatGrid = document.getElementById('sholatGrid');
    const now = new Date();
    const isFriday = now.getDay() === 5;
    
    const times = SHOLAT_TIMES[selectedCity];
    const sholatList = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
    
    let html = '';
    
    sholatList.forEach(sholat => {
        html += `
            <div class="bg-gradient-to-br from-amber-600/30 to-amber-800/30 rounded-xl p-4 text-center border border-amber-400/30 hover:from-amber-600/50 hover:to-amber-800/50 transition-all">
                <div class="text-white font-bold text-lg mb-1">${sholat.charAt(0).toUpperCase() + sholat.slice(1)}</div>
                <div class="text-amber-200 text-sm">${times[sholat]}</div>
            </div>
        `;
    });
    
    if (isFriday) {
        html += `
            <div class="bg-gradient-to-br from-emerald-600/30 to-emerald-800/30 rounded-xl p-4 text-center border border-emerald-400/30">
                <div class="text-white font-bold text-lg mb-1">Jumat</div>
                <div class="text-emerald-200 text-sm">${times.jumat}</div>
            </div>
        `;
    }
    
    sholatGrid.innerHTML = html;
}

function updateTime() {
    const now = new Date();
    
    // Update jam WIB (real-time)
    updateClock();
    
    // Update Gregorian date
    document.getElementById('gregorianDate').textContent = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }).format(now);
    
    // Update Hijri date
    const hijri = formatHijriDate(now);
    document.getElementById('hijriDate').textContent = hijri.full;
    document.getElementById('hijriMonth').textContent = ISLAMIC_MONTHS[hijri.month];
    document.getElementById('hijriYear').textContent = hijri.year + ' H';
    document.getElementById('dayOfWeek').textContent = `Hari ${new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(now)}`;
    
    // Update Indonesian date
    document.getElementById('indonesianDateFull').textContent = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(now);
    document.getElementById('indonesianDay').textContent = `Tahun ${now.getFullYear()}`;
    
    renderCalendar();
    renderSholatSchedule();
    renderImportantIslamicDates();
    renderNationalHolidays();
}

function updateClock() {
    const now = new Date();
    
    // Format jam WIB
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('currentTime').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Hitung waktu sholat berikutnya
    updateNextPrayerInfo(now);
}

function updateNextPrayerInfo(now) {
    const times = SHOLAT_TIMES[selectedCity];
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    const prayerTimes = [
        { name: 'Subuh', time: times.subuh },
        { name: 'Dzuhur', time: times.dzuhur },
        { name: 'Ashar', time: times.ashar },
        { name: 'Maghrib', time: times.maghrib },
        { name: 'Isya', time: times.isya }
    ];
    
    let nextPrayer = null;
    let minDiff = Infinity;
    
    prayerTimes.forEach(prayer => {
        const [h, m] = prayer.time.split(':').map(Number);
        const prayerMinutes = h * 60 + m;
        const diff = prayerMinutes - currentTime;
        
        if (diff > 0 && diff < minDiff) {
            minDiff = diff;
            nextPrayer = prayer;
        }
    });
    
    if (nextPrayer) {
        const hours = Math.floor(minDiff / 60);
        const minutes = minDiff % 60;
        
        let countdownText = '';
        if (hours > 0) {
            countdownText = `${hours} jam ${minutes} menit lagi`;
        } else {
            countdownText = `${minutes} menit lagi`;
        }
        
        document.getElementById('nextPrayerInfo').textContent = 
            `Sholat ${nextPrayer.name} dalam ${countdownText} (${nextPrayer.time})`;
    } else {
        document.getElementById('nextPrayerInfo').textContent = 
            `Sholat Subuh besok pukul ${times.subuh}`;
    }
}

function renderImportantIslamicDates() {
    const container = document.getElementById('importantDates');
    const currentMonth = currentViewMonth;
    const currentYear = currentViewYear;
    
    let html = '';
    let foundDates = [];
    
    // Cari tanggal penting di bulan ini
    Object.keys(IMPORTANT_DATES).forEach(dateKey => {
        const [day, month, year] = dateKey.split('-').map(Number);
        
        // Cek apakah di bulan Gregorian saat ini
        if (month - 1 === currentMonth && year === currentYear) {
            const dateInfo = IMPORTANT_DATES[dateKey];
            foundDates.push({
                day: day,
                name: dateInfo.name,
                hijri: dateInfo.hijri || '',
                type: dateInfo.type
            });
        }
    });
    
    if (foundDates.length > 0) {
        // Sort by day
        foundDates.sort((a, b) => a.day - b.day);
        
        foundDates.forEach(date => {
            const colorClass = date.type === 'major' ? 'text-amber-300' : 'text-amber-200';
            const iconClass = date.type === 'major' ? '⭐' : '📅';
            
            html += `
                <div class="flex justify-between items-start p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                    <div class="flex-1">
                        <div class="font-bold text-amber-100">${iconClass} ${date.name}</div>
                        <div class="text-xs text-amber-200 mt-1">${date.hijri}</div>
                    </div>
                    <div class="${colorClass} font-bold text-lg ml-2">
                        ${date.day}
                    </div>
                </div>
            `;
        });
    } else {
        html = `
            <div class="text-center text-amber-200/70 text-sm py-4">
                Tidak ada tanggal penting Islam di bulan ini.
            </div>
        `;
    }
    
    container.innerHTML = html;
}

function renderNationalHolidays() {
    const container = document.getElementById('nationalDates');
    const currentMonth = currentViewMonth;
    const currentYear = currentViewYear;
    
    let html = '';
    let foundDates = [];
    
    // Cari hari libur di bulan ini
    Object.keys(NATIONAL_DATES).forEach(dateKey => {
        const [day, month, year] = dateKey.split('-').map(Number);
        
        if (month - 1 === currentMonth && year === currentYear) {
            foundDates.push({
                day: day,
                month: month,
                name: NATIONAL_DATES[dateKey].name,
                type: NATIONAL_DATES[dateKey].type
            });
        }
    });
    
    if (foundDates.length > 0) {
        // Sort by day
        foundDates.sort((a, b) => a.day - b.day);
        
        foundDates.forEach(date => {
            let colorClass, badgeClass, icon, label;
            
            if (date.type === 'libur') {
                colorClass = 'text-red-300';
                badgeClass = 'bg-red-500/30';
                icon = '🏖️';
                label = 'Libur Nasional';
            } else if (date.type === 'cuti') {
                colorClass = 'text-orange-300';
                badgeClass = 'bg-orange-500/30';
                icon = '📅';
                label = 'Cuti Bersama';
            } else {
                colorClass = 'text-purple-300';
                badgeClass = 'bg-purple-500/30';
                icon = '🎗️';
                label = 'Peringatan';
            }
            
            html += `
                <div class="flex justify-between items-start p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                    <div class="flex-1">
                        <div class="font-bold ${colorClass}">${icon} ${date.name}</div>
                        <div class="text-xs mt-1">
                            <span class="px-2 py-0.5 rounded text-xs font-semibold ${badgeClass}">${label}</span>
                        </div>
                    </div>
                    <div class="font-bold text-white text-lg ml-2">
                        ${date.day}
                    </div>
                </div>
            `;
        });
    } else {
        html = `
            <div class="text-center text-indigo-200/70 text-sm py-4">
                Tidak ada hari libur atau peringatan nasional di bulan ini.
            </div>
        `;
    }
    
    container.innerHTML = html;
}

function switchMode(mode) {
    const isHijriah = mode === 'hijriah';
    
    // Update buttons
    const hijriahBtn = document.getElementById('hijriahBtn');
    const nasionalBtn = document.getElementById('nasionalBtn');
    
    if (isHijriah) {
        hijriahBtn.className = 'px-6 py-2 rounded-full transition-all duration-300 font-semibold bg-amber-900/50 text-amber-100';
        nasionalBtn.className = 'px-6 py-2 rounded-full transition-all duration-300 font-semibold text-white/70';
    } else {
        hijriahBtn.className = 'px-6 py-2 rounded-full transition-all duration-300 font-semibold text-white/70';
        nasionalBtn.className = 'px-6 py-2 rounded-full transition-all duration-300 font-semibold bg-indigo-900/50 text-indigo-100';
    }
    
    // Update title
    document.getElementById('mainTitle').textContent = isHijriah ? 'Kalender Islam' : 'Kalender Nasional';
    document.getElementById('mainSubtitle').classList.toggle('hidden', !isHijriah);
    document.getElementById('mainSubtitleNasional').classList.toggle('hidden', isHijriah);
    
    // Update sections
    document.getElementById('hijriSection').classList.toggle('hidden', !isHijriah);
    document.getElementById('nasionalDateSection').classList.toggle('hidden', isHijriah);
    document.getElementById('yearInfo').classList.toggle('hidden', !isHijriah);
    document.getElementById('infoSection').classList.toggle('hidden', !isHijriah);
    
    document.getElementById('islamicDatesSection').classList.toggle('hidden', !isHijriah);
    document.getElementById('nationalDatesSection').classList.toggle('hidden', isHijriah);
    
    // Update background
    document.getElementById('bgPattern').className = isHijriah ? 
        'fixed inset-0 z-0 opacity-30 islamic-pattern pointer-events-none' : 
        'fixed inset-0 z-0 opacity-30 indonesian-pattern pointer-events-none';
}

function populateCityDropdown() {
    const citySelect = document.getElementById('citySelect');
    citySelect.innerHTML = CITIES.map(city => 
        `<option value="${city.value}"${city.value === selectedCity ? ' selected' : ''}>${city.label}</option>`
    ).join('');
}

function updateCity() {
    selectedCity = document.getElementById('citySelect').value;
    renderSholatSchedule();
}

function toggleConverter() {
    const converterSection = document.getElementById('converterSection');
    converterSection.classList.toggle('hidden');
    
    if (!converterSection.classList.contains('hidden')) {
        document.getElementById('gregorianInput').value = new Date().toISOString().split('T')[0];
        convertDate();
    }
}

function convertDate() {
    const gregorianInput = document.getElementById('gregorianInput').value;
    if (!gregorianInput) {
        alert('Silakan pilih tanggal Masehi terlebih dahulu');
        return;
    }
    
    const date = new Date(gregorianInput);
    const hijri = formatHijriDate(date);
    document.getElementById('convertedHijri').textContent = hijri.full;
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    switchMode('hijriah');
    populateCityDropdown();
    updateTime();
    updateMonthYearDisplay(); // Initialize month/year display
    
    // Update clock every second for real-time display
    setInterval(updateClock, 1000);
    
    // Update calendar and date info every minute
    setInterval(updateTime, 60000);
    
    // Setup event listeners
    document.getElementById('gregorianInput').addEventListener('change', convertDate);
});

console.log('Kalender Islam & Nasional Indonesia - Ready!');
