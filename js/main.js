// DOM Elements
const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const btnCheckIn = document.getElementById('btn-checkin');
const btnCheckOut = document.getElementById('btn-checkout');
const statusText = document.getElementById('map-status');
const locationText = document.getElementById('location-text');
const dateEl = document.getElementById('current-date');
const timeEl = document.getElementById('current-time');
const dailyRevenueInput = document.getElementById('daily-revenue');
const btnAddRevenue = document.getElementById('btn-add-revenue');
const commissionEl = document.getElementById('commission-amt');
const totalEl = document.querySelector('.total-amt');

// State
let state = {
    isCheckedIn: false,
    checkInTime: null,
    checkOutTime: null,
    currentRevenue: 0,
    baseSalary: 6000000,
    allowance: 1500000,
    commissionRate: 0.05,
    location: null
};

// --- Initialization ---
function init() {
    loadState();
    setupNavigation();
    setupClock();
    setupAttendance();
    setupSalary();
    updateUI();
}

function loadState() {
    const saved = localStorage.getItem('fieldSalesAppState');
    if (saved) {
        state = { ...state, ...JSON.parse(saved) };
    }
}

function saveState() {
    localStorage.setItem('fieldSalesAppState', JSON.stringify(state));
    updateUI();
}

// --- Navigation ---
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (item.classList.contains('floating-action')) return; // ignore fab for now

            const targetId = item.dataset.target;

            // Update Nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update View
            views.forEach(view => view.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// --- Time & Date ---
function setupClock() {
    const updateTime = () => {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString('vi-VN');
        timeEl.textContent = now.toLocaleTimeString('vi-VN');
    };
    updateTime();
    setInterval(updateTime, 1000);
}

// --- Attendance ---
function setupAttendance() {
    btnCheckIn.addEventListener('click', async () => {
        if (state.isCheckedIn) return;

        btnCheckIn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang xử lý...';

        // Simulate GPS fetch
        await new Promise(r => setTimeout(r, 1500));
        const mockLocation = "10.7769° N, 106.7009° E (Quận 1, TP.HCM)";

        state.isCheckedIn = true;
        state.checkInTime = new Date().toISOString();
        state.location = mockLocation;
        state.checkOutTime = null; // reset for new day

        saveState();
        alert("Check-in thành công tại: " + mockLocation);
    });

    btnCheckOut.addEventListener('click', () => {
        if (!state.isCheckedIn) return;

        if (confirm("Bạn có chắc muốn Check-out và kết thúc ngày làm việc?")) {
            state.isCheckedIn = false;
            state.checkOutTime = new Date().toISOString();
            saveState();
            alert("Check-out thành công!");
        }
    });
}

// --- Salary & Revenue ---
function setupSalary() {
    btnAddRevenue.addEventListener('click', () => {
        const val = parseInt(dailyRevenueInput.value);
        if (isNaN(val) || val < 0) {
            alert("Vui lòng nhập số tiền hợp lệ");
            return;
        }

        state.currentRevenue += val;
        dailyRevenueInput.value = "";
        saveState();
        alert("Đã ghi nhận doanh số: " + formatMoney(val));
    });
}

function updateUI() {
    // Attendance UI
    if (state.isCheckedIn) {
        btnCheckIn.disabled = true;
        btnCheckIn.style.opacity = "0.5";
        btnCheckIn.innerHTML = '<i class="fa-solid fa-check"></i> Đã Check-in';

        btnCheckOut.disabled = false;
        btnCheckOut.classList.add('active-btn');

        statusText.textContent = "Đang trực tuyến";
        statusText.style.color = "var(--success-color)";
        locationText.textContent = state.location || "Đang cập nhật vị trí...";
    } else {
        btnCheckIn.disabled = false;
        btnCheckIn.style.opacity = "1";
        btnCheckIn.innerHTML = '<i class="fa-solid fa-fingerprint"></i> Check In';

        btnCheckOut.disabled = true;
        btnCheckOut.classList.remove('active-btn');

        statusText.textContent = "Chưa Check-in";
        statusText.style.color = "var(--text-muted)";
    }

    // Salary UI
    const commission = state.currentRevenue * state.commissionRate;
    const total = state.baseSalary + state.allowance + commission;

    commissionEl.textContent = formatMoney(commission);
    totalEl.textContent = formatMoney(total);
}

function formatMoney(amount) {
    return amount.toLocaleString('vi-VN') + ' ₫';
}

// Run
document.addEventListener('DOMContentLoaded', init);
