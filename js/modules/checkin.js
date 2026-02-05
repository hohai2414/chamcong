export default {
    render: () => {
        return `
            <div class="card" style="max-width: 600px; margin: 0 auto; text-align: center; padding: 40px;">
                <div style="font-size: 3rem; font-weight: bold; margin-bottom: 10px;" id="clock">00:00:00</div>
                <div style="color: var(--text-muted); margin-bottom: 30px;" id="date">Thứ Hai, 29/01/2026</div>

                <div style="display: flex; gap: 20px; justify-content: center; margin-bottom: 30px;">
                    <div class="status-badge status-success">
                        <i class="fa-solid fa-wifi"></i> WiFi: CongTy_Official
                    </div>
                    <div class="status-badge status-success">
                        <i class="fa-solid fa-location-dot"></i> GPS: Văn phòng Chính
                    </div>
                </div>

                <button id="btn-checkin-action" style="
                    width: 200px; 
                    height: 200px; 
                    border-radius: 50%; 
                    background: linear-gradient(135deg, var(--primary), #4338ca); 
                    color: white; 
                    border: 8px solid rgba(255,255,255,0.2); 
                    font-size: 1.5rem; 
                    font-weight: bold; 
                    cursor: pointer; 
                    box-shadow: 0 10px 25px rgba(79, 70, 229, 0.4);
                    transition: transform 0.2s;
                ">
                    CHECK IN
                </button>

                <div style="margin-top: 30px; color: var(--text-muted);">
                    Ca làm việc: <span style="font-weight: bold; color: var(--text-main);">Hành chính (08:00 - 17:30)</span>
                </div>
            </div>
        `;
    },
    afterRender: () => {
        // Clock functionality
        const updateClock = () => {
            const now = new Date();
            const clockEl = document.getElementById('clock');
            const dateEl = document.getElementById('date');
            if (clockEl) clockEl.textContent = now.toLocaleTimeString('vi-VN');
            if (dateEl) dateEl.textContent = now.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' });
        };
        setInterval(updateClock, 1000);
        updateClock();

        // Checkin Button Logic
        const btn = document.getElementById('btn-checkin-action');
        if (btn) {
            btn.addEventListener('click', () => {
                const now = new Date();
                const time = now.toLocaleTimeString('vi-VN');

                btn.innerHTML = `<i class="fa-solid fa-check" style="font-size: 3rem; display: block; margin-bottom: 10px;"></i> Thành công<br><span style="font-size: 1rem">${time}</span>`;
                btn.style.background = 'var(--success)';
                btn.disabled = true;

                alert(`Check-in thành công lúc ${time}!`);
            });
        }
    }
};
