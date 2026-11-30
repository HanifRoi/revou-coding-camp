// Islamic & Indonesian National Calendar Application
// Menggunakan algoritma Umm al-Qura untuk konversi tanggal

// Data untuk important Islamic dates (bisa dikembangkan lagi)
const ISLAMIC_MONTHS = [
    "Muharam", "Safar", "Rabi'ul Awal", "Rabi'ul Akhir", 
    "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban", 
    "Ramadhan", "Syawal", "Dzul Qa'dah", "Dzul Hijjah"
];

const ISLAMIC_MONTHS_ARABIC = [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 
    'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان', 
    'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];

const IMPORTANT_DATES = {
    "1-1": { name: "Tahun Baru Islam", type: "major" },
    "7-1": { name: "Asyura", type: "minor" },
    "12-1": { name: "Maulid Nabi Muhammad SAW", type: "major" },
    "15-8": { name: "Nisfu Sya'ban", type: "minor" },
    "1-9": { name: "Awal Ramadhan", type: "major" },
    "27-9": { name: "Isra Mikraj Nabi Muhammad SAW", type: "major" },
    "1-10": { name: "Idul Fitri", type: "major" },
    "25-12": { name: "Tahun Baru Masehi", type: "secular" }
};

// Data untuk hari libur dan peringatan nasional Indonesia
const NATIONAL_DATES = {
    "1-1": { name: "Tahun Baru 2025", type: "libur", category: "internasional" },
    "10-2": { name: "Hari Peringatan Gerakan Pramuka", type: "peringatan", category: "khusus" },
    "11-3": { name: "Isra Mikraj Nabi Muhammad SAW", type: "libur", category: "islam" },
    "20-3": { name: "Hari Agung Rajab", type: "peringatan", category: "islam" },
    "1-4": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "2-4": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "3-4": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "10-4": { name: "Hari Raya Idul Adha", type: "libur", category: "islam" },
    "1-5": { name: "Hari Buruh Internasional", type: "libur", category: "internasional" },
    "9-5": { name: "Hari Raya Idul Adha", type: "libur", category: "islam" },
    "29-5": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "30-5": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "1-6": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "6-6": { name: "Hari Raya Idul Adha", type: "libur", category: "islam" },
    "10-7": { name: "Tahun Baru Islam 1447 H", type: "libur", category: "islam" },
    "17-8": { name: "Hari Kemerdekaan RI", type: "libur", category: "nasional" },
    "25-9": { name: "Hari Raya Idul Adha", type: "libur", category: "islam" },
    "1-10": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "2-10": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "3-10": { name: "Hari Raya Idul Fitri", type: "libur", category: "islam" },
    "17-10": { name: "Hari Santri Nasional", type: "peringatan", category: "nasional" },
    "16-11": { name: "Hari Guru Nasional", type: "peringatan", category: "nasional" },
    "20-11": { name: "Hari Pahlawan", type: "peringatan", category: "nasional" },
    "25-12": { name: "Hari Raya Idul Adha", type: "libur", category: "islam" },
    "31-12": { name: "Tahun Baru 2026", type: "libur", category: "internasional" }
};

// Fungsi untuk mendapatkan nama hari dalam bahasa Arab
function getHijriDayName(dayNumber) {
    const arabicDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    return arabicDays[dayNumber] || '';
}

// Fungsi untuk mendapatkan nama hari dalam bahasa Indonesia
function getIndonesianDayName(dayNumber) {
    const indonesianDays = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return indonesianDays[dayNumber] || '';
}

// Algoritma konversi Gregorian ke Hijriah (Umm al-Qura approximation)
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
    
    let daysInMonth = 30;
    let daysAccumulated = 0;
    
    for (let i = 0; i < 12; i++) {
        daysInMonth = ((i + 1) % 2 === 1 && i < 11) || (i === 11 && isLeapHijri(hijriYear)) ? 30 : 29;
        
        if (daysAccumulated + daysInMonth >= hijriDay) {
            hijriMonth = i;
            hijriDay = hijriDay - daysAccumulated;
            break;
        }
        
        daysAccumulated += daysInMonth;
    }
    
    return {
        year: hijriYear,
        month: hijriMonth,
        day: hijriDay
    };
}

// Fungsi kebalikan: Hijriah ke Gregorian
function hijriToGregorian(year, month, day) {
    const referenceDate = new Date(2023, 6, 19);
    const referenceHijriYear = 1444;
    const referenceHijriMonth = 0;
    const referenceHijriDay = 1;
    
    const yearDiff = year - referenceHijriYear;
    const monthDiff = month - referenceHijriMonth;
    
    const daysDiff = Math.round(yearDiff * 354.367 + monthDiff * 29.5 + (day - referenceHijriDay));
    
    const resultDate = new Date(referenceDate.getTime() + daysDiff * 24 * 60 * 60 * 1000);
    return resultDate;
}

// Cek tahun kabisat Hijriah
function isLeapHijri(year) {
    const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
    return leapYears.includes(year % 30);
}

// Fungsi untuk format tanggal Hijriah (font Latin)
function formatHijriDate(date) {
    const hijri = gregorianToHijri(date);
    return {
        arabic: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year}`,
        english: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year}`,
        day: hijri.day,
        month: hijri.month,
        year: hijri.year
    };
}

// Fungsi untuk format tanggal Nasional Indonesia
function formatIndonesianDate(date) {
    const dayName = new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(date);
    const monthName = new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(date);
    const year = date.getFullYear();
    const day = date.getDate();
    
    return {
        arabic: dayName,
        english: monthName,
        dayName: dayName,
        fullDate: `${day} ${monthName} ${year}`
    };
}

// Fungsi untuk mendapatkan tanggal penting hijriah untuk bulan ini
function getIslamicDatesForMonth() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let dates = [];
    
    for (const [dateKey, dateInfo] of Object.entries(IMPORTANT_DATES)) {
        const [day, month] = dateKey.split('-').map(Number);
        
        if (month - 1 === currentMonth) {
            const date = new Date(currentYear, month - 1, day);
            const hijri = formatHijriDate(date);
            
            dates.push({
                day: day,
                month: month - 1,
                year: currentYear,
                arabic: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year}`,
                english: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year}`,
                name: dateInfo.name,
                type: dateInfo.type
            });
        }
    }
    
    return dates;
}

// Fungsi untuk mendapatkan tanggal libur nasional untuk bulan ini
function getNationalDatesForMonth() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let dates = [];
    
    for (const [dateKey, dateInfo] of Object.entries(NATIONAL_DATES)) {
        const [day, month] = dateKey.split('-').map(Number);
        
        if (month - 1 === currentMonth) {
            dates.push({
                day: day,
                month: month - 1,
                year: currentYear,
                name: dateInfo.name,
                type: dateInfo.type,
                category: dateInfo.category
            });
        }
    }
    
    return dates;
}

// Fungsi untuk membuat kalender bulan saat ini
function createCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    // Dapatkan hari pertama bulan ini (0 = Ahad, 1 = Senin, dst)
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Isi sel kosong di awal
    for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'h-16';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Isi tanggal-tanggal
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dayOfWeek = date.getDay();
        const isFriday = dayOfWeek === 5;
        
        // Cek apakah ini hari libur nasional
        const dateKey = `${day}-${month + 1}`;
        const nationalDate = NATIONAL_DATES[dateKey];
        
        const dayCell = document.createElement('div');
        dayCell.className = 'relative h-16 flex flex-col items-center justify-center rounded-lg p-2 text-center transition-all duration-300 border border-white/5';
        
        // Style berdasarkan tipe hari
        if (nationalDate && nationalDate.type === 'libur') {
            dayCell.className += ' libur-nasional';
            dayCell.innerHTML = `
                <div class="font-bold text-lg">${day}</div>
                <div class="text-xs font-semibold">${nationalDate.name}</div>
            `;
        } else if (nationalDate && nationalDate.type === 'peringatan') {
            dayCell.className += ' hari-khusus';
            dayCell.innerHTML = `
                <div class="font-bold text-lg">${day}</div>
                <div class="text-xs font-semibold">${nationalDate.name}</div>
            `;
        } else if (isFriday) {
            dayCell.className += ' bg-amber-900/30 border-amber-400';
            dayCell.innerHTML = `
                <div class="font-bold text-lg">${day}</div>
                <div class="text-xs font-semibold">Jumat</div>
            `;
        } else {
            dayCell.className += ' hover:bg-white/20';
            dayCell.innerHTML = `
                <div class="font-bold text-lg">${day}</div>
            `;
        }
        
        calendarGrid.appendChild(dayCell);
    }
}

// Fungsi untuk menampilkan tanggal penting
function showImportantDates() {
    const islamContainer = document.getElementById('importantDates');
    const nationalContainer = document.getElementById('nationalDates');
    
    // Tampilkan tanggal Islam untuk bulan ini
    const islamDates = getIslamicDatesForMonth();
    let islamDatesHtml = '';
    
    if (islamDates.length > 0) {
        islamDates.forEach(date => {
            const colorClass = date.type === 'major' ? 'text-amber-300' : 'text-amber-200';
            islamDatesHtml += `
                <div class="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div>
                        <div class="font-bold text-amber-100">${date.name}</div>
                        <div class="text-sm text-amber-200">${date.arabic}</div>
                    </div>
                    <div class="${colorClass} font-bold">${date.english}</div>
                </div>
            `;
        });
    } else {
        const hijri = formatHijriDate(new Date());
        islamDatesHtml = `
            <div class="text-center text-amber-200/70 text-sm py-4">
                Tidak ada tanggal penting terdaftar untuk bulan ini.<br>
                Bulan ini adalah ${ISLAMIC_MONTHS[hijri.month]}.
            </div>
        `;
    }
    
    islamContainer.innerHTML = islamDatesHtml;
    
    // Tampilkan tanggal nasional untuk bulan ini
    const nationalDates = getNationalDatesForMonth();
    let nationalDatesHtml = '';
    
    if (nationalDates.length > 0) {
        nationalDates.forEach(date => {
            const colorClass = date.type === 'libur' ? 'text-indigo-300' : 'text-purple-200';
            const badgeClass = date.type === 'libur' ? 'bg-indigo-500/30' : 'bg-purple-500/30';
            
            nationalDatesHtml += `
                <div class="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div>
                        <div class="font-bold ${colorClass}">${date.name}</div>
                        <div class="text-xs text-indigo-200">Hari ${date.type === 'libur' ? 'Libur' : 'Peringatan'}</div>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-1 rounded text-xs font-semibold ${badgeClass}">${date.category}</span>
                        <span class="font-bold text-white">${date.day} ${new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(new Date(date.year, date.month, date.day))}</span>
                    </div>
                </div>
            `;
        });
    } else {
        nationalDatesHtml = `
            <div class="text-center text-indigo-200/70 text-sm py-4">
                Tidak ada hari libur atau peringatan nasional untuk bulan ini.
            </div>
        `;
    }
    
    nationalContainer.innerHTML = nationalDatesHtml;
}

// Fungsi untuk konversi manual
function convertDate() {
    const gregorianInput = document.getElementById('gregorianInput').value;
    if (!gregorianInput) {
        alert('Silakan pilih tanggal Masehi terlebih dahulu');
        return;
    }
    
    const date = new Date(gregorianInput);
    const hijri = formatHijriDate(date);
    
    document.getElementById('convertedHijriArabic').textContent = hijri.arabic;
    document.getElementById('convertedHijriEnglish').textContent = hijri.english;
}

// Fungsi untuk toggle converter section
function toggleConverter() {
    const converterSection = document.getElementById('converterSection');
    converterSection.classList.toggle('hidden');
    
    if (!converterSection.classList.contains('hidden')) {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('gregorianInput').value = today;
        convertDate();
    }
}

// Fungsi untuk switch mode (Hijriah ↔ Nasional)
function switchMode(mode) {
    const isHijriah = mode === 'hijriah';
    
    // Update button styles
    document.getElementById('hijriahBtn').classList.toggle('bg-amber-900/30', isHijriah);
    document.getElementById('hijriahBtn').classList.toggle('bg-white/5', !isHijriah);
    document.getElementById('nasionalBtn').classList.toggle('bg-indigo-900/30', !isHijriah);
    document.getElementById('nasionalBtn').classList.toggle('bg-white/5', isHijriah);
    
    // Update main title
    document.getElementById('mainTitle').textContent = isHijriah ? '�� Kalender Islam' : ' indo Kalender Nasional';
    document.getElementById('mainTitle').classList.toggle('text-amber-100', isHijriah);
    document.getElementById('mainTitle').classList.toggle('text-white', !isHijriah);
    
    // Update subtitles
    document.getElementById('mainSubtitle').classList.toggle('hidden', !isHijriah);
    document.getElementById('mainSubtitleNasional').classList.toggle('hidden', isHijriah);
    
    // Update date cards
    document.getElementById('hijriSection').classList.toggle('hidden', !isHijriah);
    document.getElementById('nasionalDateSection').classList.toggle('hidden', isHijriah);
    
    // Update calendar title
    document.getElementById('calendarTitle').textContent = isHijriah ? 'Kalender Bulan Ini' : 'Kalender Nasional Bulan Ini';
    
    // Update info section
    document.getElementById('infoCard1').classList.toggle('hidden', !isHijriah);
    document.getElementById('infoCard2').classList.toggle('hidden', !isHijriah);
    document.getElementById('infoCard3').classList.toggle('hidden', !isHijriah);
    
    // Update date card title
    document.getElementById('dateCardTitle').textContent = isHijriah ? 'Hari Ini' : 'Tanggal Nasional';
    
    // Update year info
    document.getElementById('yearInfo').classList.toggle('hidden', !isHijriah);
    
    // Update background pattern
    document.getElementById('bgPattern').classList.toggle('islamic-pattern', isHijriah);
    document.getElementById('bgPattern').classList.toggle('indonesian-pattern', !isHijriah);
    
    // Update grid background
    document.body.classList.toggle('from-slate-900', isHijriah);
    document.body.classList.toggle('from-indigo-950', !isHijriah);
    
    // Update date sections visibility
    document.getElementById('gregorianSection').classList.toggle('hidden', !isHijriah);
    
    // Show appropriate dates section
    document.getElementById('islamicDatesSection').classList.toggle('hidden', !isHijriah);
    document.getElementById('nationalDatesSection').classList.toggle('hidden', isHijriah);
    
    // Re-render calendar with appropriate mode
    renderCalendarForMode();
    
    // Update tanggal setelah switch mode
    updateTime();
}

// Fungsi render calendar berdasarkan mode saat ini
function renderCalendarForMode() {
    const isHijriah = document.getElementById('hijriahBtn').classList.contains('bg-amber-900/30');
    
    if (isHijriah) {
        createCalendar();
        showImportantDates();
    } else {
        createCalendar(); // Tetap gunakan kalender Gregorian untuk nasional
        showImportantDates();
    }
}

// Fungsi untuk update waktu secara real-time
function updateTime() {
    const now = new Date();
    const isHijriah = document.getElementById('hijriahBtn').classList.contains('bg-amber-900/30');
    
    // Update tanggal Gregorian (selalu ditampilkan)
    document.getElementById('gregorianDate').textContent = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }).format(now);
    
    if (isHijriah) {
        // Update tanggal Hijriah
        const hijri = formatHijriDate(now);
        document.getElementById('hijriDate').textContent = hijri.arabic;
        document.getElementById('hijriDateEnglish').textContent = hijri.english;
        document.getElementById('hijriMonth').textContent = ISLAMIC_MONTHS[hijri.month];
        document.getElementById('hijriYear').textContent = hijri.year;
        
        // Update nama hari
        const dayOfWeek = getIndonesianDayName(now.getDay());
        document.getElementById('dayOfWeek').textContent = `Hari ${dayOfWeek}`;
        
        // Update kalender
        createCalendar();
        
        // Update tanggal penting
        showImportantDates();
    } else {
        // Update tanggal nasional Indonesia
        const indonesian = formatIndonesianDate(now);
        document.getElementById('indonesianDateArabic').textContent = indonesian.dayName;
        document.getElementById('indonesianDateEnglish').textContent = indonesian.fullDate;
        document.getElementById('indonesianDay').textContent = `Tahun ${now.getFullYear()}`;
        
        // Update kalender
        createCalendar();
        
        // Update tanggal penting
        showImportantDates();
    }
}

// Fungsi untuk animasi saat load
function animateElements() {
    const elements = document.querySelectorAll('h1, h2, h3, .bg-white/5, button');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = `all 0.5s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    });
}

// Event listener untuk saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Set default mode first
    switchMode('hijriah');
    
    // Inisialisasi aplikasi
    updateTime();
    animateElements();
    
    // Auto-refresh setiap hari pada pukul 00:00
    const refreshAtMidnight = function() {
        const now = new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        const msUntilMidnight = midnight - now;
        
        setTimeout(() => {
            location.reload();
            setInterval(refreshAtMidnight, 24 * 60 * 60 * 1000);
        }, msUntilMidnight);
    };
    
    refreshAtMidnight();
    
    // Set up event listener untuk input date
    document.getElementById('gregorianInput').addEventListener('change', convertDate);
});

// Fungsi helper untuk debugging
console.log('Calendar App Loaded');
console.log('Current Date:', new Date());
