import DashboardView from './modules/dashboard.js';
import CheckinView from './modules/checkin.js';
import EmployeesView from './modules/employees.js';

// Simple Router Configuration
const routes = {
    'dashboard': DashboardView,
    'checkin': CheckinView,
    'employees': EmployeesView,
    'requests': { render: () => `<div class="card"><h3>Chức năng đang phát triển...</h3></div>` },
    'timesheet': { render: () => `<div class="card"><h3>Chức năng đang phát triển...</h3></div>` },
    'settings': { render: () => `<div class="card"><h3>Chức năng đang phát triển...</h3></div>` }
};

class App {
    constructor() {
        this.viewContainer = document.getElementById('view-container');
        this.pageTitle = document.getElementById('page-title');
        this.navItems = document.querySelectorAll('.nav-item');

        this.init();
    }

    init() {
        // Handle hash change
        window.addEventListener('hashchange', () => this.handleRoute());

        // Initial route
        this.handleRoute();
    }

    handleRoute() {
        let hash = window.location.hash.substring(1) || 'dashboard';

        // Update Sidebar
        this.navItems.forEach(item => {
            if (item.dataset.view === hash) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Determine View
        const view = routes[hash];
        if (view) {
            this.pageTitle.textContent = document.querySelector(`.nav-item[data-view="${hash}"]`)?.textContent.trim() || 'HR App';
            this.viewContainer.innerHTML = view.render();
            if (view.afterRender) view.afterRender();
        } else {
            this.viewContainer.innerHTML = '<h1>404 Not Found</h1>';
        }
    }
}

// Start App
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
