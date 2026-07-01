// ============================================
// HOTELPRO RMS - Core Application
// ============================================

const App = {
    currentUser: null,
    currentPage: 'dashboard',
    
    // ============================================
    // INITIALIZATION
    // ============================================
    init() {
        this.setupLogin();
        this.setupNavigation();
        this.setupLogout();
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    },

    setupLogin() {
        const form = document.getElementById('loginForm');
        if (!form) {
            console.error('Login form not found!');
            return;
        }
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const role = document.getElementById('loginRole').value;
            
            console.log('Login attempt:', username, role);
            
            // Find user by username and password
            const user = HotelData.users.find(u => u.username === username && u.password === password);
            
            if (user) {
                console.log('User found:', user.name);
                this.currentUser = { ...user, role: role };
                this.showApp(this.currentUser);
                alert(`Welcome, ${user.name}! You are logged in as ${HotelData.roles[role].label}`);
            } else {
                console.log('Login failed');
                alert('Invalid credentials. Try: admin / password123');
            }
        });
    },

    showApp(user) {
        document.getElementById('loginScreen').classList.add('d-none');
        document.getElementById('appMain').classList.remove('d-none');
        document.getElementById('userDisplay').textContent = user.name;
        document.getElementById('roleDisplay').textContent = HotelData.roles[user.role].label;
        this.restrictSidebar(user.role);
        this.loadPage('dashboard');
    },

    restrictSidebar(role) {
        const links = document.querySelectorAll('#sidebarNav .nav-link[data-page]');
        const perms = HotelData.roles[role].permissions;
        links.forEach(link => {
            const page = link.dataset.page;
            if (page === 'dashboard') return;
            if (perms.includes('all') || perms.includes(page)) {
                link.closest('.nav-item').style.display = '';
            } else {
                link.closest('.nav-item').style.display = 'none';
            }
        });
    },

    // ============================================
    // NAVIGATION
    // ============================================
    setupNavigation() {
        document.querySelectorAll('#sidebarNav .nav-link[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.loadPage(page);
                // Close sidebar on mobile
                document.getElementById('sidebar').classList.remove('show');
            });
        });

        document.getElementById('toggleSidebar').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('show');
        });
    },

    loadPage(page) {
        this.currentPage = page;
        document.querySelectorAll('#sidebarNav .nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`#sidebarNav .nav-link[data-page="${page}"]`)?.classList.add('active');
        document.getElementById('pageTitle').textContent = this.getPageTitle(page);
        
        const content = document.getElementById('pageContent');
        content.classList.remove('fade-in');
        content.innerHTML = this.renderPage(page);
        void content.offsetWidth;
        content.classList.add('fade-in');
    },

    getPageTitle(page) {
        const titles = {
            dashboard: 'Dashboard',
            reservations: 'Reservation Management',
            frontdesk: 'Front Desk Management',
            rooms: 'Room Management',
            guests: 'Guest Management',
            billing: 'Billing & Payments',
            housekeeping: 'Housekeeping',
            restaurant: 'Restaurant & Bar',
            inventory: 'Inventory Management',
            employees: 'Employee Management',
            accounting: 'Accounting & Finance',
            reports: 'Reports',
            settings: 'Settings'
        };
        return titles[page] || 'Dashboard';
    },

    // ============================================
    // PAGE RENDERERS
    // ============================================
    renderPage(page) {
        switch(page) {
            case 'dashboard': return this.renderDashboard();
            case 'reservations': return this.renderReservations();
            case 'frontdesk': return this.renderFrontDesk();
            case 'rooms': return this.renderRooms();
            case 'guests': return this.renderGuests();
            case 'billing': return this.renderBilling();
            case 'housekeeping': return this.renderHousekeeping();
            case 'restaurant': return this.renderRestaurant();
            case 'inventory': return this.renderInventory();
            case 'employees': return this.renderEmployees();
            case 'accounting': return this.renderAccounting();
            case 'reports': return this.renderReports();
            case 'settings': return this.renderSettings();
            default: return this.renderDashboard();
        }
    },

    // ============================================
    // DASHBOARD
    // ============================================
    renderDashboard() {
        const stats = HotelData.getDailyStats();
        const totalRevenue = HotelData.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
        const monthRevenue = HotelData.payments.filter(p => p.status === 'paid' && p.date.startsWith('2026-06')).reduce((s, p) => s + p.amount, 0);
        
        return `
            <div class="row g-3 mb-4">
                <div class="col-lg-3 col-md-6">
                    <div class="card stat-card">
                        <div class="stat-icon primary"><i class="bi bi-building"></i></div>
                        <div class="stat-info">
                            <h3>${stats.occupancyRate}%</h3>
                            <p>Occupancy Rate</p>
                            <small class="text-muted">${stats.occupied} of ${stats.totalRooms} rooms</small>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card stat-card">
                        <div class="stat-icon success"><i class="bi bi-person-plus"></i></div>
                        <div class="stat-info">
                            <h3>${stats.todayCheckins}</h3>
                            <p>Today's Check-ins</p>
                            <small class="text-muted">${stats.todayCheckouts} check-outs</small>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card stat-card">
                        <div class="stat-icon info"><i class="bi bi-door-open"></i></div>
                        <div class="stat-info">
                            <h3>${stats.available}</h3>
                            <p>Available Rooms</p>
                            <small class="text-muted">${stats.reserved} reserved</small>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card stat-card">
                        <div class="stat-icon warning"><i class="bi bi-cash-coin"></i></div>
                        <div class="stat-info">
                            <h3>$${monthRevenue.toLocaleString()}</h3>
                            <p>Revenue (This Month)</p>
                            <small class="text-muted">$${(stats.pendingPayments).toLocaleString()} pending</small>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-3 mb-4">
                <div class="col-lg-8">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <span>Recent Reservations</span>
                            <button class="btn btn-sm btn-primary" onclick="App.loadPage('reservations')">View All</button>
                        </div>
                        <div class="card-body p-0">
                            <table class="table-custom">
                                <thead>
                                    <tr>
                                        <th>Guest</th>
                                        <th>Room</th>
                                        <th>Check-in</th>
                                        <th>Check-out</th>
                                        <th>Status</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${HotelData.reservations.slice(0, 5).map(r => {
                                        const guest = HotelData.getGuestName(r.guestId);
                                        const room = HotelData.getRoomDetails(r.roomId);
                                        return `<tr>
                                            <td><strong>${guest}</strong></td>
                                            <td>${room ? room.number : 'N/A'}</td>
                                            <td>${r.checkIn}</td>
                                            <td>${r.checkOut}</td>
                                            <td><span class="status-badge status-${r.status}">${r.status}</span></td>
                                            <td class="amount">$${r.totalAmount}</td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="card">
                        <div class="card-header">Room Status Overview</div>
                        <div class="card-body">
                            <div class="mb-3">
                                <div class="d-flex justify-content-between mb-1">
                                    <span>Occupied</span>
                                    <span class="fw-bold">${stats.occupied}</span>
                                </div>
                                <div class="progress progress-thin">
                                    <div class="progress-bar bg-primary" style="width: ${(stats.occupied/stats.totalRooms*100).toFixed(0)}%"></div>
                                </div>
                            </div>
                            <div class="mb-3">
                                <div class="d-flex justify-content-between mb-1">
                                    <span>Available</span>
                                    <span class="fw-bold">${stats.available}</span>
                                </div>
                                <div class="progress progress-thin">
                                    <div class="progress-bar bg-success" style="width: ${(stats.available/stats.totalRooms*100).toFixed(0)}%"></div>
                                </div>
                            </div>
                            <div class="mb-3">
                                <div class="d-flex justify-content-between mb-1">
                                    <span>Reserved</span>
                                    <span class="fw-bold">${stats.reserved}</span>
                                </div>
                                <div class="progress progress-thin">
                                    <div class="progress-bar bg-warning" style="width: ${(stats.reserved/stats.totalRooms*100).toFixed(0)}%"></div>
                                </div>
                            </div>
                            <div class="mb-3">
                                <div class="d-flex justify-content-between mb-1">
                                    <span>Maintenance</span>
                                    <span class="fw-bold">${stats.maintenance}</span>
                                </div>
                                <div class="progress progress-thin">
                                    <div class="progress-bar bg-danger" style="width: ${(stats.maintenance/stats.totalRooms*100).toFixed(0)}%"></div>
                                </div>
                            </div>
                            <div>
                                <div class="d-flex justify-content-between mb-1">
                                    <span>Cleaning</span>
                                    <span class="fw-bold">${stats.cleaning}</span>
                                </div>
                                <div class="progress progress-thin">
                                    <div class="progress-bar bg-purple" style="background:#8b5cf6;width: ${(stats.cleaning/stats.totalRooms*100).toFixed(0)}%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card mt-3">
                        <div class="card-header">Recent Activity</div>
                        <div class="card-body">
                            ${HotelData.notifications.slice(0, 4).map(n => `
                                <div class="activity-item">
                                    <div class="activity-dot ${n.priority === 'high' ? 'bg-danger' : n.priority === 'normal' ? 'bg-warning' : 'bg-info'}"></div>
                                    <div>
                                        <p class="mb-0 small">${n.message}</p>
                                        <small class="text-muted">${n.time}</small>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // ============================================
    // RESERVATIONS
    // ============================================
    renderReservations() {
        const statuses = ['confirmed', 'reserved', 'checked-in', 'checked-out', 'cancelled'];
        return `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex gap-2">
                    <div class="search-box">
                        <i class="bi bi-search"></i>
                        <input type="text" class="form-control form-control-sm" placeholder="Search reservations..." id="resSearch" oninput="App.filterReservations()">
                    </div>
                    <select class="form-select form-select-sm" id="resStatusFilter" onchange="App.filterReservations()" style="width:140px">
                        <option value="all">All Status</option>
                        ${statuses.map(s => `<option value="${s}">${s.charAt(0).toUpperCase() + s.slice(1)}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-primary btn-sm" onclick="App.showModal('newReservation')">
                    <i class="bi bi-plus-lg"></i> New Reservation
                </button>
            </div>
            <div class="card">
                <div class="card-body p-0">
                    <table class="table-custom" id="resTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Guest</th>
                                <th>Room</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th>Status</th>
                                <th>Amount</th>
                                <th>Paid</th>
                                <th>Source</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${HotelData.reservations.map(r => {
                                const guest = HotelData.getGuestName(r.guestId);
                                const room = HotelData.getRoomDetails(r.roomId);
                                return `<tr>
                                    <td><strong>#${r.id}</strong></td>
                                    <td>${guest}</td>
                                    <td>${room ? room.number : 'N/A'}</td>
                                    <td>${r.checkIn}</td>
                                    <td>${r.checkOut}</td>
                                    <td><span class="status-badge status-${r.status}">${r.status}</span></td>
                                    <td class="amount">$${r.totalAmount}</td>
                                    <td class="amount">$${r.paidAmount}</td>
                                    <td><span class="badge bg-light text-dark">${r.source}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-primary btn-action" title="View" onclick="App.viewReservation(${r.id})"><i class="bi bi-eye"></i></button>
                                        <button class="btn btn-sm btn-outline-danger btn-action" title="Cancel" onclick="App.cancelReservation(${r.id})"><i class="bi bi-x-lg"></i></button>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    filterReservations() {
        const search = document.getElementById('resSearch').value.toLowerCase();
        const status = document.getElementById('resStatusFilter').value;
        const rows = document.querySelectorAll('#resTable tbody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const match = (!search || text.includes(search)) && (status === 'all' || text.includes(status));
            row.style.display = match ? '' : 'none';
        });
    },

    viewReservation(id) {
        const res = HotelData.getReservationDetails(id);
        if (!res) return;
        this.showModal('viewReservation', res);
    },

    cancelReservation(id) {
        if (confirm('Cancel this reservation?')) {
            const res = HotelData.reservations.find(r => r.id === id);
            if (res) {
                res.status = 'cancelled';
                // Free the room
                const room = HotelData.rooms.find(r => r.id === res.roomId);
                if (room) room.status = 'available';
                this.showToast('success', 'Reservation cancelled');
                this.loadPage('reservations');
            }
        }
    },

    // ============================================
    // FRONT DESK
    // ============================================
    renderFrontDesk() {
        const today = '2026-06-13';
        const dueIn = HotelData.reservations.filter(r => r.checkIn === today && (r.status === 'reserved' || r.status === 'confirmed'));
        const dueOut = HotelData.reservations.filter(r => r.checkOut === today && r.status === 'checked-in');
        const activeGuests = HotelData.reservations.filter(r => r.status === 'checked-in');
        
        return `
            <div class="row g-3 mb-4">
                <div class="col-md-4">
                    <div class="card border-success">
                        <div class="card-body text-center">
                            <h1 class="text-success mb-0">${dueIn.length}</h1>
                            <p class="mb-0">Arrivals Today</p>
                            <small class="text-muted">Expected check-ins</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card border-danger">
                        <div class="card-body text-center">
                            <h1 class="text-danger mb-0">${dueOut.length}</h1>
                            <p class="mb-0">Departures Today</p>
                            <small class="text-muted">Due to check-out</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card border-primary">
                        <div class="card-body text-center">
                            <h1 class="text-primary mb-0">${activeGuests.length}</h1>
                            <p class="mb-0">In-house Guests</p>
                            <small class="text-muted">Currently checked-in</small>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between">
                            <span><i class="bi bi-box-arrow-in-right text-success"></i> Arrivals Today</span>
                            <button class="btn btn-sm btn-success" onclick="App.showModal('quickCheckin')">Quick Check-in</button>
                        </div>
                        <div class="card-body p-0">
                            ${dueIn.length ? `
                            <table class="table-custom">
                                <thead><tr><th>Guest</th><th>Room</th><th>Type</th><th>Action</th></tr></thead>
                                <tbody>
                                    ${dueIn.map(r => {
                                        const guest = HotelData.getGuestName(r.guestId);
                                        const room = HotelData.getRoomDetails(r.roomId);
                                        return `<tr>
                                            <td>${guest}</td>
                                            <td>${room ? room.number : 'N/A'}</td>
                                            <td>${room ? room.typeName : 'N/A'}</td>
                                            <td><button class="btn btn-sm btn-success" onclick="App.checkIn(${r.id})">Check-in</button></td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>` : `<div class="empty-state"><i class="bi bi-check-circle text-success"></i><p>No arrivals today</p></div>`}
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between">
                            <span><i class="bi bi-box-arrow-right text-danger"></i> Departures Today</span>
                            <button class="btn btn-sm btn-primary" onclick="App.showModal('walkin')">Walk-in Guest</button>
                        </div>
                        <div class="card-body p-0">
                            ${dueOut.length ? `
                            <table class="table-custom">
                                <thead><tr><th>Guest</th><th>Room</th><th>Status</th><th>Action</th></tr></thead>
                                <tbody>
                                    ${dueOut.map(r => {
                                        const guest = HotelData.getGuestName(r.guestId);
                                        const room = HotelData.getRoomDetails(r.roomId);
                                        return `<tr>
                                            <td>${guest}</td>
                                            <td>${room ? room.number : 'N/A'}</td>
                                            <td><span class="status-badge status-${r.status}">${r.status}</span></td>
                                            <td><button class="btn btn-sm btn-warning" onclick="App.checkOut(${r.id})">Check-out</button></td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>` : `<div class="empty-state"><i class="bi bi-check-circle text-success"></i><p>No departures today</p></div>`}
                        </div>
                    </div>
                </div>
            </div>

            <div class="card mt-3">
                <div class="card-header">Currently Checked-in Guests</div>
                <div class="card-body p-0">
                    <table class="table-custom">
                        <thead><tr><th>Guest</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Amount</th><th>Actions</th></tr></thead>
                        <tbody>
                            ${activeGuests.map(r => {
                                const guest = HotelData.getGuestName(r.guestId);
                                const room = HotelData.getRoomDetails(r.roomId);
                                return `<tr>
                                    <td><strong>${guest}</strong></td>
                                    <td>${room ? room.number : 'N/A'}</td>
                                    <td>${r.checkIn}</td>
                                    <td>${r.checkOut}</td>
                                    <td class="amount">$${r.totalAmount}</td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-info btn-action" title="View Guest"><i class="bi bi-person"></i></button>
                                        <button class="btn btn-sm btn-outline-warning btn-action" title="Transfer Room" onclick="App.showModal('transferRoom', ${r.id})"><i class="bi bi-arrow-left-right"></i></button>
                                        <button class="btn btn-sm btn-outline-success btn-action" title="Add Service"><i class="bi bi-plus-circle"></i></button>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    checkIn(resId) {
        const res = HotelData.reservations.find(r => r.id === resId);
        if (res) {
            res.status = 'checked-in';
            const room = HotelData.rooms.find(r => r.id === res.roomId);
            if (room) room.status = 'occupied';
            this.showToast('success', 'Guest checked in successfully');
            this.loadPage('frontdesk');
        }
    },

    checkOut(resId) {
        const res = HotelData.reservations.find(r => r.id === resId);
        if (res) {
            if (res.paidAmount < res.totalAmount && !confirm('Guest has outstanding balance. Continue check-out?')) return;
            res.status = 'checked-out';
            const room = HotelData.rooms.find(r => r.id === res.roomId);
            if (room) room.status = 'cleaning';
            this.showToast('success', 'Guest checked out successfully');
            this.loadPage('frontdesk');
        }
    },

    // ============================================
    // ROOMS
    // ============================================
    renderRooms() {
        const counts = HotelData.getStatusCounts();
        return `
            <div class="row g-2 mb-3">
                <div class="col-auto"><span class="badge bg-success p-2">Available: ${counts.available}</span></div>
                <div class="col-auto"><span class="badge bg-primary p-2">Occupied: ${counts.occupied}</span></div>
                <div class="col-auto"><span class="badge bg-warning p-2">Reserved: ${counts.reserved}</span></div>
                <div class="col-auto"><span class="badge bg-danger p-2">Maintenance: ${counts.maintenance}</span></div>
                <div class="col-auto"><span class="badge bg-info p-2">Cleaning: ${counts.cleaning}</span></div>
            </div>

            <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex gap-2">
                    <select class="form-select form-select-sm" id="floorFilter" onchange="App.filterRooms()" style="width:120px">
                        <option value="all">All Floors</option>
                        <option value="1">Floor 1</option>
                        <option value="2">Floor 2</option>
                        <option value="3">Floor 3</option>
                        <option value="4">Floor 4</option>
                    </select>
                    <select class="form-select form-select-sm" id="statusFilter" onchange="App.filterRooms()" style="width:140px">
                        <option value="all">All Status</option>
                        <option value="available">Available</option>
                        <option value="occupied">Occupied</option>
                        <option value="reserved">Reserved</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="cleaning">Cleaning</option>
                    </select>
                </div>
                <button class="btn btn-sm btn-primary" onclick="App.showModal('addRoom')"><i class="bi bi-plus-lg"></i> Add Room</button>
            </div>

            <div class="row">
                ${[1, 2, 3, 4].map(floor => {
                    const floorRooms = HotelData.rooms.filter(r => r.floor === floor);
                    return `
                        <div class="col-md-6 col-lg-3 mb-3">
                            <div class="card">
                                <div class="card-header py-2">Floor ${floor} <small class="text-muted">(${floorRooms.length} rooms)</small></div>
                                <div class="card-body">
                                    <div class="room-grid">
                                        ${floorRooms.map(room => {
                                            const type = HotelData.getRoomType(room.typeId);
                                            return `<div class="room-item ${room.status}" onclick="App.showRoomDetail(${room.id})">
                                                <div class="room-number">${room.number}</div>
                                                <div class="room-type">${type ? type.name.split(' ')[0] : ''}</div>
                                                <div><span class="status-badge status-${room.status}">${room.status}</span></div>
                                            </div>`;
                                        }).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>`;
                }).join('')}
            </div>
        `;
    },

    filterRooms() {
        const floor = document.getElementById('floorFilter').value;
        const status = document.getElementById('statusFilter').value;
        document.querySelectorAll('.room-item').forEach(el => {
            const roomNum = el.querySelector('.room-number').textContent;
            const room = HotelData.rooms.find(r => r.number === roomNum);
            if (!room) return;
            const matchFloor = floor === 'all' || room.floor === parseInt(floor);
            const matchStatus = status === 'all' || room.status === status;
            el.closest('.col-md-6').style.display = matchFloor && matchStatus ? '' : 'none';
        });
    },

    showRoomDetail(roomId) {
        const room = HotelData.getRoomDetails(roomId);
        if (!room) return;
        const type = HotelData.getRoomType(room.typeId);
        this.showModal('roomDetail', { room, type });
    },

    // ============================================
    // GUESTS
    // ============================================
    renderGuests() {
        return `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="search-box">
                    <i class="bi bi-search"></i>
                    <input type="text" class="form-control form-control-sm" placeholder="Search guests by name, email, phone..." id="guestSearch" oninput="App.filterGuests()">
                </div>
                <button class="btn btn-primary btn-sm" onclick="App.showModal('addGuest')"><i class="bi bi-plus-lg"></i> Add Guest</button>
            </div>
            <div class="card">
                <div class="card-body p-0">
                    <table class="table-custom" id="guestTable">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>ID Type</th>
                                <th>ID Number</th>
                                <th>Nationality</th>
                                <th>VIP</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${HotelData.guests.map(g => `
                                <tr>
                                    <td><strong>${g.firstName} ${g.lastName}</strong></td>
                                    <td>${g.email}</td>
                                    <td>${g.phone}</td>
                                    <td>${g.idType}</td>
                                    <td>${g.idNumber}</td>
                                    <td>${g.nationality}</td>
                                    <td>${g.vip ? '<span class="badge bg-warning">VIP</span>' : '-'}</td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-primary btn-action" onclick="App.showModal('viewGuest', ${g.id})"><i class="bi bi-eye"></i></button>
                                        <button class="btn btn-sm btn-outline-info btn-action"><i class="bi bi-pencil"></i></button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    filterGuests() {
        const q = document.getElementById('guestSearch').value.toLowerCase();
        const rows = document.querySelectorAll('#guestTable tbody tr');
        rows.forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
    },

    // ============================================
    // BILLING
    // ============================================
    renderBilling() {
        return `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex gap-2">
                    <select class="form-select form-select-sm" style="width:140px">
                        <option>All Reservations</option>
                        <option>Checked-in</option>
                        <option>Checked-out</option>
                    </select>
                </div>
                <div>
                    <button class="btn btn-sm btn-success" onclick="App.showModal('addPayment')"><i class="bi bi-cash"></i> Record Payment</button>
                    <button class="btn btn-sm btn-primary" onclick="App.showModal('generateInvoice')"><i class="bi bi-file-text"></i> Generate Invoice</button>
                </div>
            </div>
            <div class="row g-3">
                <div class="col-md-8">
                    <div class="card">
                        <div class="card-header">Pending Payments</div>
                        <div class="card-body p-0">
                            <table class="table-custom">
                                <thead><tr><th>Guest</th><th>Room</th><th>Total</th><th>Paid</th><th>Balance</th><th>Action</th></tr></thead>
                                <tbody>
                                    ${HotelData.reservations.filter(r => r.paidAmount < r.totalAmount && r.status !== 'cancelled').map(r => {
                                        const guest = HotelData.getGuestName(r.guestId);
                                        const room = HotelData.getRoomDetails(r.roomId);
                                        return `<tr>
                                            <td>${guest}</td>
                                            <td>${room ? room.number : 'N/A'}</td>
                                            <td class="amount">$${r.totalAmount}</td>
                                            <td class="amount">$${r.paidAmount}</td>
                                            <td class="amount text-danger">$${r.totalAmount - r.paidAmount}</td>
                                            <td><button class="btn btn-sm btn-success" onclick="App.collectPayment(${r.id})">Collect</button></td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card">
                        <div class="card-header">Payment Methods</div>
                        <div class="card-body">
                            <div class="d-flex flex-wrap gap-2">
                                <span class="badge bg-success p-2"><i class="bi bi-cash"></i> Cash</span>
                                <span class="badge bg-primary p-2"><i class="bi bi-phone"></i> Mobile Money</span>
                                <span class="badge bg-info p-2"><i class="bi bi-credit-card"></i> Credit Card</span>
                                <span class="badge bg-secondary p-2"><i class="bi bi-bank"></i> Bank Transfer</span>
                            </div>
                            <hr>
                            <h6>Today's Collection</h6>
                            <h3 class="text-success">$${HotelData.payments.filter(p => p.date === '2026-06-13').reduce((s, p) => s + p.amount, 0).toFixed(2)}</h3>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    collectPayment(resId) {
        const res = HotelData.reservations.find(r => r.id === resId);
        if (!res) return;
        const balance = res.totalAmount - res.paidAmount;
        const amount = prompt(`Enter payment amount for ${HotelData.getGuestName(res.guestId)} (Balance: $${balance}):`, balance);
        if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
            const payAmount = parseFloat(amount);
            res.paidAmount += payAmount;
            HotelData.payments.push({
                id: HotelData.generateId(HotelData.payments),
                reservationId: res.id,
                amount: payAmount,
                method: 'cash',
                status: 'paid',
                date: '2026-06-13',
                reference: 'CS-' + String(1000 + HotelData.payments.length),
                notes: ''
            });
            if (res.paidAmount >= res.totalAmount) {
                res.status = 'checked-out';
            }
            this.showToast('success', `Payment of $${payAmount} collected`);
            this.loadPage('billing');
        }
    },

    // ============================================
    // HOUSEKEEPING
    // ============================================
    renderHousekeeping() {
        return `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <select class="form-select form-select-sm" style="width:150px" onchange="App.filterHousekeeping()" id="hkFilter">
                        <option value="all">All Tasks</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <button class="btn btn-sm btn-primary" onclick="App.showModal('addTask')"><i class="bi bi-plus-lg"></i> New Task</button>
            </div>
            <div class="row g-3" id="hkTasks">
                ${['pending', 'in-progress', 'completed'].map(status => `
                    <div class="col-md-4">
                        <div class="card">
                            <div class="card-header py-2 ${
                                status === 'pending' ? 'bg-warning text-dark' : 
                                status === 'in-progress' ? 'bg-primary text-white' : 'bg-success text-white'
                            }">
                                ${status === 'pending' ? 'Pending' : status === 'in-progress' ? 'In Progress' : 'Completed'}
                                <span class="badge bg-light text-dark float-end">${HotelData.housekeeping.filter(h => h.status === status).length}</span>
                            </div>
                            <div class="card-body p-2" style="max-height:400px;overflow-y:auto">
                                ${HotelData.housekeeping.filter(h => h.status === status).map(hk => {
                                    const room = HotelData.getRoomDetails(hk.roomId);
                                    return `<div class="card mb-2 border">
                                        <div class="card-body p-2">
                                            <div class="d-flex justify-content-between">
                                                <strong>Room ${room ? room.number : 'N/A'}</strong>
                                                <span class="badge bg-light text-dark">${hk.taskType}</span>
                                            </div>
                                            <small class="text-muted d-block">Assigned: ${hk.assignedTo}</small>
                                            ${hk.notes ? `<small class="text-info">${hk.notes}</small>` : ''}
                                            <div class="mt-2">
                                                ${status === 'pending' ? `<button class="btn btn-sm btn-primary" onclick="App.updateTask(${hk.id}, 'in-progress')">Start</button>` : ''}
                                                ${status === 'in-progress' ? `<button class="btn btn-sm btn-success" onclick="App.updateTask(${hk.id}, 'completed')">Complete</button>` : ''}
                                                ${status === 'completed' ? `<span class="text-success"><i class="bi bi-check-circle"></i> Done</span>` : ''}
                                            </div>
                                        </div>
                                    </div>`;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    updateTask(id, status) {
        const hk = HotelData.housekeeping.find(h => h.id === id);
        if (hk) {
            hk.status = status;
            const room = HotelData.rooms.find(r => r.id === hk.roomId);
            if (status === 'completed' && room) {
                room.status = 'available';
            }
            if (status === 'in-progress' && room) {
                room.status = 'cleaning';
            }
            this.showToast('success', `Task updated to ${status}`);
            this.renderHousekeeping();
            document.getElementById('pageContent').innerHTML = this.renderHousekeeping();
        }
    },

    filterHousekeeping() {
        const filter = document.getElementById('hkFilter').value;
        document.querySelectorAll('#hkTasks .col-md-4').forEach((col, i) => {
            if (filter === 'all') {
                col.style.display = '';
            } else {
                col.style.display = i === (filter === 'pending' ? 0 : filter === 'in-progress' ? 1 : 2) ? '' : 'none';
            }
        });
    },

    // ============================================
    // RESTAURANT
    // ============================================
    renderRestaurant() {
        return `
            <div class="row g-3">
                <div class="col-md-8">
                    <div class="card">
                        <div class="card-header">Menu & Order</div>
                        <div class="card-body">
                            <div class="mb-3">
                                <ul class="nav nav-pills nav-fill" id="menuTabs">
                                    ${HotelData.menuCategories.map(cat => `
                                        <li class="nav-item">
                                            <a class="nav-link ${cat.id === 1 ? 'active' : ''}" href="#" data-cat="${cat.id}" onclick="App.filterMenu(${cat.id})">${cat.name}</a>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                            <div class="row g-2" id="menuItems">
                                ${HotelData.menuItems.filter(m => m.categoryId === 1).map(item => `
                                    <div class="col-md-4 col-6">
                                        <div class="card border cursor-pointer" onclick="App.addToOrder(${item.id})">
                                            <div class="card-body p-2 text-center">
                                                <h6 class="mb-1">${item.name}</h6>
                                                <span class="amount text-primary">$${item.price.toFixed(2)}</span>
                                                <small class="d-block text-muted">${item.description}</small>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card">
                        <div class="card-header">Current Order</div>
                        <div class="card-body">
                            <div id="orderItems" class="mb-3">
                                <p class="text-muted text-center">Click on menu items to add</p>
                            </div>
                            <hr>
                            <div class="d-flex justify-content-between">
                                <strong>Total:</strong>
                                <strong id="orderTotal" class="amount">$0.00</strong>
                            </div>
                            <div class="mt-3">
                                <label class="form-label">Order Type</label>
                                <select class="form-select form-select-sm" id="orderType">
                                    <option value="room_service">Room Service</option>
                                    <option value="dine_in">Dine In</option>
                                    <option value="takeaway">Takeaway</option>
                                </select>
                            </div>
                            <div class="mt-3">
                                <label class="form-label">Room / Table</label>
                                <input type="text" class="form-control form-control-sm" id="orderRoom" placeholder="Room number or table">
                            </div>
                            <button class="btn btn-success w-100 mt-3" onclick="App.placeOrder()">Place Order</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card mt-3">
                <div class="card-header">Recent Orders</div>
                <div class="card-body p-0">
                    <table class="table-custom">
                        <thead><tr><th>Order #</th><th>Guest</th><th>Room</th><th>Items</th><th>Total</th><th>Status</th><th>Time</th></tr></thead>
                        <tbody>
                            ${HotelData.restaurantOrders.map(o => `
                                <tr>
                                    <td><strong>#${o.id}</strong></td>
                                    <td>${o.guestName}</td>
                                    <td>${o.roomId}</td>
                                    <td>${o.items.length} items</td>
                                    <td class="amount">$${o.total.toFixed(2)}</td>
                                    <td><span class="status-badge ${o.status === 'delivered' ? 'status-paid' : o.status === 'preparing' ? 'status-pending' : 'status-reserved'}">${o.status}</span></td>
                                    <td>${o.time}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    filterMenu(catId) {
        document.querySelectorAll('#menuTabs .nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`#menuTabs .nav-link[data-cat="${catId}"]`).classList.add('active');
        const items = HotelData.menuItems.filter(m => m.categoryId === catId);
        document.getElementById('menuItems').innerHTML = items.map(item => `
            <div class="col-md-4 col-6">
                <div class="card border cursor-pointer" onclick="App.addToOrder(${item.id})">
                    <div class="card-body p-2 text-center">
                        <h6 class="mb-1">${item.name}</h6>
                        <span class="amount text-primary">$${item.price.toFixed(2)}</span>
                        <small class="d-block text-muted">${item.description}</small>
                    </div>
                </div>
            </div>
        `).join('');
    },

    currentOrder: [],

    addToOrder(itemId) {
        const item = HotelData.menuItems.find(m => m.id === itemId);
        if (!item) return;
        const existing = this.currentOrder.find(o => o.id === itemId);
        if (existing) {
            existing.qty++;
        } else {
            this.currentOrder.push({ ...item, qty: 1 });
        }
        this.updateOrderDisplay();
    },

    updateOrderDisplay() {
        const container = document.getElementById('orderItems');
        const total = this.currentOrder.reduce((s, i) => s + (i.price * i.qty), 0);
        if (this.currentOrder.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">Click on menu items to add</p>';
        } else {
            container.innerHTML = this.currentOrder.map(item => `
                <div class="d-flex justify-content-between align-items-center mb-2 border-bottom pb-2">
                    <div>
                        <strong>${item.name}</strong>
                        <div class="d-flex align-items-center gap-2 mt-1">
                            <button class="btn btn-sm btn-outline-secondary btn-action" onclick="App.updateOrderQty(${item.id}, -1)">-</button>
                            <span>${item.qty}</span>
                            <button class="btn btn-sm btn-outline-secondary btn-action" onclick="App.updateOrderQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <span class="amount">$${(item.price * item.qty).toFixed(2)}</span>
                </div>
            `).join('');
        }
        document.getElementById('orderTotal').textContent = `$${total.toFixed(2)}`;
    },

    updateOrderQty(id, delta) {
        const item = this.currentOrder.find(o => o.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            this.currentOrder = this.currentOrder.filter(o => o.id !== id);
        }
        this.updateOrderDisplay();
    },

    placeOrder() {
        if (this.currentOrder.length === 0) {
            this.showToast('error', 'No items in order');
            return;
        }
        const orderType = document.getElementById('orderType').value;
        const room = document.getElementById('orderRoom').value;
        const total = this.currentOrder.reduce((s, i) => s + (i.price * i.qty), 0);
        HotelData.restaurantOrders.push({
            id: HotelData.generateId(HotelData.restaurantOrders),
            guestName: room || 'Walk-in',
            roomId: room || 'N/A',
            items: this.currentOrder.map(i => ({ menuItemId: i.id, qty: i.qty, price: i.price })),
            total: total,
            status: 'pending',
            type: orderType,
            date: HotelData.getToday(),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });
        // Deduct from inventory
        this.currentOrder.forEach(i => {
            const inv = HotelData.inventory.find(inv => inv.name.toLowerCase().includes(i.name.toLowerCase()));
            if (inv) inv.quantity = Math.max(0, inv.quantity - i.qty);
        });
        this.currentOrder = [];
        this.showToast('success', 'Order placed successfully!');
        this.loadPage('restaurant');
    },

    // ============================================
    // HELPERS: MODAL, TOAST, CLOCK
    // ============================================
    showModal(type, data) {
        const modalContainer = document.getElementById('modalContainer');
        let title = '', body = '';

        switch(type) {
            case 'newReservation':
                title = 'New Reservation';
                body = `
                    <form id="newResForm">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label">Guest</label>
                                <select class="form-select" required>
                                    <option value="">Select Guest</option>
                                    ${HotelData.guests.map(g => `<option value="${g.id}">${g.firstName} ${g.lastName}</option>`).join('')}
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Guest Name (New)</label>
                                <input type="text" class="form-control" placeholder="Full name for new guest">
                            </div>
                            <div class="col-md-4">
                                <label class="form-label">Room Type</label>
                                <select class="form-select" id="newResType">
                                    ${HotelData.roomTypes.map(rt => `<option value="${rt.id}">${rt.name} - $${rt.basePrice}/night</option>`).join('')}
                                </select>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label">Check-in</label>
                                <input type="date" class="form-control" value="${HotelData.getToday()}">
                            </div>
                            <div class="col-md-4">
                                <label class="form-label">Check-out</label>
                                <input type="date" class="form-control" value="${HotelData.getToday()}">
                            </div>
                            <div class="col-md-3">
                                <label class="form-label">Adults</label>
                                <input type="number" class="form-control" value="1" min="1">
                            </div>
                            <div class="col-md-3">
                                <label class="form-label">Children</label>
                                <input type="number" class="form-control" value="0" min="0">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Source</label>
                                <select class="form-select">
                                    <option value="direct">Direct</option>
                                    <option value="phone">Phone</option>
                                    <option value="online">Online</option>
                                    <option value="email">Email</option>
                                </select>
                            </div>
                            <div class="col-12">
                                <label class="form-label">Special Requests</label>
                                <textarea class="form-control" rows="2"></textarea>
                            </div>
                        </div>
                    </form>
                    <div class="mt-3 d-flex gap-2">
                        <button class="btn btn-primary flex-fill" onclick="App.confirmNewReservation()">Create Reservation</button>
                    </div>`;
                break;
            case 'viewReservation':
                if (data) {
                    title = `Reservation #${data.id} Details`;
                    body = `
                        <div class="row">
                            <div class="col-md-6">
                                <h6 class="fw-bold">Guest Info</h6>
                                <p><strong>Name:</strong> ${data.guestName}</p>
                                <p><strong>Room:</strong> ${data.room ? data.room.number : 'N/A'} (${data.room ? data.room.typeName : 'N/A'})</p>
                                <p><strong>Check-in:</strong> ${data.checkIn}</p>
                                <p><strong>Check-out:</strong> ${data.checkOut}</p>
                            </div>
                            <div class="col-md-6">
                                <h6 class="fw-bold">Payment</h6>
                                <p><strong>Total:</strong> $${data.totalAmount}</p>
                                <p><strong>Paid:</strong> $${data.paidAmount}</p>
                                <p><strong>Balance:</strong> <span class="text-${data.totalAmount - data.paidAmount > 0 ? 'danger' : 'success'}">$${data.totalAmount - data.paidAmount}</span></p>
                                <p><strong>Source:</strong> ${data.source}</p>
                                ${data.specialRequests ? `<p><strong>Requests:</strong> ${data.specialRequests}</p>` : ''}
                            </div>
                        </div>`;
                }
                break;
            case 'addGuest':
                title = 'Add New Guest';
                body = `
                    <form id="addGuestForm">
                        <div class="row g-3">
                            <div class="col-md-6"><label class="form-label">First Name</label><input type="text" class="form-control" id="gFirstName"></div>
                            <div class="col-md-6"><label class="form-label">Last Name</label><input type="text" class="form-control" id="gLastName"></div>
                            <div class="col-md-6"><label class="form-label">Email</label><input type="email" class="form-control" id="gEmail"></div>
                            <div class="col-md-6"><label class="form-label">Phone</label><input type="text" class="form-control" id="gPhone"></div>
                            <div class="col-md-4"><label class="form-label">ID Type</label>
                                <select class="form-select" id="gIdType"><option>Passport</option><option>National ID</option><option>Drivers License</option></select>
                            </div>
                            <div class="col-md-4"><label class="form-label">ID Number</label><input type="text" class="form-control" id="gIdNumber"></div>
                            <div class="col-md-4"><label class="form-label">Nationality</label><input type="text" class="form-control" id="gNationality"></div>
                            <div class="col-12"><label class="form-label">Address</label><textarea class="form-control" id="gAddress" rows="2"></textarea></div>
                        </div>
                    </form>
                    <div class="mt-3"><button class="btn btn-primary w-100" onclick="App.confirmAddGuest()">Save Guest</button></div>`;
                break;
            case 'viewGuest':
                const guest = HotelData.guests.find(g => g.id === data);
                if (guest) {
                    title = `${guest.firstName} ${guest.lastName}`;
                    body = `
                        <div class="row">
                            <div class="col-md-6">
                                <p><strong>Email:</strong> ${guest.email}</p>
                                <p><strong>Phone:</strong> ${guest.phone}</p>
                                <p><strong>ID:</strong> ${guest.idType} - ${guest.idNumber}</p>
                            </div>
                            <div class="col-md-6">
                                <p><strong>Nationality:</strong> ${guest.nationality}</p>
                                <p><strong>DOB:</strong> ${guest.dob || 'N/A'}</p>
                                <p><strong>Preferences:</strong> ${guest.preferences}</p>
                                ${guest.vip ? '<span class="badge bg-warning">VIP Guest</span>' : ''}
                            </div>
                        </div>
                        <div class="mt-2"><p><strong>Address:</strong> ${guest.address}</p></div>
                        <div class="mt-3"><h6>Reservation History</h6>
                            <table class="table table-sm">
                                <thead><tr><th>Room</th><th>Check-in</th><th>Check-out</th><th>Status</th></tr></thead>
                                <tbody>
                                    ${HotelData.reservations.filter(r => r.guestId === guest.id).map(r => {
                                        const rm = HotelData.getRoomDetails(r.roomId);
                                        return `<tr><td>${rm ? rm.number : 'N/A'}</td><td>${r.checkIn}</td><td>${r.checkOut}</td><td><span class="status-badge status-${r.status}">${r.status}</span></td></tr>`;
                                    }).join('') || '<tr><td colspan="4" class="text-muted text-center">No history</td></tr>'}
                                </tbody>
                            </table>
                        </div>`;
                }
                break;
            case 'addRoom':
                title = 'Add New Room';
                body = `
                    <form><div class="row g-3">
                        <div class="col-md-6"><label class="form-label">Room Number</label><input type="text" class="form-control" placeholder="e.g. 121"></div>
                        <div class="col-md-6"><label class="form-label">Floor</label><input type="number" class="form-control" value="1" min="1"></div>
                        <div class="col-md-6"><label class="form-label">Room Type</label>
                            <select class="form-select">${HotelData.roomTypes.map(rt => `<option value="${rt.id}">${rt.name}</option>`).join('')}</select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Status</label>
                            <select class="form-select"><option>available</option><option>maintenance</option><option>cleaning</option></select>
                        </div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100">Save Room</button></div>`;
                break;
            case 'roomDetail':
                title = `Room ${data.room.number} Details`;
                body = `
                    <p><strong>Type:</strong> ${data.type.name}</p>
                    <p><strong>Floor:</strong> ${data.room.floor}</p>
                    <p><strong>Status:</strong> <span class="status-badge status-${data.room.status}">${data.room.status}</span></p>
                    <p><strong>Price:</strong> $${data.type.basePrice}/night</p>
                    <p><strong>Capacity:</strong> ${data.type.capacity} guests</p>
                    <p><strong>Amenities:</strong> ${data.type.amenities.join(', ')}</p>
                    <div class="mt-3"><label class="form-label">Change Status</label>
                        <select class="form-select" onchange="App.changeRoomStatus(${data.room.id}, this.value)">
                            <option value="">-- Select --</option>
                            <option value="available">Available</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="cleaning">Cleaning</option>
                        </select>
                    </div>`;
                break;
            case 'quickCheckin':
                title = 'Quick Check-in';
                body = `<p>Select a confirmed reservation to check in:</p>
                    <select class="form-select mb-3" id="quickCheckinSelect">
                        <option value="">-- Select --</option>
                        ${HotelData.reservations.filter(r => r.status === 'confirmed' || r.status === 'reserved').map(r => 
                            `<option value="${r.id}">#${r.id} - ${HotelData.getGuestName(r.guestId)}</option>`
                        ).join('')}
                    </select>
                    <button class="btn btn-success w-100" onclick="App.quickCheckinAction()">Process Check-in</button>`;
                break;
            case 'walkin':
                title = 'Walk-in Registration';
                body = `
                    <form><div class="row g-3">
                        <div class="col-md-6"><label class="form-label">Guest Name</label><input type="text" class="form-control" placeholder="Full name"></div>
                        <div class="col-md-6"><label class="form-label">Phone</label><input type="text" class="form-control" placeholder="Phone"></div>
                        <div class="col-md-4"><label class="form-label">Room</label>
                            <select class="form-select">${HotelData.rooms.filter(r => r.status === 'available').map(r => `<option value="${r.id}">${r.number}</option>`).join('')}</select>
                        </div>
                        <div class="col-md-4"><label class="form-label">Check-in</label><input type="date" class="form-control" value="${HotelData.getToday()}"></div>
                        <div class="col-md-4"><label class="form-label">Check-out</label><input type="date" class="form-control" value="${HotelData.getToday()}"></div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100">Register & Check-in</button></div>`;
                break;
            case 'transferRoom':
                title = 'Transfer Room';
                body = `
                    <p>Select new room for reservation #${data}:</p>
                    <select class="form-select mb-3">
                        ${HotelData.rooms.filter(r => r.status === 'available').map(r => `<option value="${r.id}">${r.number} - ${HotelData.getRoomType(r.typeId)?.name || ''}</option>`).join('')}
                    </select>
                    <button class="btn btn-warning w-100">Transfer Room</button>`;
                break;
            case 'addPayment':
                title = 'Record Payment';
                body = `
                    <form><div class="row g-3">
                        <div class="col-12"><label class="form-label">Reservation</label>
                            <select class="form-select">${HotelData.reservations.filter(r => r.paidAmount < r.totalAmount).map(r => 
                                `<option value="${r.id}">#${r.id} - ${HotelData.getGuestName(r.guestId)} (Balance: $${r.totalAmount - r.paidAmount})</option>`
                            ).join('')}</select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Amount</label><input type="number" class="form-control" value="0" step="0.01"></div>
                        <div class="col-md-6"><label class="form-label">Method</label>
                            <select class="form-select"><option>Cash</option><option>Mobile Money</option><option>Credit Card</option><option>Bank Transfer</option></select>
                        </div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-success w-100">Record Payment</button></div>`;
                break;
            case 'generateInvoice':
                title = 'Generate Invoice';
                body = `
                    <form><div class="row g-3">
                        <div class="col-12"><label class="form-label">Reservation</label>
                            <select class="form-select">${HotelData.reservations.filter(r => r.status !== 'cancelled').map(r => 
                                `<option value="${r.id}">#${r.id} - ${HotelData.getGuestName(r.guestId)}</option>`
                            ).join('')}</select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Discount (%)</label><input type="number" class="form-control" value="0"></div>
                        <div class="col-md-6"><label class="form-label">Tax Rate (%)</label><input type="number" class="form-control" value="${HotelData.hotelSettings.taxRate}"></div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100">Generate Invoice</button></div>`;
                break;
            case 'addTask':
                title = 'New Housekeeping Task';
                body = `
                    <form><div class="row g-3">
                        <div class="col-md-6"><label class="form-label">Room</label>
                            <select class="form-select">${HotelData.rooms.map(r => `<option value="${r.id}">${r.number}</option>`).join('')}</select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Task Type</label>
                            <select class="form-select"><option>Daily Cleaning</option><option>Deep Cleaning</option><option>Evening Turn-down</option><option>Maintenance Check</option><option>Inspection</option></select>
                        </div>
                        <div class="col-12"><label class="form-label">Notes</label><textarea class="form-control" rows="2"></textarea></div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100">Create Task</button></div>`;
                break;
            case 'empDetail':
                if (data) {
                    title = data.name;
                    body = `
                        <p><strong>Department:</strong> ${data.department}</p>
                        <p><strong>Position:</strong> ${data.position}</p>
                        <p><strong>Email:</strong> ${data.email}</p>
                        <p><strong>Phone:</strong> ${data.phone}</p>
                        <p><strong>Salary:</strong> $${data.salary?.toLocaleString()}/yr</p>
                        <p><strong>Hire Date:</strong> ${data.hireDate}</p>
                        <p><strong>Shift:</strong> ${data.shift || 'N/A'}</p>
                        <p><strong>Status:</strong> <span class="badge bg-${data.status === 'active' ? 'success' : 'secondary'}">${data.status}</span></p>`;
                }
                break;
            case 'addEmployee':
                title = 'Add New Employee';
                body = `
                    <form><div class="row g-3">
                        <div class="col-md-6"><label class="form-label">Full Name</label><input type="text" class="form-control"></div>
                        <div class="col-md-6"><label class="form-label">Email</label><input type="email" class="form-control"></div>
                        <div class="col-md-4"><label class="form-label">Department</label>
                            <select class="form-select"><option>Front Office</option><option>Housekeeping</option><option>Restaurant</option><option>Maintenance</option><option>Management</option><option>Security</option></select>
                        </div>
                        <div class="col-md-4"><label class="form-label">Position</label><input type="text" class="form-control"></div>
                        <div class="col-md-4"><label class="form-label">Salary</label><input type="number" class="form-control"></div>
                        <div class="col-md-6"><label class="form-label">Phone</label><input type="text" class="form-control"></div>
                        <div class="col-md-6"><label class="form-label">Shift</label>
                            <select class="form-select"><option>Morning</option><option>Evening</option><option>Night</option><option>Rotating</option></select>
                        </div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100" onclick="App.closeModal();App.showToast('success','Employee added successfully')">Save Employee</button></div>`;
                break;
            case 'addInventory':
                title = 'Add Inventory Item';
                body = `
                    <form><div class="row g-3">
                        <div class="col-12"><label class="form-label">Item Name</label><input type="text" class="form-control"></div>
                        <div class="col-md-6"><label class="form-label">Category</label>
                            <select class="form-select"><option>Bathroom Supplies</option><option>Linen</option><option>Mini Bar</option><option>Cleaning Supplies</option></select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Quantity</label><input type="number" class="form-control" value="0"></div>
                        <div class="col-md-6"><label class="form-label">Min Stock</label><input type="number" class="form-control" value="10"></div>
                        <div class="col-md-6"><label class="form-label">Unit Price</label><input type="number" class="form-control" step="0.01"></div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100" onclick="App.closeModal();App.showToast('success','Item added successfully')">Save Item</button></div>`;
                break;
            case 'empAttendance':
                if (data) {
                    const emp = HotelData.employees.find(e => e.id === data);
                    title = `Attendance - ${emp?.name || ''}`;
                    body = `
                        <table class="table table-sm">
                            <thead><tr><th>Date</th><th>Check-in</th><th>Check-out</th><th>Status</th></tr></thead>
                            <tbody>
                                ${(HotelData.attendance || []).filter(a => a.employeeId === data).map(a => `
                                    <tr>
                                        <td>${a.date}</td>
                                        <td>${a.checkIn || '--'}</td>
                                        <td>${a.checkOut || '--'}</td>
                                        <td><span class="badge bg-${a.status === 'present' ? 'success' : 'danger'}">${a.status}</span></td>
                                    </tr>
                                `).join('') || '<tr><td colspan="4" class="text-center text-muted">No records</td></tr>'}
                            </tbody>
                        </table>`;
                }
                break;
            case 'addExpense':
                title = 'Add New Expense';
                body = `
                    <form><div class="row g-3">
                        <div class="col-md-6"><label class="form-label">Category</label>
                            <select class="form-select"><option>Utilities</option><option>Supplies</option><option>Salaries</option><option>Maintenance</option><option>Marketing</option><option>Food & Beverage</option><option>Other</option></select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Amount</label><input type="number" class="form-control" step="0.01"></div>
                        <div class="col-12"><label class="form-label">Description</label><textarea class="form-control" rows="2"></textarea></div>
                        <div class="col-md-6"><label class="form-label">Payment Method</label>
                            <select class="form-select"><option>Cash</option><option>Bank Transfer</option><option>Credit Card</option></select>
                        </div>
                        <div class="col-md-6"><label class="form-label">Date</label><input type="date" class="form-control" value="${HotelData.getToday()}"></div>
                    </div></form>
                    <div class="mt-3"><button class="btn btn-primary w-100" onclick="App.closeModal();App.showToast('success','Expense added successfully')">Save Expense</button></div>`;
                break;
            default:
                title = 'Details';
                body = '<p>No additional information available.</p>';
        }

        modalContainer.innerHTML = `
            <div class="modal fade" tabindex="-1" style="display:block;background:rgba(0,0,0,0.5);position:fixed;top:0;left:0;width:100%;height:100%;z-index:1055">
                <div class="modal-dialog modal-lg modal-dialog-scrollable">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">${title}</h5>
                            <button type="button" class="btn-close" onclick="App.closeModal()"></button>
                        </div>
                        <div class="modal-body">${body}</div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="App.closeModal()">Close</button>
                        </div>
                    </div>
                </div>
            </div>`;
    },

    closeModal() {
        document.getElementById('modalContainer').innerHTML = '';
    },

    showToast(type, message) {
        const container = document.getElementById('toastContainer');
        const bgColor = type === 'success' ? 'bg-success' : type === 'error' ? 'bg-danger' : 'bg-info';
        const icon = type === 'success' ? 'bi-check-circle' : type === 'error' ? 'bi-exclamation-circle' : 'bi-info-circle';
        const id = 'toast-' + Date.now();
        container.innerHTML = `
            <div id="${id}" class="toast align-items-center text-white ${bgColor} border-0 show" role="alert">
                <div class="d-flex">
                    <div class="toast-body"><i class="bi ${icon} me-2"></i> ${message}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>`;
        setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.remove();
        }, 4000);
    },

    updateClock() {
        const now = new Date();
        document.getElementById('currentDateTime').textContent = now.toLocaleString('en-US', {
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
    },

    setupLogout() {
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                this.currentUser = null;
                document.getElementById('appMain').classList.add('d-none');
                document.getElementById('loginScreen').classList.remove('d-none');
                document.getElementById('loginForm').reset();
                this.showToast('info', 'Logged out successfully');
            }
        });
    },

    changeRoomStatus(roomId, status) {
        if (!status) return;
        const room = HotelData.rooms.find(r => r.id === roomId);
        if (room) {
            room.status = status;
            this.showToast('success', `Room ${room.number} status changed to ${status}`);
            this.closeModal();
            this.loadPage('rooms');
        }
    },

    confirmNewReservation() {
        this.showToast('success', 'New reservation created successfully (demo)');
        this.closeModal();
        this.loadPage('reservations');
    },

    confirmAddGuest() {
        const firstName = document.getElementById('gFirstName')?.value || 'New';
        const lastName = document.getElementById('gLastName')?.value || 'Guest';
        HotelData.guests.push({
            id: HotelData.generateId(HotelData.guests),
            firstName, lastName,
            email: document.getElementById('gEmail')?.value || '',
            phone: document.getElementById('gPhone')?.value || '',
            idType: document.getElementById('gIdType')?.value || 'Passport',
            idNumber: document.getElementById('gIdNumber')?.value || '',
            nationality: document.getElementById('gNationality')?.value || '',
            address: document.getElementById('gAddress')?.value || '',
            preferences: '', vip: false, notes: ''
        });
        this.showToast('success', `Guest ${firstName} ${lastName} added successfully`);
        this.closeModal();
        this.loadPage('guests');
    },

    quickCheckinAction() {
        const sel = document.getElementById('quickCheckinSelect');
        if (sel && sel.value) {
            this.checkIn(parseInt(sel.value));
            this.closeModal();
        } else {
            this.showToast('error', 'Please select a reservation');
        }
    },

    // ============================================
    // INVENTORY MANAGEMENT
    // ============================================
    renderInventory() {
        const lowStock = HotelData.inventory.filter(i => i.quantity <= i.minStock).length;
        return `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <span class="badge bg-danger p-2">Low Stock: ${lowStock} items</span>
                    <select class="form-select form-select-sm d-inline-block ms-2" style="width:auto" id="invCategoryFilter" onchange="App.filterInventory()">
                        <option value="all">All Categories</option>
                        ${[...new Set(HotelData.inventory.map(i => i.category))].map(c => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-sm btn-primary" onclick="App.showModal('addInventory')"><i class="bi bi-plus-lg"></i> Add Item</button>
            </div>
            <div class="card">
                <div class="card-body p-0">
                    <table class="table-custom" id="invTable">
                        <thead>
                            <tr>
                                <th>Item</th><th>Category</th><th>Quantity</th><th>Min Stock</th><th>Status</th><th>Unit Price</th><th>Supplier</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${HotelData.inventory.map(i => {
                                const supplier = HotelData.suppliers.find(s => s.id === i.supplierId);
                                const isLow = i.quantity <= i.minStock;
                                return `<tr>
                                    <td><strong>${i.name}</strong></td>
                                    <td>${i.category}</td>
                                    <td class="${isLow ? 'text-danger fw-bold' : ''}">${i.quantity}</td>
                                    <td>${i.minStock}</td>
                                    <td>${isLow ? '<span class="badge bg-danger">Low Stock</span>' : '<span class="badge bg-success">In Stock</span>'}</td>
                                    <td class="amount">$${i.price.toFixed(2)}/${i.unit}</td>
                                    <td>${supplier ? supplier.name : 'N/A'}</td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-success btn-action" title="Stock In" onclick="App.stockOperation(${i.id}, 'in')"><i class="bi bi-plus-circle"></i></button>
                                        <button class="btn btn-sm btn-outline-danger btn-action" title="Stock Out" onclick="App.stockOperation(${i.id}, 'out')"><i class="bi bi-dash-circle"></i></button>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="row g-3 mt-3">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Suppliers</div>
                        <div class="card-body p-0">
                            <table class="table-custom">
                                <thead><tr><th>Name</th><th>Contact</th><th>Phone</th><th>Category</th></tr></thead>
                                <tbody>
                                    ${HotelData.suppliers.map(s => `<tr>
                                        <td><strong>${s.name}</strong></td>
                                        <td>${s.contact}</td>
                                        <td>${s.phone}</td>
                                        <td>${s.category}</td>
                                    </tr>`).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Purchase Requests</div>
                        <div class="card-body">
                            ${HotelData.purchaseRequests ? HotelData.purchaseRequests.map(pr => {
                                const item = HotelData.inventory.find(i => i.id === pr.itemId);
                                const sup = HotelData.suppliers.find(s => s.id === pr.supplierId);
                                return `<div class="d-flex justify-content-between border-bottom py-2">
                                    <div><strong>${item?.name || 'Item'}</strong> x${pr.quantity}<br><small class="text-muted">${sup?.name || 'N/A'}</small></div>
                                    <span class="badge bg-${pr.status === 'approved' ? 'success' : pr.status === 'pending' ? 'warning' : 'secondary'} align-self-center">${pr.status}</span>
                                </div>`;
                            }).join('') || '<p class="text-muted text-center">No purchase requests</p>'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    filterInventory() {
        const cat = document.getElementById('invCategoryFilter').value;
        const rows = document.querySelectorAll('#invTable tbody tr');
        rows.forEach(row => {
            const text = row.cells[1]?.textContent || '';
            row.style.display = cat === 'all' || text === cat ? '' : 'none';
        });
    },

    stockOperation(itemId, type) {
        const item = HotelData.inventory.find(i => i.id === itemId);
        if (!item) return;
        const qty = prompt(`Enter quantity to ${type === 'in' ? 'add to' : 'remove from'} ${item.name}:`, '10');
        if (qty && !isNaN(qty) && parseInt(qty) > 0) {
            const num = parseInt(qty);
            if (type === 'in') {
                item.quantity += num;
            } else {
                item.quantity = Math.max(0, item.quantity - num);
            }
            this.showToast('success', `Stock updated for ${item.name}`);
            this.loadPage('inventory');
        }
    },

    // ============================================
    // EMPLOYEE MANAGEMENT
    // ============================================
    renderEmployees() {
        return `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <select class="form-select form-select-sm d-inline-block" style="width:auto" id="deptFilter" onchange="App.filterEmployees()">
                        <option value="all">All Departments</option>
                        ${[...new Set(HotelData.employees.map(e => e.department))].map(d => `<option value="${d}">${d}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-sm btn-primary" onclick="App.showModal('addEmployee')"><i class="bi bi-plus-lg"></i> Add Employee</button>
            </div>
            <div class="card">
                <div class="card-body p-0">
                    <table class="table-custom" id="empTable">
                        <thead>
                            <tr><th>Name</th><th>Department</th><th>Position</th><th>Phone</th><th>Salary</th><th>Shift</th><th>Status</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            ${HotelData.employees.map(e => `
                                <tr>
                                    <td><strong>${e.name}</strong></td>
                                    <td>${e.department}</td>
                                    <td>${e.position}</td>
                                    <td>${e.phone}</td>
                                    <td class="amount">$${e.salary?.toLocaleString() || 0}/yr</td>
                                    <td>${e.shift || 'N/A'}</td>
                                    <td><span class="badge bg-${e.status === 'active' ? 'success' : 'secondary'}">${e.status}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-info btn-action" onclick="App.viewEmployee(${e.id})"><i class="bi bi-eye"></i></button>
                                        <button class="btn btn-sm btn-outline-success btn-action" onclick="App.showModal('empAttendance', ${e.id})"><i class="bi bi-clock"></i></button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card mt-3">
                <div class="card-header">Today's Attendance</div>
                <div class="card-body p-0">
                    <table class="table-custom">
                        <thead><tr><th>Employee</th><th>Check-in</th><th>Check-out</th><th>Status</th></tr></thead>
                        <tbody>
                            ${(HotelData.attendance || []).map(a => {
                                const emp = HotelData.employees.find(e => e.id === a.employeeId);
                                return `<tr>
                                    <td>${emp?.name || 'Unknown'}</td>
                                    <td>${a.checkIn || '--:--'}</td>
                                    <td>${a.checkOut || '--:--'}</td>
                                    <td><span class="badge bg-${a.status === 'present' ? 'success' : a.status === 'absent' ? 'danger' : a.status === 'leave' ? 'warning' : 'info'}">${a.status}</span></td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    filterEmployees() {
        const dept = document.getElementById('deptFilter').value;
        const rows = document.querySelectorAll('#empTable tbody tr');
        rows.forEach(row => {
            const text = row.cells[1]?.textContent || '';
            row.style.display = dept === 'all' || text === dept ? '' : 'none';
        });
    },

    viewEmployee(id) {
        const emp = HotelData.employees.find(e => e.id === id);
        if (!emp) return;
        this.showModal('empDetail', emp);
    },

    // ============================================
    // ACCOUNTING & FINANCE
    // ============================================
    renderAccounting() {
        const totalRevenue = HotelData.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
        const totalExpenses = HotelData.expenses.filter(e => e.status === 'paid').reduce((s, e) => s + e.amount, 0);
        const profit = totalRevenue - totalExpenses;
        const pendingExpenses = HotelData.expenses.filter(e => e.status === 'pending').reduce((s, e) => s + e.amount, 0);

        return `
            <div class="row g-3 mb-4">
                <div class="col-md-3">
                    <div class="card border-success">
                        <div class="card-body text-center">
                            <h3 class="text-success">$${totalRevenue.toLocaleString()}</h3>
                            <small>Total Revenue</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-danger">
                        <div class="card-body text-center">
                            <h3 class="text-danger">$${totalExpenses.toLocaleString()}</h3>
                            <small>Total Expenses</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-${profit >= 0 ? 'primary' : 'danger'}">
                        <div class="card-body text-center">
                            <h3 class="text-${profit >= 0 ? 'primary' : 'danger'}">$${profit.toLocaleString()}</h3>
                            <small>${profit >= 0 ? 'Profit' : 'Loss'}</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-warning">
                        <div class="card-body text-center">
                            <h3 class="text-warning">$${pendingExpenses.toLocaleString()}</h3>
                            <small>Pending Expenses</small>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between">
                            <span><i class="bi bi-arrow-down-circle text-danger"></i> Expenses</span>
                            <button class="btn btn-sm btn-outline-primary" onclick="App.showModal('addExpense')">Add Expense</button>
                        </div>
                        <div class="card-body p-0">
                            <table class="table-custom">
                                <thead><tr><th>Category</th><th>Description</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
                                <tbody>
                                    ${HotelData.expenses.map(e => `
                                        <tr>
                                            <td>${e.category}</td>
                                            <td>${e.description}</td>
                                            <td class="amount text-danger">$${e.amount.toLocaleString()}</td>
                                            <td>${e.date}</td>
                                            <td><span class="badge bg-${e.status === 'paid' ? 'success' : 'warning'}">${e.status}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header"><i class="bi bi-cash-coin text-success"></i> Income Summary</div>
                        <div class="card-body">
                            <canvas id="incomeChart" style="max-height:250px"></canvas>
                            <div class="mt-3">
                                <div class="d-flex justify-content-between mb-2">
                                    <span>Room Revenue</span>
                                    <strong>$${(totalRevenue * 0.75).toLocaleString()}</strong>
                                </div>
                                <div class="progress progress-thin mb-2"><div class="progress-bar bg-success" style="width:75%"></div></div>
                                <div class="d-flex justify-content-between mb-2">
                                    <span>Restaurant & Bar</span>
                                    <strong>$${(totalRevenue * 0.15).toLocaleString()}</strong>
                                </div>
                                <div class="progress progress-thin mb-2"><div class="progress-bar bg-info" style="width:15%"></div></div>
                                <div class="d-flex justify-content-between mb-2">
                                    <span>Other Services</span>
                                    <strong>$${(totalRevenue * 0.10).toLocaleString()}</strong>
                                </div>
                                <div class="progress progress-thin mb-2"><div class="progress-bar bg-warning" style="width:10%"></div></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card mt-3">
                <div class="card-header">Daily Cash Reconciliation</div>
                <div class="card-body">
                    <div class="row g-3">
                        <div class="col-md-3">
                            <label class="form-label">Opening Balance</label>
                            <input type="number" class="form-control" value="500.00" step="0.01">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label">Cash Sales</label>
                            <input type="number" class="form-control" value="${(totalRevenue * 0.3).toFixed(2)}" step="0.01">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label">Card Sales</label>
                            <input type="number" class="form-control" value="${(totalRevenue * 0.5).toFixed(2)}" step="0.01">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label">Expected Cash</label>
                            <input type="number" class="form-control" value="${(500 + totalRevenue * 0.3).toFixed(2)}" step="0.01" readonly>
                        </div>
                        <div class="col-12">
                            <button class="btn btn-primary" onclick="App.showToast('success','Reconciliation completed')">Reconcile</button>
                            <button class="btn btn-success ms-2" onclick="App.exportReport()"><i class="bi bi-download"></i> Export to Excel</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card mt-3">
                <div class="card-header">Tax Report</div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-4"><p><strong>Tax Rate:</strong> ${HotelData.hotelSettings.taxRate}%</p></div>
                        <div class="col-md-4"><p><strong>Total Tax Collected:</strong> <span class="fw-bold">$${(totalRevenue * HotelData.hotelSettings.taxRate / 100).toLocaleString()}</span></p></div>
                        <div class="col-md-4"><p><strong>Tax Period:</strong> June 2026</p></div>
                    </div>
                </div>
            </div>
        `;
    },

    // ============================================
    // REPORTS
    // ============================================
    renderReports() {
        const totalRevenue = HotelData.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
        const totalExpenses = HotelData.expenses.filter(e => e.status === 'paid').reduce((s, e) => s + e.amount, 0);
        const stats = HotelData.getDailyStats();

        return `
            <div class="row g-3 mb-4">
                <div class="col-md-3">
                    <div class="card text-center p-3">
                        <i class="bi bi-building fs-2 text-primary"></i>
                        <h5>Occupancy</h5>
                        <h3>${stats.occupancyRate}%</h3>
                        <button class="btn btn-sm btn-outline-primary" onclick="App.exportReport('occupancy')">Export</button>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card text-center p-3">
                        <i class="bi bi-currency-dollar fs-2 text-success"></i>
                        <h5>Revenue</h5>
                        <h3>$${totalRevenue.toLocaleString()}</h3>
                        <button class="btn btn-sm btn-outline-success" onclick="App.exportReport('revenue')">Export</button>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card text-center p-3">
                        <i class="bi bi-people fs-2 text-info"></i>
                        <h5>Total Guests</h5>
                        <h3>${HotelData.guests.length}</h3>
                        <button class="btn btn-sm btn-outline-info" onclick="App.exportReport('guests')">Export</button>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card text-center p-3">
                        <i class="bi bi-bar-chart fs-2 text-warning"></i>
                        <h5>P&L</h5>
                        <h3 class="text-${totalRevenue - totalExpenses >= 0 ? 'success' : 'danger'}">$${(totalRevenue - totalExpenses).toLocaleString()}</h3>
                        <button class="btn btn-sm btn-outline-warning" onclick="App.exportReport('pnl')">Export</button>
                    </div>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Daily Occupancy Report</div>
                        <div class="card-body">
                            <table class="table table-sm table-hover">
                                <thead><tr><th>Date</th><th>Available</th><th>Occupied</th><th>Occupancy %</th><th>Revenue</th></tr></thead>
                                <tbody>
                                    ${['2026-06-07','2026-06-08','2026-06-09','2026-06-10','2026-06-11','2026-06-12','2026-06-13'].map(d => {
                                        const occ = HotelData.rooms.filter(r => ['occupied','reserved','cleaning'].includes(r.status)).length;
                                        const dayRev = HotelData.payments.filter(p => p.status === 'paid' && p.date === d).reduce((s,p) => s + p.amount, 0);
                                        return `<tr>
                                            <td>${d}</td>
                                            <td>${HotelData.rooms.filter(r => r.status === 'available').length}</td>
                                            <td>${occ}</td>
                                            <td>${Math.round(occ/HotelData.rooms.length*100)}%</td>
                                            <td class="amount">$${dayRev.toLocaleString()}</td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Revenue Summary</div>
                        <div class="card-body">
                            <canvas id="reportsChart" style="max-height:250px"></canvas>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-3 mt-3">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Housekeeping Report</div>
                        <div class="card-body">
                            <p><strong>Pending Tasks:</strong> ${HotelData.housekeeping.filter(h => h.status === 'pending').length}</p>
                            <p><strong>In Progress:</strong> ${HotelData.housekeeping.filter(h => h.status === 'in-progress').length}</p>
                            <p><strong>Completed Today:</strong> ${HotelData.housekeeping.filter(h => h.status === 'completed').length}</p>
                            <button class="btn btn-sm btn-outline-primary" onclick="App.exportReport('housekeeping')">Export Report</button>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Monthly Summary - June 2026</div>
                        <div class="card-body">
                            <p><strong>Total Revenue:</strong> $${totalRevenue.toLocaleString()}</p>
                            <p><strong>Total Expenses:</strong> $${totalExpenses.toLocaleString()}</p>
                            <p><strong>Net Profit:</strong> <span class="text-${totalRevenue - totalExpenses >= 0 ? 'success' : 'danger'} fw-bold">$${(totalRevenue - totalExpenses).toLocaleString()}</span></p>
                            <p><strong>Avg. Occupancy:</strong> ${stats.occupancyRate}%</p>
                            <p><strong>Check-ins:</strong> ${stats.todayCheckins} today</p>
                            <button class="btn btn-success" onclick="App.exportReport()"><i class="bi bi-file-earmark-pdf"></i> Export Full Report</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    exportReport(type) {
        this.showToast('success', `Report ${type || 'full'} exported successfully! (Demo)`);
        // In production, this would generate PDF/Excel
        const reportData = {
            hotel: HotelData.hotelSettings.name,
            date: HotelData.getToday(),
            occupancy: HotelData.getDailyStats(),
            revenue: HotelData.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0),
            expenses: HotelData.expenses.filter(e => e.status === 'paid').reduce((s, e) => s + e.amount, 0),
            guests: HotelData.guests.length
        };
        console.log('Report Data:', reportData);
    },

    // ============================================
    // SETTINGS
    // ============================================
    renderSettings() {
        const s = HotelData.hotelSettings;
        const mod = HotelData.moduleSettings;
        return `
            <div class="row g-3">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header"><i class="bi bi-building-gear"></i> Hotel Information</div>
                        <div class="card-body">
                            <form>
                                <div class="mb-3">
                                    <label class="form-label">Hotel Name</label>
                                    <input type="text" class="form-control" id="setHotelName" value="${s.name}">
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Address</label>
                                    <textarea class="form-control" id="setAddress" rows="2">${s.address}</textarea>
                                </div>
                                <div class="row g-3 mb-3">
                                    <div class="col-md-6">
                                        <label class="form-label">Phone</label>
                                        <input type="text" class="form-control" id="setPhone" value="${s.phone}">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">Email</label>
                                        <input type="email" class="form-control" id="setEmail" value="${s.email}">
                                    </div>
                                </div>
                                <div class="row g-3 mb-3">
                                    <div class="col-md-4">
                                        <label class="form-label">Currency</label>
                                        <select class="form-select" id="setCurrency"><option ${s.currency === 'USD' ? 'selected' : ''}>USD</option><option ${s.currency === 'EUR' ? 'selected' : ''}>EUR</option><option ${s.currency === 'GBP' ? 'selected' : ''}>GBP</option></select>
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label">Tax Rate (%)</label>
                                        <input type="number" class="form-control" id="setTax" value="${s.taxRate}" step="0.5">
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label">Check-out Time</label>
                                        <input type="time" class="form-control" id="setCheckout" value="${s.checkOutTime}">
                                    </div>
                                </div>
                                <button type="button" class="btn btn-primary" onclick="App.saveSettings()"><i class="bi bi-save"></i> Save Settings</button>
                            </form>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header"><i class="bi bi-puzzle"></i> Module Configuration</div>
                        <div class="card-body">
                            <p class="text-muted mb-3">Enable or disable modules based on your hotel's needs:</p>
                            ${Object.keys(mod).map(key => {
                                const labels = {
                                    housekeeping: 'Housekeeping', restaurant: 'Restaurant & Bar', inventory: 'Inventory Management',
                                    employees: 'Employee Management', onlineBooking: 'Online Booking', notifications: 'Notifications',
                                    loyalty: 'Loyalty Program', multiBranch: 'Multi-Branch Support'
                                };
                                return `<div class="module-toggle ${mod[key] ? 'active' : ''} mb-2" onclick="App.toggleModule('${key}')">
                                    <input type="checkbox" ${mod[key] ? 'checked' : ''} id="mod_${key}">
                                    <label for="mod_${key}">${labels[key] || key}</label>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                    <div class="card mt-3">
                        <div class="card-header"><i class="bi bi-shield-check"></i> System</div>
                        <div class="card-body">
                            <div class="d-flex justify-content-between mb-2">
                                <span>System Version</span>
                                <strong>v3.0.0 (HotelPro RMS)</strong>
                            </div>
                            <div class="d-flex justify-content-between mb-2">
                                <span>Database</span>
                                <strong>MySQL (Production) / LocalStorage (Demo)</strong>
                            </div>
                            <div class="d-flex justify-content-between mb-3">
                                <span>Last Backup</span>
                                <strong>${HotelData.getToday()} 03:00 AM</strong>
                            </div>
                            <button class="btn btn-outline-danger w-100" onclick="App.resetDemoData()">
                                <i class="bi bi-arrow-counterclockwise"></i> Reset Demo Data
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    saveSettings() {
        const s = HotelData.hotelSettings;
        s.name = document.getElementById('setHotelName')?.value || s.name;
        s.address = document.getElementById('setAddress')?.value || s.address;
        s.phone = document.getElementById('setPhone')?.value || s.phone;
        s.email = document.getElementById('setEmail')?.value || s.email;
        s.currency = document.getElementById('setCurrency')?.value || s.currency;
        s.taxRate = parseFloat(document.getElementById('setTax')?.value) || s.taxRate;
        s.checkOutTime = document.getElementById('setCheckout')?.value || s.checkOutTime;
        this.showToast('success', 'Settings saved successfully');
    },

    toggleModule(key) {
        const mod = HotelData.moduleSettings;
        if (mod.hasOwnProperty(key)) {
            mod[key] = !mod[key];
            this.showToast('info', `${key} module ${mod[key] ? 'enabled' : 'disabled'}`);
            this.loadPage('settings');
        }
    },

    resetDemoData() {
        if (confirm('Reset all demo data to defaults? This cannot be undone.')) {
            location.reload();
        }
    }
};

// ============================================
// INITIALIZE APPLICATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
