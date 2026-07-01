// SmartStay HMS - Dashboard Module

function renderDashboard() {
    const content = document.getElementById('moduleContent');
    
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const totalRooms = HMS.rooms.length;
    const occupiedRooms = HMS.rooms.filter(r => r.status === 'occupied').length;
    const availableRooms = HMS.rooms.filter(r => r.status === 'available').length;
    const occupancyRate = HMS.helpers.getOccupancyRate();
    const totalRevenue = HMS.helpers.calculateTotalRevenue();
    const pendingPayments = HMS.helpers.calculatePendingPayments();
    const todayData = HMS.helpers.getTodayReservations();
    
    content.innerHTML = `
        <div class="page-title d-flex justify-content-between align-items-center">
            <div>
                <h4 class="mb-1"><i class="bi bi-speedometer2"></i> Dashboard</h4>
                <small class="text-muted">${HMS.config.hotelName} - ${HMS.helpers.formatDate(todayStr)}</small>
            </div>
            <div>
                <span class="badge bg-primary fs-6 px-3 py-2">
                    <i class="bi bi-people"></i> ${occupancyRate}% Occupancy
                </span>
            </div>
        </div>
        
        <!-- Stats Row -->
        <div class="row g-3 mb-4">
            <div class="col-md-3">
                <div class="card stat-card border-0 shadow-sm">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${occupancyRate}%</div>
                                <div class="stat-label">Occupancy Rate</div>
                            </div>
                            <div class="stat-icon bg-primary bg-opacity-10 text-primary">
                                <i class="bi bi-building"></i>
                            </div>
                        </div>
                        <div class="mt-2">
                            <span class="stat-change text-success">
                                <i class="bi bi-arrow-up"></i> ${occupiedRooms}/${totalRooms} rooms
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card stat-card border-0 shadow-sm">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${todayData.checkIns.length}</div>
                                <div class="stat-label">Today's Check-ins</div>
                            </div>
                            <div class="stat-icon bg-success bg-opacity-10 text-success">
                                <i class="bi bi-box-arrow-in-right"></i>
                            </div>
                        </div>
                        <div class="mt-2">
                            <span class="stat-change text-info">
                                <i class="bi bi-calendar"></i> ${todayData.total} today
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card stat-card border-0 shadow-sm">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${todayData.checkOuts.length}</div>
                                <div class="stat-label">Today's Check-outs</div>
                            </div>
                            <div class="stat-icon bg-warning bg-opacity-10 text-warning">
                                <i class="bi bi-box-arrow-right"></i>
                            </div>
                        </div>
                        <div class="mt-2">
                            <span class="stat-change text-muted">
                                Before ${HMS.config.checkOutTime}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card stat-card border-0 shadow-sm">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${availableRooms}</div>
                                <div class="stat-label">Available Rooms</div>
                            </div>
                            <div class="stat-icon bg-info bg-opacity-10 text-info">
                                <i class="bi bi-door-open"></i>
                            </div>
                        </div>
                        <div class="mt-2">
                            <span class="stat-change text-success">
                                <i class="bi bi-check-circle"></i> Ready for booking
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Revenue & Pending Payments -->
        <div class="row g-3 mb-4">
            <div class="col-md-4">
                <div class="card stat-card border-0 shadow-sm bg-success text-white">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${HMS.helpers.formatCurrency(totalRevenue)}</div>
                                <div class="stat-label text-white-50">Total Revenue (Completed)</div>
                            </div>
                            <div class="stat-icon bg-white bg-opacity-25 text-white">
                                <i class="bi bi-cash-stack"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card stat-card border-0 shadow-sm bg-warning text-white">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${HMS.helpers.formatCurrency(pendingPayments)}</div>
                                <div class="stat-label text-white-50">Pending Payments</div>
                            </div>
                            <div class="stat-icon bg-white bg-opacity-25 text-white">
                                <i class="bi bi-clock-history"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card stat-card border-0 shadow-sm bg-danger text-white">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <div class="stat-value">${HMS.notifications.filter(n => !n.read && n.priority === 'urgent').length}</div>
                                <div class="stat-label text-white-50">Urgent Alerts</div>
                            </div>
                            <div class="stat-icon bg-white bg-opacity-25 text-white">
                                <i class="bi bi-exclamation-triangle"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row g-3">
            <!-- Revenue Chart -->
            <div class="col-md-8">
                <div class="chart-container">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="mb-0"><i class="bi bi-graph-up"></i> Revenue Overview</h5>
                        <div>
                            <span class="badge bg-light text-dark me-1">This Week</span>
                        </div>
                    </div>
                    <canvas id="revenueChart"></canvas>
                </div>
            </div>

            <!-- Quick Actions & Notifications -->
            <div class="col-md-4">
                <div class="chart-container">
                    <h5 class="mb-3"><i class="bi bi-bell"></i> Recent Alerts</h5>
                    <div class="notification-list">
                        ${HMS.notifications.filter(n => !n.read).slice(0, 5).map(n => `
                            <div class="notification-item unread">
                                <div class="d-flex justify-content-between">
                                    <strong>${n.title}</strong>
                                    <small class="text-muted">${n.time}</small>
                                </div>
                                <small class="text-muted">${n.message}</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>

        <div class="row g-3 mt-2">
            <!-- Today's Schedule -->
            <div class="col-md-6">
                <div class="table-container">
                    <div class="table-header">
                        <h5><i class="bi bi-calendar-check"></i> Today's Schedule</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th>Guest</th>
                                    <th>Room</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${[
                                    ...todayData.checkIns.map(r => ({
                                        guest: HMS.helpers.getGuestName(r.guestId),
                                        room: HMS.helpers.getRoomNumber(r.roomId),
                                        type: HMS.helpers.getRoomTypeById(r.typeId)?.name || 'N/A',
                                        status: '<span class="badge bg-success">Check-in</span>'
                                    })),
                                    ...todayData.checkOuts.map(r => ({
                                        guest: HMS.helpers.getGuestName(r.guestId),
                                        room: HMS.helpers.getRoomNumber(r.roomId),
                                        type: HMS.helpers.getRoomTypeById(r.typeId)?.name || 'N/A',
                                        status: '<span class="badge bg-warning">Check-out</span>'
                                    }))
                                ].map(item => `
                                    <tr>
                                        <td>${item.guest}</td>
                                        <td>${item.room}</td>
                                        <td>${item.type}</td>
                                        <td>${item.status}</td>
                                    </tr>
                                `).join('') || '<tr><td colspan="4" class="text-center text-muted">No scheduled activities today</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Room Status Summary -->
            <div class="col-md-6">
                <div class="table-container">
                    <div class="table-header">
                        <h5><i class="bi bi-door-open"></i> Room Status Summary</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th>Status</th>
                                    <th>Count</th>
                                    <th>Percentage</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${[
                                    { status: 'available', label: 'Available', count: HMS.rooms.filter(r => r.status === 'available').length, color: 'success' },
                                    { status: 'occupied', label: 'Occupied', count: HMS.rooms.filter(r => r.status === 'occupied').length, color: 'danger' },
                                    { status: 'reserved', label: 'Reserved', count: HMS.rooms.filter(r => r.status === 'reserved').length, color: 'warning' },
                                    { status: 'cleaning', label: 'Cleaning', count: HMS.rooms.filter(r => r.status === 'cleaning').length, color: 'info' },
                                    { status: 'maintenance', label: 'Maintenance', count: HMS.rooms.filter(r => r.status === 'maintenance').length, color: 'secondary' }
                                ].map(s => `
                                    <tr>
                                        <td><span class="badge bg-${s.color}">${s.label}</span></td>
                                        <td class="fw-bold">${s.count}</td>
                                        <td>
                                            <div class="progress" style="height: 8px;">
                                                <div class="progress-bar bg-${s.color}" role="progressbar" 
                                                     style="width: ${(s.count / totalRooms * 100).toFixed(1)}%">
                                                </div>
                                            </div>
                                            <small class="text-muted">${(s.count / totalRooms * 100).toFixed(1)}%</small>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize chart after DOM is ready
    setTimeout(initRevenueChart, 100);
}

function initRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    // Generate last 7 days revenue data
    const days = [];
    const revenueData = [];
    const paymentData = [];
    
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        days.push(d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }));
        
        // Simulate revenue data
        revenueData.push(Math.floor(Math.random() * 3000) + 2000);
        paymentData.push(Math.floor(Math.random() * 1000) + 500);
    }
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [{
                label: 'Revenue',
                data: revenueData,
                backgroundColor: 'rgba(13, 110, 253, 0.7)',
                borderColor: 'rgba(13, 110, 253, 1)',
                borderWidth: 1,
                borderRadius: 5
            }, {
                label: 'Payments',
                data: paymentData,
                backgroundColor: 'rgba(40, 167, 69, 0.7)',
                borderColor: 'rgba(40, 167, 69, 1)',
                borderWidth: 1,
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value;
                        }
                    }
                }
            }
        }
    });
}