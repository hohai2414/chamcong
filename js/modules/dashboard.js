export default {
    render: () => {
        return `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value">45</div>
                    <div class="stat-label">Tổng nhân sự</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" style="color: var(--success)">42</div>
                    <div class="stat-label">Đã Check-in</div>
                    <div class="stat-trend">93% có mặt</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" style="color: var(--warning)">3</div>
                    <div class="stat-label">Đi trễ</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" style="color: var(--danger)">0</div>
                    <div class="stat-label">Vắng mặt</div>
                </div>
            </div>

            <div class="grid-layout" style="display: grid; grid-template-columns: 2fr 1fr; gap: 20px;">
                <div class="card">
                    <div class="card-header">
                        <span>Biểu đồ chấm công (Tuần này)</span>
                        <button class="btn-icon"><i class="fa-solid fa-ellipsis"></i></button>
                    </div>
                    <div style="height: 200px; background: #f9fafb; display: flex; align-items: center; justify-content: center; color: #9ca3af;">
                        [Biểu đồ Placeholder: Đi trễ vs Đúng giờ]
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <span>Hoạt động gần đây</span>
                    </div>
                    <ul style="list-style: none;">
                        <li style="padding: 10px 0; border-bottom: 1px solid #eee; display: flex; justify-content: space-between;">
                            <span><i class="fa-solid fa-check" style="color: green; margin-right: 8px;"></i> Nguyễn Văn A</span>
                            <span style="color: gray; font-size: 0.85rem;">08:00</span>
                        </li>
                        <li style="padding: 10px 0; border-bottom: 1px solid #eee; display: flex; justify-content: space-between;">
                            <span><i class="fa-solid fa-check" style="color: green; margin-right: 8px;"></i> Trần Thị B</span>
                            <span style="color: gray; font-size: 0.85rem;">08:02</span>
                        </li>
                        <li style="padding: 10px 0; border-bottom: 1px solid #eee; display: flex; justify-content: space-between;">
                            <span><i class="fa-solid fa-triangle-exclamation" style="color: orange; margin-right: 8px;"></i> Lê Văn C</span>
                            <span style="color: red; font-size: 0.85rem;">08:45 (Trễ)</span>
                        </li>
                    </ul>
                </div>
            </div>
        `;
    },
    afterRender: () => {
        // Init charts or listeners here if needed
        console.log("Dashboard Loaded");
    }
};
