export default {
    render: () => {
        return `
            <div class="card">
                <div class="card-header">
                    <span>Danh sách nhân sự (Demo)</span>
                    <button class="btn-primary" style="padding: 5px 15px; font-size: 0.9rem;">+ Thêm mới</button>
                </div>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #f9fafb; text-align: left;">
                            <th style="padding: 12px;">Họ tên</th>
                            <th style="padding: 12px;">Phòng ban</th>
                            <th style="padding: 12px;">Trạng thái</th>
                            <th style="padding: 12px;">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid #eee;">
                            <td style="padding: 12px;">Nguyễn Văn A</td>
                            <td style="padding: 12px;">Kỹ thuật</td>
                            <td style="padding: 12px;"><span class="status-badge status-success">Đang làm việc</span></td>
                            <td style="padding: 12px;"><button class="btn-icon"><i class="fa-solid fa-pen-to-square"></i></button></td>
                        </tr>
                        <tr style="border-bottom: 1px solid #eee;">
                            <td style="padding: 12px;">Trần Thị B</td>
                            <td style="padding: 12px;">Nhân sự</td>
                            <td style="padding: 12px;"><span class="status-badge status-success">Đang làm việc</span></td>
                            <td style="padding: 12px;"><button class="btn-icon"><i class="fa-solid fa-pen-to-square"></i></button></td>
                        </tr>
                        <tr style="border-bottom: 1px solid #eee;">
                            <td style="padding: 12px;">Lê Văn C</td>
                            <td style="padding: 12px;">Sales</td>
                            <td style="padding: 12px;"><span class="status-badge status-warning">Đi trễ</span></td>
                            <td style="padding: 12px;"><button class="btn-icon"><i class="fa-solid fa-pen-to-square"></i></button></td>
                        </tr>
                        <tr style="border-bottom: 1px solid #eee;">
                            <td style="padding: 12px;">Phạm D</td>
                            <td style="padding: 12px;">Marketing</td>
                            <td style="padding: 12px;"><span class="status-badge status-danger">Vắng mặt</span></td>
                            <td style="padding: 12px;"><button class="btn-icon"><i class="fa-solid fa-pen-to-square"></i></button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    },
    afterRender: () => {
        console.log("Employees View Loaded");
    }
};
