// Islamic Calendar Application
// Menggunakan algoritma Umm al-Qura untuk konversi tanggal

// Data untuk important Islamic dates (bisa dikembangkan lagi)
const ISLAMIC_MONTHS = [
    "Muharam", "Safar", "Rabi'ul Awal", "Rabi'ul Akhir", 
    "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban", 
    "Ramadhan", "Syawal", "Dzul Qa'dah", "Dzul Hijjah"
];

const IMPORTANT_DATES = {
    // Tahun ini (bisa disesuaikan)
    "1-1": { name: "Tahun Baru Islam", type: "major" },
    "7-1": { name: "Asyura", type: "minor" },
    "12-1": { name: "Maulid Nabi Muhammad SAW", type: "major" },
    "15-8": { name: "Nisfu Sya'ban", type: "minor" },
    "1-9": { name: "Awal Ramadhan", type: "major" },
    "27-9": { name: "Isra Mikraj Nabi Muhammad SAW", type: "major" },
    "1-10": { name: "Idul Fitri", type: "major" },
    // "10-12": { name: "Idul Adha", type: "major" }, // Tanggal ini berubah setiap tahun
    "25-12": { name: "Tahun Baru Masehi", type: "secular" }
};

// Fungsi untuk mendapatkan tanggal Gregorian saat ini
function getGregorianDate() {
    const date = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Intl.DateTimeFormat('id-ID', options).format(date);
}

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

// Fungsi untuk mendapatkan nama bulan dalam bahasa Arab
function getHijriMonthName(monthNumber) {
    const arabicMonths = [
        'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 
        'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان', 
        'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
    ];
    return arabicMonths[monthNumber] || '';
}

// Algoritma konversi Gregorian ke Hijriah (Umm al-Qura approximation)
function gregorianToHijri(date) {
    // Tanggal referensi: 1 Muharam 1445 = 19 Juli 2023
    // Ini adalah pendekatan sederhana, untuk akurasi tinggi gunakan library khusus
    
    const hijriEpoch = new Date(622, 6, 19); // 1 Muharam 1 AH = 19 July 622 AD (Gregorian)
    const msPerDay = 24 * 60 * 60 * 1000;
    
    // Hitung selisih hari dari epoch
    const daysSinceEpoch = Math.floor((date - hijriEpoch) / msPerDay);
    
    // Tahun Hijriah (354 hari per tahun)
    let hijriYear = Math.floor(daysSinceEpoch / 354) + 1;
    
    // Koreksi jika perlu
    let testDate = hijriToGregorian(hijriYear, 1, 1);
    while (date < testDate) {
        hijriYear--;
        testDate = hijriToGregorian(hijriYear, 1, 1);
    }
    
    // Bulan dan tanggal
    let remainingDays = daysSinceEpoch - (hijriToGregorian(hijriYear, 1, 1) - hijriEpoch) / msPerDay;
    
    let hijriMonth = 0;
    let hijriDay = Math.floor(remainingDays) + 1;
    
    // Hitung bulan
    let daysInMonth = 30; // Default bulan penuh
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
    // Tanggal referensi: 1 Muharam 1445 = 19 Juli 2023
    const referenceDate = new Date(2023, 6, 19); // July is month 6 (0-indexed)
    const referenceHijriYear = 1444;
    const referenceHijriMonth = 0; // Muharam
    const referenceHijriDay = 1;
    
    // Hitung selisih tahun dan bulan
    const yearDiff = year - referenceHijriYear;
    const monthDiff = month - referenceHijriMonth;
    
    // Aproximasi jumlah hari (354.367 hari per tahun, 29.5 hari per bulan)
    const daysDiff = Math.round(yearDiff * 354.367 + monthDiff * 29.5 + (day - referenceHijriDay));
    
    const resultDate = new Date(referenceDate.getTime() + daysDiff * 24 * 60 * 60 * 1000);
    return resultDate;
}

// Cek tahun kabisat Hijriah
function isLeapHijri(year) {
    // Pola tahun kabisat Hijriah: 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29
    const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
    return leapYears.includes(year % 30);
}

// Fungsi untuk format tanggal Hijriah
function formatHijriDate(date) {
    const hijri = gregorianToHijri(date);
    return {
        arabic: `${hijri.day} ${getHijriMonthName(hijri.month)} ${hijri.year}`,
        english: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year}`,
        day: hijri.day,
        month: hijri.month,
        year: hijri.year
    };
}

// Fungsi untuk membuat kalender bulan saat ini
function createCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-11
    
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
        const hijri = formatHijriDate(date);
        
        const dayCell = document.createElement('div');
        dayCell.className = 'bg-white/10 hover:bg-white/20 rounded-lg p-2 text-center transition-all duration-300 border border-white/5';
        
        // Highlight hari Jumat
        if (date.getDay() === 5) {
            dayCell.className += ' border-emerald-400 bg-emerald-900/30';
        }
        
        dayCell.innerHTML = `
            <div class="text-white font-bold text-lg">${day}</div>
            <div class="arabic-text text-xs text-yellow-200 mt-1">${hijri.arabic}</div>
        `;
        
        calendarGrid.appendChild(dayCell);
    }
}

// Fungsi untuk menampilkan tanggal penting
function showImportantDates() {
    const container = document.getElementById('importantDates');
    const now = new Date();
    const currentMonth = now.getMonth(); // 0-11
    const currentYear = now.getFullYear();
    
    // Cari tanggal penting di bulan ini
    let importantDatesHtml = '';
    
    // Cek semua tanggal penting
    for (const [dateKey, dateInfo] of Object.entries(IMPORTANT_DATES)) {
        const [day, month] = dateKey.split('-').map(Number);
        
        // Jika ini bulan ini (dengan penyesuaian tahun Hijriah)
        if (month - 1 === currentMonth || (currentMonth === 11 && month === 1 && currentYear > 2023)) {
            const date = new Date(currentYear, month - 1, day);
            const hijri = formatHijriDate(date);
            
            const dateObj = {
                day: day,
                month: month - 1,
                year: currentYear,
                arabic: `${hijri.day} ${getHijriMonthName(hijri.month)} ${hijri.year}`,
                english: `${hijri.day} ${ISLAMIC_MONTHS[hijri.month]} ${hijri.year}`
            };
            
            const colorClass = dateInfo.type === 'major' ? 'text-red-300' : 'text-emerald-200';
            importantDatesHtml += `
                <div class="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div>
                        <div class="font-bold text-emerald-100">${dateInfo.name}</div>
                        <div class="text-sm text-emerald-200">${dateObj.arabic}</div>
                    </div>
                    <div class="${colorClass} font-bold">${dateObj.english}</div>
                </div>
            `;
        }
    }
    
    // Jika tidak ada tanggal penting di bulan ini, tampilkan info umum
    if (importantDatesHtml === '') {
        importantDatesHtml = `
            <div class="text-center text-emerald-200/70 text-sm py-4">
                Tidak ada tanggal penting terdaftar untuk bulan ini.<br>
                Bulan ini adalah ${ISLAMIC_MONTHS[currentMonth]}.
            </div>
        `;
    }
    
    container.innerHTML = importantDatesHtml;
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
        // Set today's date as default if section is opened
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('gregorianInput').value = today;
        convertDate();
    }
}

// Fungsi untuk update waktu secara real-time
function updateTime() {
    const now = new Date();
    
    // Update tanggal Gregorian
    document.getElementById('gregorianDate').textContent = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }).format(now);
    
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
}

// Fungsi untuk animasi saat load
function animateElements() {
    const elements = document.querySelectorAll('h1, h2, h3, .bg-white/10, button');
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
            setInterval(refreshAtMidnight, 24 * 60 * 60 * 1000); // Refresh setiap hari
        }, msUntilMidnight);
    };
    
    refreshAtMidnight();
    
    // Set up event listener untuk input date
    document.getElementById('gregorianInput').addEventListener('change', convertDate);
});

// Fungsi helper untuk debugging
console.log('Islamic Calendar App Loaded');
console.log('Current Date:', new Date());
const todayHijri = formatHijriDate(new Date());
console.log('Today in Hijri:', todayHijri);
