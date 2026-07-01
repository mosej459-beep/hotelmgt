// SmartStay HMS - Reservations Module

function renderReservations() {
    const content = document.getElementById('moduleContent');
    
    content.innerHTML = `
        <div class="page-title d-flex justify-content-between align-items-center">
            <div>
                <h4 class="mb-1"><i class="bi bi-calendar-check"></i> Reservation Management</h4>
                <small class="text-muted">Manage bookings, modify reservations, and handle group bookings</small>
            </div>
            <button class="btn btn-primary" onclick="showNewReservationModal()">
                <i class="bi bi-plus-lg"></i> New Reservation
            </button>
        </div>

        <!-- Filters -->
        <div class="filter-section">
            <div class="row g-2 align-items-center">
                <div class="col-md-3">
                    <select class="form-select" id="reservationStatusFilter" onchange="renderReservationsTable()">
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="checked_in">Checked In</option>
                        <option value="checked_out">Checked Out</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <input type="date" class="form-control" id="reservationDateFilter" onchange="renderReservationsTable()">
                </div>
                <div class="col-md-4">
                    <input type="text" class="form-control" id="reservationSearchFilter" placeholder="Search by guest name or room..." onkeyup="renderReservationsTable()">
                </div>
                <div class="col-md-2">
                    <button class="btn btn-outline-secondary w-100" onclick="renderReservationsTable()">
                        <i class="bi bi-funnel"></i> Filter
                    </button>
                </div>
            </div>
        </div>

        <!-- Reservations Table -->
        <div class="table-container" id="reservationsTableContainer">
            <!-- Table rendered dynamically -->
        </div>
    `;
    
    renderReservationsTable();
}

function renderReservationsTable() {
    const container = document.getElementById('reservationsTableContainer');
    if (!container) return;
    
    const statusFilter = document.getElementById('reservationStatusFilter')?.value || 'all';
    const dateFilter = document.getElementById('reservationDateFilter')?.value || '';
    const searchFilter = (document.getElementById('reservationSearchFilter')?.value || '').toLowerCase();
    
    let reservations = [...HMS.reservations];
    
    if (statusFilter !== 'all') {
        reservations = reservations.filter(r => r.status === statusFilter);
    }
    if (dateFilter) {
        reservations = reservations.filter(r => r.checkIn === dateFilter || r.checkOut === dateFilter);
    }
    if (searchFilter) {
        reservations = reservations.filter(r => {
            const guestName = HMS.helpers.getGuestName(r.guestId).toLowerCase();
            const roomNo = HMS.helpers.getRoomNumber(r.roomId).toLowerCase();
            return guestName.includes(searchFilter) || roomNo.includes(searchFilter);
        });
    }
    
    container.innerHTML = `
        <div class="table-header">
            <h5>Reservations (${reservations.length})</h5>
        </div>
        <div class="table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Guest</th>
                        <th>Room</th>
                        <th>Check-in</th>
                        <th>Check-out</th>
                        <th>Amount</th>
                        <th>Balance</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${reservations.map(r => {
                        const statusInfo = HMS.helpers.getReservationStatus(r.status);
                        const guestName = HMS.helpers.getGuestName(r.guestId);
                        const roomNo = HMS.helpers.getRoomNumber(r.roomId);
                        const balance = r.totalAmount - r.paidAmount;
                        return `
                            <tr>
                                <td><strong>#${r.id}</strong></td>
                                <td>${guestName}</td>
                                <td>${roomNo || '<span class="text-muted">Unassigned</span>'}</td>
                                <td>${HMS.helpers.formatDate(r.checkIn)}</td>
                                <td>${HMS.helpers.formatDate(r.checkOut)}</td>
                                <td>${HMS.helpers.formatCurrency(r.totalAmount)}</td>
                                <td>${balance > 0 ? `<span class="text-danger fw-bold">${HMS.helpers.formatCurrency(balance)}</span>` : '<span class="text-success">Paid</span>'}</td>
                                <td><span class="badge ${statusInfo.class}">${statusInfo.label}</span></td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn-sm btn-info btn-action" title="View Details" onclick="showReservationDetails(${r.id})">
                                            <i class="bi bi-eye"></i>
                                        </button>
                                        ${r.status !== 'checked_out' && r.status !== 'cancelled' ? `
                                            <button class="btn btn-sm btn-warning btn-action" title="Edit" onclick="editReservation(${r.id})">
                                                <i class="bi bi-pencil"></i>
                                            </button>
                                        ` : ''}
                                        ${r.status === 'pending' || r.status === 'confirmed' ? `
                                            <button class="btn btn-sm btn-danger btn-action" title="Cancel" onclick="cancelReservation(${r.id})">
                                                <i class="bi bi-x-lg"></i>
                                            </button>
                                        ` : ''}
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('') || '<tr><td colspan="9" class="text-center text-muted py-4">No reservations found</td></tr>'}
                </tbody>
            </table>
        </div>
    `;
}

function showNewReservationModal() {
    const guestOptions = HMS.guests.map(g => `<option value="${g.id}">${g.firstName} ${g.lastName}</option>`).join('');
    const roomTypeOptions = HMS.roomTypes.map(rt => `<option value="${rt.id}">${rt.name} - ${HMS.helpers.formatCurrency(rt.basePrice)}/night</option>`).join('');
    const today = new Date().toISOString().split('T')[0];
    
    showModal('New Reservation', `
        <form id="newReservationForm">
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Guest <span class="text-danger">*</span></label>
                    <select class="form-select" required>
                        <option value="">Select Guest</option>
                        ${guestOptions}
                    </select>
                </div>
                <div class="col-md-6">
                    <label class="form-label">Or New Guest Name</label>
                    <input type="text" class="form-control" placeholder="Full name">
                </div>
                <div class="col-md-4">
                    <label class="form-label">Room Type <span class="text-danger">*</span></label>
                    <select class="form-select" id="newReservationRoomType" required>
                        ${roomTypeOptions}
                    </select>
                </div>
                <div class="col-md-4">
                    <label class="form-label">Check-in Date <span class="text-danger">*</span></label>
                    <input type="date" class="form-control" value="${today}" required>
                </div>
                <div class="col-md-4">
                    <label class="form-label">Check-out Date <span class="text-danger">*</span></label>
                    <input type="date" class="form-control" value="${today}" required>
                </div>
                <div class="col-md-3">
                    <label class="form-label">Adults</label>
                    <input type="number" class="form-control" value="1" min="1" max="6">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Children</label>
                    <input type="number" class="form-control" value="0" min="0" max="4">
                </div>
                <div class="col-md-6">
                    <label class="form-label">Booking Source</label>
                    <select class="form-select">
                        <option value="direct">Direct</option>
                        <option value="phone">Phone</option>
                        <option value="online">Online</option>
                        <option value="email">Email</option>
                    </select>
                </div>
                <div class="col-12">
                    <label class="form-label">Special Requests</label>
                    <textarea class="form-control" rows="2" placeholder="Any special requests..."></textarea>
                </div>
            </div>
        </form>
    `);
}

function showReservationDetails(id) {
    const r = HMS.reservations.find(res => res.id === id);
    if (!r) return;
    
    const guest = HMS.guests.find(g => g.id === r.guestId);
    const roomType = HMS.helpers.getRoomTypeById(r.typeId);
    const roomNo = HMS.helpers.getRoomNumber(r.roomId);
    const statusInfo = HMS.helpers.getReservationStatus(r.status);
    const balance = r.totalAmount - r.paidAmount;
    
    showModal(`Reservation #${r.id} - Details`, `
        <div class="row">
            <div class="col-md-6">
                <h6 class="fw-bold">Guest Information</h6>
                <p><strong>Name:</strong> ${guest?.firstName} ${guest?.lastName}</p>
                <p><strong>Email:</strong> ${guest?.email}</p>
                <p><strong>Phone:</strong> ${guest?.phone}</p>
            </div>
            <div class="col-md-6">
                <h6 class="fw-bold">Reservation Details</h6>
                <p><strong>Room:</strong> ${roomNo} (${roomType?.name})</p>
                <p><strong>Check-in:</strong> ${HMS.helpers.formatDate(r.checkIn)}</p>
                <p><strong>Check-out:</strong> ${HMS.helpers.formatDate(r.checkOut)}</p>
                <p><strong>Status:</strong> <span class="badge ${statusInfo.class}">${statusInfo.label}</span></p>
            </div>
        </div>
        <div class="row mt-3">
            <div class="col-md-6">
                <h6 class="fw-bold">Payment Summary</h6>
                <p><strong>Total Amount:</strong> ${HMS.helpers.formatCurrency(r.totalAmount)}</p>
                <p><strong>Paid Amount:</strong> ${HMS.helpers.formatCurrency(r.paidAmount)}</p>
                <p><strong>Balance:</strong> <span class="text-${balance > 0 ? 'danger' : 'success'} fw-bold">${HMS.helpers.formatCurrency(balance)}</span></p>
            </div>
            <div class="col-md-6">
                <h6 class="fw-bold">Additional Info</h6>
                <p><strong>Source:</strong> ${r.source.charAt(0).toUpperCase() + r.source.slice(1)}</p>
                <p><strong>Guests:</strong> ${r.adults} Adults, ${r.children} Children</p>
                ${r.specialRequests ? `<p><strong>Special Requests:</strong> ${r.specialRequests}</p>` : ''}
            </div>
        </div>
    `);
}

function editReservation(id) {
    showModal(`Edit Reservation #${id}`, `
        <form>
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Check-in Date</label>
                    <input type="date" class="form-control">
                </div>
                <div class="col-md-6">
                    <label class="form-label">Check-out Date</label>
                    <input type="date" class="form-control">
                </div>
                <div class="col-md-6">
                    <label class="form-label">Adults</label>
                    <input type="number" class="form-control" value="1" min="1">
                </div>
                <div class="col-md-6">
                    <label class="form-label">Children</label>
                    <input type="number" class="form-control" value="0" min="0">
                </div>
                <div class="col-12">
                    <label class="form-label">Special Requests</label>
                    <textarea class="form-control" rows="2"></textarea>
                </div>
            </div>
        </form>
    `);
}

function cancelReservation(id) {
    if (confirm('Are you sure you want to cancel this reservation?')) {
        const r = HMS.reservations.find(res => res.id === id);
        if (r) {
            r.status = 'cancelled';
            // Release room if assigned
            if (r.roomId) {
                const room = HMS.rooms.find(rm => rm.id === r.roomId);
                if (room) room.status = 'available';
            }
            renderReservationsTable();
            showToast('Reservation #' + id + ' has been cancelled', 'Reservation Cancelled');
        }
    }
}