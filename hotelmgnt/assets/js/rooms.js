// SmartStay HMS - Rooms Module

function renderRooms() {
    const content = document.getElementById('moduleContent');
    
    content.innerHTML = `
        <div class="page-title d-flex justify-content-between align-items-center">
            <div>
                <h4 class="mb-1"><i class="bi bi-door-open"></i> Room Management</h4>
                <small class="text-muted">Manage room categories, status, and pricing</small>
            </div>
            <button class="btn btn-primary" onclick="showAddRoomModal()">
                <i class="bi bi-plus-lg"></i> Add Room
            </button>
        </div>

        <!-- Room Type quick stats -->
        <div class="row g-3 mb-4">
            ${HMS.roomTypes.map(rt => {
                const count = HMS.rooms.filter(r => r.typeId === rt.id).length;
                const available = HMS.rooms.filter(r => r.typeId === rt.id && r.status === 'available').length;
                return `
                    <div class="col-md-3 col-6">
                        <div class="card stat-card border-0 shadow-sm">
                            <div class="card-body py-3">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <strong>${rt.code}</strong>
                                        <div class="small text-muted">${rt.name}</div>
                                    </div>
                                    <div class="text-end">
                                        <div class="fw-bold">${available}</div>
                                        <small class="text-muted">of ${count} free</small>
                                    </div>
                                </div>
                                <small class="text-primary">${HMS.helpers.formatCurrency(rt.basePrice)}/night</small>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <!-- Room Grid -->
        <div class="table-container">
            <div class="table-header">
                <h5>Room Status Overview</h5>
                <div>
                    <select class="form-select form-select-sm d-inline-block w-auto" onchange="filterRoomsByFloor(this.value)">
                        <option value="all">All Floors</option>
                        ${[...new Set(HMS.rooms.map(r => r.floor))].sort().map(f => `
                            <option value="${f}">Floor ${f}</option>
                        `).join('')}
                    </select>
                </div>
            </div>
            <div class="room-grid" id="roomGridView">
                ${HMS.rooms.map(room => {
                    const type = HMS.roomTypes.find(rt => rt.id === room.typeId);
                    const statusInfo = HMS.helpers.getRoomStatusInfo(room.status);
                    return `
                        <div class="room-card ${room.status}" onclick="showRoomDetails(${room.id})">
                            <div class="room-number">${room.roomNumber}</div>
                            <div class="room-type">${type?.code || 'N/A'}</div>
                            <div><span class="badge ${statusInfo.class}">${statusInfo.label}</span></div>
                            <div class="small text-muted mt-1">${HMS.helpers.formatCurrency(type?.basePrice || 0)}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>

        <!-- Room Types Management -->
        <div class="table-container mt-3">
            <div class="table-header">
                <h5>Room Categories & Pricing</h5>
                <button class="btn btn-outline-primary btn-sm" onclick="showAddRoomTypeModal()">
                    <i class="bi bi-plus"></i> New Category
                </button>
            </div>
            <div class="table-responsive">
                <table class="table table-hover">
                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Name</th>
                            <th>Base Price</th>
                            <th>Max Guests</th>
                            <th>Rooms</th>
                            <th>Amenities</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${HMS.roomTypes.map(rt => {
                            const rooms = HMS.rooms.filter(r => r.typeId === rt.id);
                            return `
                                <tr>
                                    <td><strong>${rt.code}</strong></td>
                                    <td>${rt.name}</td>
                                    <td>${HMS.helpers.formatCurrency(rt.basePrice)}</td>
                                    <td>${rt.maxGuests}</td>
                                    <td>${rooms.length}</td>
                                    <td><span class="badge bg-light text-dark">${rt.amenities.slice(0, 3).join(', ')}${rt.amenities.length > 3 ? '...' : ''}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-info btn-action" onclick="showRoomTypeDetails(${rt.id})" title="View">
                                            <i class="bi bi-eye"></i>
                                        </button>
                                        <button class="btn btn-sm btn-warning btn-action" title="Edit">
                                            <i class="bi bi-pencil"></i>
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function filterRoomsByFloor(floor) {
    const cards = document.querySelectorAll('.room-card');
    cards.forEach(card => {
        if (floor === 'all') {
            card.style.display = '';
        } else {
            const room = HMS.rooms.find(r => r.roomNumber.startsWith(floor * 100));
            card.style.display = room ? '' : 'none';
        }
    });
}

function showRoomDetails(id) {
    const room = HMS.rooms.find(r => r.id === id);
    if (!room) return;
    const type = HMS.roomTypes.find(rt => rt.id === room.typeId);
    const statusInfo = HMS.helpers.getRoomStatusInfo(room.status);
    
    showModal(`Room ${room.roomNumber} - Details`, `
        <div class="row">
            <div class="col-md-6">
                <h6 class="fw-bold">Room Information</h6>
                <p><strong>Room Number:</strong> ${room.roomNumber}</p>
                <p><strong>Floor:</strong> ${room.floor}</p>
                <p><strong>Category:</strong> ${type?.name}</p>
                <p><strong>Status:</strong> <span class="badge ${statusInfo.class}">${statusInfo.label}</span></p>
                <p><strong>Price:</strong> ${HMS.helpers.formatCurrency(type?.basePrice || 0)} / night</p>
                <p><strong>Max Guests:</strong> ${type?.maxGuests}</p>
            </div>
            <div class="col-md-6">
                <h6 class="fw-bold">Amenities</h6>
                <ul>
                    ${type?.amenities.map(a => `<li>${a}</li>`).join('') || '<li>No amenities listed</li>'}
                </ul>
                ${room.notes ? `<p><strong>Notes:</strong> ${room.notes}</p>` : ''}
                <br>
                <h6 class="fw-bold">Actions</h6>
                <div class="d-flex gap-2">
                    <select class="form-select form-select-sm" id="roomStatusChange" onchange="updateRoomStatus(${id}, this.value)">
                        <option value="">Change Status...</option>
                        <option value="available">Available</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="cleaning">Cleaning</option>
                    </select>
                </div>
            </div>
        </div>
    `);
}

function updateRoomStatus(roomId, newStatus) {
    if (!newStatus) return;
    const room = HMS.rooms.find(r => r.id === roomId);
    if (room) {
        room.status = newStatus;
        showToast(`Room ${room.roomNumber} status changed to ${newStatus}`, 'Room Updated');
        renderRooms();
    }
}

function showRoomTypeDetails(id) {
    const rt = HMS.roomTypes.find(t => t.id === id);
    if (!rt) return;
    const rooms = HMS.rooms.filter(r => r.typeId === id);
    
    showModal(`Room Category: ${rt.name}`, `
        <div class="row">
            <div class="col-md-6">
                <p><strong>Code:</strong> ${rt.code}</p>
                <p><strong>Description:</strong> ${rt.description}</p>
                <p><strong>Base Price:</strong> ${HMS.helpers.formatCurrency(rt.basePrice)}/night</p>
                <p><strong>Max Guests:</strong> ${rt.maxGuests}</p>
                <p><strong>Total Rooms:</strong> ${rooms.length}</p>
            </div>
            <div class="col-md-6">
                <h6>Amenities</h6>
                <ul>${rt.amenities.map(a => `<li>${a}</li>`).join('')}</ul>
            </div>
        </div>
    `);
}

function showAddRoomModal() {
    const typeOptions = HMS.roomTypes.map(rt => `<option value="${rt.id}">${rt.name} (${rt.code})</option>`).join('');
    showModal('Add New Room', `
        <form>
            <div class="row g-3">
                <div class="col-md-4">
                    <label class="form-label">Room Number</label>
                    <input type="text" class="form-control" placeholder="e.g. 109" required>
                </div>
                <div class="col-md-4">
                    <label class="form-label">Floor</label>
                    <input type="number" class="form-control" value="1" min="1" max="10">
                </div>
                <div class="col-md-4">
                    <label class="form-label">Room Type</label>
                    <select class="form-select">${typeOptions}</select>
                </div>
            </div>
        </form>
    `);
}

function showAddRoomTypeModal() {
    showModal('Add New Room Category', `
        <form>
            <div class="row g-3">
                <div class="col-md-4">
                    <label class="form-label">Category Name</label>
                    <input type="text" class="form-control" placeholder="e.g. Penthouse">
                </div>
                <div class="col-md-2">
                    <label class="form-label">Code</label>
                    <input type="text" class="form-control" placeholder="PH" maxlength="2">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Base Price ($)</label>
                    <input type="number" class="form-control" value="100">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Max Guests</label>
                    <input type="number" class="form-control" value="2" min="1">
                </div>
                <div class="col-12">
                    <label class="form-label">Description</label>
                    <textarea class="form-control" rows="2"></textarea>
                </div>
            </div>
        </form>
    `);
}