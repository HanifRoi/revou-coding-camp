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

// Bulan Hijriah
const ISLAMIC_MONTHS = [
    "Muharam", "Safar", "Rabi'ul Awal", "Rabi'ul Akhir", 
    "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban", 
    "Ramadhan", "Syawal", "Dzul Qa'dah", "Dzul Hijjah"
];

// Tanggal Penting Islam
const IMPORTANT_DATES = {
    "10-1": { name: "Asyura", type: "minor" },
    "12-3": { name: "Maulid Nabi Muhammad SAW", type: "major" },
    "27-7": { name: "Isra Mikraj", type: "major" },
    "1-9": { name: "Awal Ramadhan", type: "major" },
    "17-9": { name: "Nuzulul Quran", type: "minor" },
    "1-10": { name: "Idul Fitri", type: "major" },
    "10-12": { name: "Idul Adha", type: "major" },
    "1-1": { name: "Tahun Baru Hijriah", type: "major" }
};

// Hari Libur Nasional Indonesia 2025
const NATIONAL_DATES = {
    "1-1": { name: "Tahun Baru 2025", type: "libur" },
    "29-1": { name: "Tahun Baru Imlek", type: "libur" },
    "29-3": { name: "Hari Raya Nyepi", type: "libur" },
    "31-3": { name: "Isra Mikraj", type: "libur" },
    "18-4": { name: "Wafat Isa Al-Masih", type: "libur" },
    "31-3": { name: "Hari Raya Idul Fitri", type: "libur" },
    "1-4": { name: "Hari Raya Idul Fitri", type: "libur" },
    "1-5": { name: "Hari Buruh", type: "libur" },
    "29-5": { name: "Kenaikan Isa Al-Masih", type: "libur" },
    "1-6": { name: "Hari Lahir Pancasila", type: "libur" },
    "7-6": { name: "Hari Raya Waisak", type: "libur" },
    "7-6": { name: "Idul Adha", type: "libur" },
    "28-6": { name: "Tahun Baru Islam 1447 H", type: "libur" },
    "17-8": { name: "Hari Kemerdekaan RI", type: "libur" },
    "6-9": { name: "Maulid Nabi Muhammad SAW", type: "libur" },
    "25-12": { name: "Hari Raya Natal", type: "libur" }
};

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
    const year = now.getFullYear();
    const month = now.getMonth();
    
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
        const dateKey = `${day}-${month + 1}`;
        const nationalDate = NATIONAL_DATES[dateKey];
        const hijri = formatHijriDate(date);
        const isToday = day === today;
        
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
            dayCell.className += ' libur-nasional';
            dayCell.innerHTML = `
                <div class="font-bold text-lg">${day}</div>
                <div class="text-xs">${hijri.day} ${ISLAMIC_MONTHS[hijri.month]}</div>
                <div class="text-xs font-semibold mt-1">${nationalDate.name}</div>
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
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let html = '';
    let foundDates = [];
    
    // Cari tanggal penting di bulan ini
    Object.keys(IMPORTANT_DATES).forEach(dateKey => {
        const [day, month] = dateKey.split('-').map(Number);
        const dateInfo = IMPORTANT_DATES[dateKey];
        
        // Konversi ke Gregorian untuk bulan ini
        const testDate = new Date(currentYear, currentMonth, day);
        const hijriTest = formatHijriDate(testDate);
        
        // Cek apakah bulan Hijriah cocok
        if (hijriTest.month === month - 1) {
            foundDates.push({
                day: hijriTest.day,
                month: ISLAMIC_MONTHS[hijriTest.month],
                name: dateInfo.name,
                type: dateInfo.type,
                gregorianDate: testDate
            });
        }
    });
    
    if (foundDates.length > 0) {
        foundDates.forEach(date => {
            const colorClass = date.type === 'major' ? 'text-amber-300' : 'text-amber-200';
            html += `
                <div class="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                    <div>
                        <div class="font-bold text-amber-100">${date.name}</div>
                        <div class="text-sm text-amber-200">${date.day} ${date.month}</div>
                    </div>
                    <div class="${colorClass} font-bold text-sm">
                        ${date.gregorianDate.getDate()} ${new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(date.gregorianDate)}
                    </div>
                </div>
            `;
        });
    } else {
        html = `
            <div class="text-center text-amber-200/70 text-sm py-4">
                Tidak ada tanggal penting Islam di bulan ini.<br>
                <span class="text-xs">Bulan Hijriah: ${ISLAMIC_MONTHS[formatHijriDate(now).month]}</span>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

function renderNationalHolidays() {
    const container = document.getElementById('nationalDates');
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let html = '';
    let foundDates = [];
    
    // Cari hari libur di bulan ini
    Object.keys(NATIONAL_DATES).forEach(dateKey => {
        const [day, month] = dateKey.split('-').map(Number);
        
        if (month - 1 === currentMonth) {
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
            const colorClass = 'text-indigo-300';
            const badgeClass = 'bg-indigo-500/30';
            
            html += `
                <div class="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                    <div>
                        <div class="font-bold ${colorClass}">${date.name}</div>
                        <div class="text-xs text-indigo-200">Hari ${date.type === 'libur' ? 'Libur' : 'Peringatan'}</div>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-1 rounded text-xs font-semibold ${badgeClass}">Nasional</span>
                        <span class="font-bold text-white">${date.day} ${new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(new Date(currentYear, date.month - 1, date.day))}</span>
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
    
    // Update clock every second for real-time display
    setInterval(updateClock, 1000);
    
    // Update calendar and date info every minute
    setInterval(updateTime, 60000);
    
    // Setup event listeners
    document.getElementById('gregorianInput').addEventListener('change', convertDate);
});

console.log('Kalender Islam & Nasional Indonesia - Ready!');
