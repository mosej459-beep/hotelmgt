// SmartStay HMS - Front Desk Module

function renderFrontDesk() {
    const content = document.getElementById('moduleContent');
    const today = HMS.helpers.getTodayDate();
    
    content.innerHTML = `
        <div class="page-title d-flex justify-content-between align-items-center">
            <div>
                <h4 class="mb-1"><i class="bi bi-person-badge"></i> Front Desk Management</h4>
                <small class="text-muted">Guest registration, check-in/check-out, room assignment</small>
            </div>
        </div>

        <div class="row g-3">
            <div class="col-md-6">
                <div class="form-section">
                    <h5><i class="bi bi-box-arrow-in-right"></i> Quick Check-in</h5>
                    <form onsubmit="quickCheckIn(event)">
                        <div class="row g-3">
                            <div class="col-12">
                                <label class="form-label">Reservation</label>
                                <select class="form-select" id="checkinReservation">
                                    <option value="">Select confirmed reservation</option>
                                    ${HMS.reservations.filter(r => r.status === 'confirmed' && r.checkIn === today).map(r => `
                                        <option value="${r.id}">#${r.id} - ${HMS.helpers.getGuestName(r.guestId)} - ${HMS.helpers.getRoomNumber(r.roomId)}</option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">ID Type</label>
                                <select class="form-select">
                                    <option>Passport</option>
                                    <option>National ID</option>
                                    <option>Drivers License</option>
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">ID Number</label>
                                <input type="text" class="form-control" placeholder="Enter ID number">
                            </div>
                            <div class="col-12">
                                <button type="submit" class="btn btn-success w-100">
                                    <i class="bi bi-check-lg"></i> Process Check-in
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-section">
                    <h5><i class="bi bi-box-arrow-right"></i> Quick Check-out</h5>
                    <form onsubmit="quickCheckOut(event)">
                        <div class="row g-3">
                            <div class="col-12">
                                <label class="form-label">Checked-in Guest</label>
                                <select class="form-select" id="checkoutReservation">
                                    <option value="">Select guest to check out</option>
                                    ${HMS.reservations.filter(r => r.status === 'checked_in').map(r => `
                                        <option value="${r.id}">${HMS.helpers.getGuestName(r.guestId)} - Room ${HMS.helpers.getRoomNumber(r.roomId)}</option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Settle Bill</label>
                                <select class="form-select">
                                    <option>Cash</option>
                                    <option>Credit Card</option>
                                    <option>Mobile Money</option>
                                    <option>Bank Transfer</option>
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Room Condition</label>
                                <select class="form-select">
                                    <option>Good</option>
                                    <option>Minor issues</option>
                                    <option>Needs inspection</option>
                                </select>
                            </div>
                            <div class="col-12">
                                <button type="submit" class="btn btn-warning w-100">
                                    <i class="bi bi-check-lg"></i> Process Check-out
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- Today's Check-ins & Check-outs -->
        <div class="row g-3 mt-3">
            <div class="col-md-6">
                <div class="table-container">
                    <div class="table-header">
                        <h5><i class="bi bi-person-plus"></i> Today's Check-ins</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr><th>Guest</th><th>Room</th><th>Status</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                ${HMS.reservations.filter(r => r.checkIn === today && r.status !== 'checked_out').map(r => `
                                    <tr>
                                        <td>${HMS.helpers.getGuestName(r.guestId)}</td>
                                        <td>${HMS.helpers.getRoomNumber(r.roomId)}</td>
                                        <td><span class="badge ${r.status === 'checked_in' ? 'bg-success' : 'bg-primary'}">${r.status === 'checked_in' ? 'Checked In' : 'Expected'}</span></td>
                                        <td>
                                            ${r.status === 'confirmed' ? `<button class="btn btn-sm btn-success" onclick="quickCheckInFromList(${r.id})"><i class="bi bi-check"></i> Check In</button>` : '<span class="text-muted">Done</span>'}
                                        </td>
                                    </tr>
                                `).join('') || '<tr><td colspan="4" class="text-center text-muted">No check-ins today</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="table-container">
                    <div class="table-header">
                        <h5><i class="bi bi-person-dash"></i> Due for Check-out</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr><th>Guest</th><th>Room</th><th>Amount</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                ${HMS.reservations.filter(r => r.checkOut === today && r.status === 'checked_in').map(r => {
                                    const balance = r.totalAmount - r.paidAmount;
                                    return `
                                        <tr>
                                            <td>${HMS.helpers.getGuestName(r.guestId)}</td>
                                            <td>${HMS.helpers.getRoomNumber(r.roomId)}</td>
                                            <td class="${balance > 0 ? 'text-danger' : 'text-success'} fw-bold">${HMS.helpers.formatCurrency(balance)}</td>
                                            <td><button class="btn btn-sm btn-warning" onclick="quickCheckOutFromList(${r.id})"><i class="bi bi-box-arrow-right"></i> Check Out</button></td>
                                        </tr>
                                    `;
                                }).join('') || '<tr><td colspan="4" class="text-center text-muted">No check-outs due today</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function quickCheckIn(e) {
    e.preventDefault();
    const select = document.getElementById('checkinReservation');
    if (!select.value) {
        showToast('Please select a reservation', 'Check-in Error');
        return;
    }
    quickCheckInFromList(parseInt(select.value));
}

function quickCheckInFromList(resId) {
    const r = HMS.reservations.find(res => res.id === resId);
    if (r) {
        r.status = 'checked_in';
        const room = HMS.rooms.find(rm => rm.id === r.roomId);
        if (room) room.status = 'occupied';
        renderFrontDesk();
        showToast(`${HMS.helpers.getGuestName(r.guestId)} checked in successfully`, 'Check-in Complete');
    }
}

function quickCheckOut(e) {
    e.preventDefault();
    const select = document.getElementById('checkoutReservation');
    if (!select.value) {
        showToast('Please select a guest to check out', 'Check-out Error');
        return;
    }
    quickCheckOutFromList(parseInt(select.value));
}

function quickCheckOutFromList(resId) {
    if (!confirm('Process check-out for this guest?')) return;
    const r = HMS.reservations.find(res => res.id === resId);
    if (r) {
        r.status = 'checked_out';
        const room = HMS.rooms.find(rm => rm.id === r.roomId);
        if (room) {
            room.status = 'cleaning';
            // Add housekeeping task
            HMS.housekeepingTasks.push({
                id: HMS.helpers.generateId(4001, HMS.housekeepingTasks),
                roomId: r.roomId,
                assignedTo: 5,
                taskType: 'Standard Clean',
                priority: 'high',
                status: 'pending',
                scheduledDate: HMS.helpers.getTodayDate(),
                notes: 'Post-checkout cleaning',
                createdBy: currentUser?.id || 3
            });
        }
        // Mark invoice as paid if balance is 0
        if (r.totalAmount === r.paidAmount) {
            const inv = HMS.invoices.find(i => i.reservationId === r.id);
            if (inv) inv.status = 'paid';
        }
        renderFrontDesk();
        showToast(`${HMS.helpers.getGuestName(r.guestId)} checked out successfully`, 'Check-out Complete');
    }
}