// ============================================
// HOTELPRO RMS - Data Layer
// ============================================

const HotelData = {
    // ============================================
    // USERS / ROLES
    // ============================================
    users: [
        { id: 1, username: 'admin', password: 'password123', name: 'John Admin', role: 'admin', email: 'admin@hotelpro.com', phone: '+1-555-0100', active: true },
        { id: 2, username: 'manager', password: 'password123', name: 'Sarah Manager', role: 'manager', email: 'manager@hotelpro.com', phone: '+1-555-0101', active: true },
        { id: 3, username: 'reception', password: 'password123', name: 'Mike Reception', role: 'receptionist', email: 'reception@hotelpro.com', phone: '+1-555-0102', active: true },
        { id: 4, username: 'cashier', password: 'password123', name: 'Lisa Cashier', role: 'cashier', email: 'cashier@hotelpro.com', phone: '+1-555-0103', active: true },
        { id: 5, username: 'housekeep', password: 'password123', name: 'Tom Housekeep', role: 'housekeeper', email: 'housekeep@hotelpro.com', phone: '+1-555-0104', active: true },
        { id: 6, username: 'restaurant', password: 'password123', name: 'Amy Restaurant', role: 'restaurant', email: 'restaurant@hotelpro.com', phone: '+1-555-0105', active: true },
        { id: 7, username: 'accountant', password: 'password123', name: 'Paul Accountant', role: 'accountant', email: 'accountant@hotelpro.com', phone: '+1-555-0106', active: true }
    ],

    roles: {
        admin: { label: 'Administrator', permissions: ['all'] },
        manager: { label: 'Manager', permissions: ['dashboard', 'reservations', 'frontdesk', 'rooms', 'guests', 'billing', 'housekeeping', 'restaurant', 'inventory', 'employees', 'accounting', 'reports', 'settings'] },
        receptionist: { label: 'Receptionist', permissions: ['dashboard', 'reservations', 'frontdesk', 'rooms', 'guests', 'billing'] },
        cashier: { label: 'Cashier', permissions: ['dashboard', 'billing', 'accounting'] },
        housekeeper: { label: 'Housekeeper', permissions: ['housekeeping', 'rooms'] },
        restaurant: { label: 'Restaurant Staff', permissions: ['restaurant', 'inventory'] },
        accountant: { label: 'Accountant', permissions: ['accounting', 'reports'] }
    },

    // ============================================
    // ROOM TYPES
    // ============================================
    roomTypes: [
        { id: 1, name: 'Standard Single', code: 'STD-S', description: 'Single bed, basic amenities', basePrice: 80, capacity: 1, amenities: ['TV', 'WiFi', 'AC'] },
        { id: 2, name: 'Standard Double', code: 'STD-D', description: 'Double bed, basic amenities', basePrice: 100, capacity: 2, amenities: ['TV', 'WiFi', 'AC'] },
        { id: 3, name: 'Deluxe Single', code: 'DLX-S', description: 'Single bed, premium amenities', basePrice: 150, capacity: 1, amenities: ['TV', 'WiFi', 'AC', 'Mini Bar', 'Room Service'] },
        { id: 4, name: 'Deluxe Double', code: 'DLX-D', description: 'Double bed, premium amenities', basePrice: 180, capacity: 2, amenities: ['TV', 'WiFi', 'AC', 'Mini Bar', 'Room Service'] },
        { id: 5, name: 'Executive Suite', code: 'EXE', description: 'Living room + bedroom', basePrice: 280, capacity: 3, amenities: ['TV', 'WiFi', 'AC', 'Mini Bar', 'Room Service', 'Jacuzzi', 'Living Area'] },
        { id: 6, name: 'Presidential Suite', code: 'PRS', description: 'Luxury suite with panoramic views', basePrice: 500, capacity: 4, amenities: ['TV', 'WiFi', 'AC', 'Mini Bar', 'Butler Service', 'Jacuzzi', 'Living Area', 'Dining Area', 'Balcony'] }
    ],

    // ============================================
    // ROOMS
    // ============================================
    rooms: [
        { id: 1, number: '101', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 2, number: '102', typeId: 1, floor: 1, status: 'occupied', notes: '' },
        { id: 3, number: '103', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 4, number: '104', typeId: 1, floor: 1, status: 'reserved', notes: '' },
        { id: 5, number: '105', typeId: 1, floor: 1, status: 'cleaning', notes: '' },
        { id: 6, number: '106', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 7, number: '107', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 8, number: '108', typeId: 1, floor: 1, status: 'maintenance', notes: 'AC repair needed' },
        { id: 9, number: '109', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 10, number: '110', typeId: 1, floor: 1, status: 'occupied', notes: '' },
        { id: 11, number: '111', typeId: 2, floor: 1, status: 'available', notes: '' },
        { id: 12, number: '112', typeId: 2, floor: 1, status: 'occupied', notes: '' },
        { id: 13, number: '113', typeId: 2, floor: 1, status: 'reserved', notes: '' },
        { id: 14, number: '114', typeId: 2, floor: 1, status: 'available', notes: '' },
        { id: 15, number: '115', typeId: 2, floor: 1, status: 'occupied', notes: '' },
        { id: 16, number: '116', typeId: 2, floor: 1, status: 'available', notes: '' },
        { id: 17, number: '117', typeId: 2, floor: 1, status: 'available', notes: '' },
        { id: 18, number: '118', typeId: 2, floor: 1, status: 'cleaning', notes: '' },
        { id: 19, number: '119', typeId: 2, floor: 1, status: 'available', notes: '' },
        { id: 20, number: '120', typeId: 2, floor: 1, status: 'occupied', notes: '' },
        { id: 21, number: '201', typeId: 3, floor: 2, status: 'available', notes: '' },
        { id: 22, number: '202', typeId: 3, floor: 2, status: 'occupied', notes: '' },
        { id: 23, number: '203', typeId: 3, floor: 2, status: 'occupied', notes: '' },
        { id: 24, number: '204', typeId: 3, floor: 2, status: 'available', notes: '' },
        { id: 25, number: '205', typeId: 3, floor: 2, status: 'reserved', notes: '' },
        { id: 26, number: '206', typeId: 3, floor: 2, status: 'available', notes: '' },
        { id: 27, number: '207', typeId: 3, floor: 2, status: 'available', notes: '' },
        { id: 28, number: '208', typeId: 3, floor: 2, status: 'occupied', notes: '' },
        { id: 29, number: '209', typeId: 4, floor: 2, status: 'available', notes: '' },
        { id: 30, number: '210', typeId: 4, floor: 2, status: 'occupied', notes: '' },
        { id: 31, number: '211', typeId: 4, floor: 2, status: 'occupied', notes: '' },
        { id: 32, number: '212', typeId: 4, floor: 2, status: 'available', notes: '' },
        { id: 33, number: '213', typeId: 4, floor: 2, status: 'reserved', notes: '' },
        { id: 34, number: '214', typeId: 4, floor: 2, status: 'available', notes: '' },
        { id: 35, number: '215', typeId: 4, floor: 2, status: 'available', notes: '' },
        { id: 36, number: '216', typeId: 4, floor: 2, status: 'cleaning', notes: '' },
        { id: 37, number: '301', typeId: 5, floor: 3, status: 'available', notes: '' },
        { id: 38, number: '302', typeId: 5, floor: 3, status: 'occupied', notes: '' },
        { id: 39, number: '303', typeId: 5, floor: 3, status: 'available', notes: '' },
        { id: 40, number: '304', typeId: 5, floor: 3, status: 'reserved', notes: '' },
        { id: 41, number: '305', typeId: 5, floor: 3, status: 'occupied', notes: '' },
        { id: 42, number: '401', typeId: 6, floor: 4, status: 'available', notes: '' },
        { id: 43, number: '402', typeId: 6, floor: 4, status: 'occupied', notes: 'VIP Guest - Mr. Johnson' },
        { id: 44, number: '403', typeId: 6, floor: 4, status: 'available', notes: '' }
    ],

    // ============================================
    // GUESTS
    // ============================================
    guests: [
        { id: 1, firstName: 'John', lastName: 'Smith', email: 'john.smith@email.com', phone: '+1-555-1001', idType: 'Passport', idNumber: 'P123456', nationality: 'USA', dob: '1985-03-15', address: '123 Main St, New York, NY', preferences: 'Non-smoking, High floor', vip: false, notes: '' },
        { id: 2, firstName: 'Emma', lastName: 'Johnson', email: 'emma.j@email.com', phone: '+1-555-1002', idType: 'Passport', idNumber: 'P789012', nationality: 'UK', dob: '1990-07-22', address: '45 Oxford St, London, UK', preferences: 'Extra pillows, Late check-out', vip: true, notes: 'VIP - Corporate account' },
        { id: 3, firstName: 'Carlos', lastName: 'Garcia', email: 'carlos.g@email.com', phone: '+1-555-1003', idType: 'National ID', idNumber: 'ID456789', nationality: 'Spain', dob: '1978-11-08', address: 'Calle Mayor 15, Madrid', preferences: 'Vegetarian breakfast', vip: false, notes: '' },
        { id: 4, firstName: 'Aisha', lastName: 'Patel', email: 'aisha.p@email.com', phone: '+1-555-1004', idType: 'Passport', idNumber: 'P345678', nationality: 'India', dob: '1992-05-30', address: '42 MG Road, Mumbai', preferences: 'No preferences', vip: false, notes: 'Allergic to feathers' },
        { id: 5, firstName: 'Robert', lastName: 'Williams', email: 'rob.w@email.com', phone: '+1-555-1005', idType: 'Drivers License', idNumber: 'DL901234', nationality: 'USA', dob: '1982-09-14', address: '789 Oak Ave, Chicago', preferences: 'Early check-in', vip: false, notes: '' },
        { id: 6, firstName: 'Yuki', lastName: 'Tanaka', email: 'yuki.t@email.com', phone: '+1-555-1006', idType: 'Passport', idNumber: 'P567890', nationality: 'Japan', dob: '1988-01-25', address: '2-3-4 Ginza, Tokyo', preferences: 'Japanese newspaper', vip: true, notes: 'Returning guest' },
        { id: 7, firstName: 'Maria', lastName: 'Silva', email: 'maria.s@email.com', phone: '+1-555-1007', idType: 'Passport', idNumber: 'P678901', nationality: 'Brazil', dob: '1995-12-03', address: 'Rua Augusta 500, Sao Paulo', preferences: 'Extra towels', vip: false, notes: '' },
        { id: 8, firstName: 'David', lastName: 'Chen', email: 'david.c@email.com', phone: '+1-555-1008', idType: 'Passport', idNumber: 'P789123', nationality: 'China', dob: '1975-06-18', address: '88 Nanjing Rd, Shanghai', preferences: 'Tea in room', vip: true, notes: 'Business partner' }
    ],

    // ============================================
    // RESERVATIONS
    // ============================================
    reservations: [
        { id: 1, guestId: 1, roomId: 2, checkIn: '2026-06-12', checkOut: '2026-06-15', adults: 1, children: 0, status: 'checked-in', totalAmount: 240, paidAmount: 240, specialRequests: '', createdAt: '2026-06-01', source: 'direct' },
        { id: 2, guestId: 2, roomId: 30, checkIn: '2026-06-10', checkOut: '2026-06-14', adults: 2, children: 0, status: 'checked-in', totalAmount: 720, paidAmount: 500, specialRequests: 'Late check-out requested', createdAt: '2026-05-20', source: 'online' },
        { id: 3, guestId: 3, roomId: 4, checkIn: '2026-06-14', checkOut: '2026-06-16', adults: 1, children: 0, status: 'reserved', totalAmount: 160, paidAmount: 80, specialRequests: 'Vegetarian breakfast', createdAt: '2026-06-05', source: 'phone' },
        { id: 4, guestId: 4, roomId: 13, checkIn: '2026-06-15', checkOut: '2026-06-18', adults: 2, children: 1, status: 'reserved', totalAmount: 300, paidAmount: 150, specialRequests: 'Extra bed for child', createdAt: '2026-06-08', source: 'direct' },
        { id: 5, guestId: 5, roomId: 10, checkIn: '2026-06-11', checkOut: '2026-06-13', adults: 1, children: 0, status: 'checked-in', totalAmount: 100, paidAmount: 100, specialRequests: '', createdAt: '2026-06-02', source: 'direct' },
        { id: 6, guestId: 6, roomId: 22, checkIn: '2026-06-13', checkOut: '2026-06-17', adults: 1, children: 0, status: 'checked-in', totalAmount: 600, paidAmount: 600, specialRequests: 'Japanese newspaper daily', createdAt: '2026-05-25', source: 'online' },
        { id: 7, guestId: 7, roomId: 25, checkIn: '2026-06-16', checkOut: '2026-06-19', adults: 2, children: 0, status: 'reserved', totalAmount: 450, paidAmount: 0, specialRequests: 'Late arrival', createdAt: '2026-06-10', source: 'email' },
        { id: 8, guestId: 8, roomId: 38, checkIn: '2026-06-10', checkOut: '2026-06-12', adults: 1, children: 0, status: 'checked-out', totalAmount: 560, paidAmount: 560, specialRequests: 'Airport pickup', createdAt: '2026-05-15', source: 'online' },
        { id: 9, guestId: 4, roomId: 12, checkIn: '2026-06-18', checkOut: '2026-06-20', adults: 2, children: 0, status: 'reserved', totalAmount: 200, paidAmount: 100, specialRequests: '', createdAt: '2026-06-09', source: 'phone' },
        { id: 10, guestId: 2, roomId: 33, checkIn: '2026-06-20', checkOut: '2026-06-23', adults: 2, children: 0, status: 'confirmed', totalAmount: 540, paidAmount: 0, specialRequests: 'Connecting rooms', createdAt: '2026-06-11', source: 'online' },
        { id: 11, guestId: 3, roomId: 40, checkIn: '2026-06-22', checkOut: '2026-06-25', adults: 1, children: 0, status: 'confirmed', totalAmount: 840, paidAmount: 840, specialRequests: '', createdAt: '2026-06-12', source: 'online' },
        { id: 12, guestId: 1, roomId: 15, checkIn: '2026-06-08', checkOut: '2026-06-10', adults: 2, children: 0, status: 'checked-out', totalAmount: 200, paidAmount: 200, specialRequests: '', createdAt: '2026-05-28', source: 'direct' }
    ],

    // ============================================
    // PAYMENTS
    // ============================================
    payments: [
        { id: 1, reservationId: 1, amount: 240, method: 'credit_card', status: 'paid', date: '2026-06-01', reference: 'CC-1001', notes: '' },
        { id: 2, reservationId: 2, amount: 500, method: 'bank_transfer', status: 'paid', date: '2026-05-20', reference: 'BT-2001', notes: 'Deposit' },
        { id: 3, reservationId: 3, amount: 80, method: 'cash', status: 'paid', date: '2026-06-05', reference: 'CS-3001', notes: '50% deposit' },
        { id: 4, reservationId: 4, amount: 150, method: 'mobile_money', status: 'paid', date: '2026-06-08', reference: 'MM-4001', notes: 'Deposit' },
        { id: 5, reservationId: 5, amount: 100, method: 'credit_card', status: 'paid', date: '2026-06-02', reference: 'CC-1002', notes: '' },
        { id: 6, reservationId: 6, amount: 600, method: 'credit_card', status: 'paid', date: '2026-05-25', reference: 'CC-1003', notes: 'Full payment' },
        { id: 7, reservationId: 8, amount: 560, method: 'credit_card', status: 'paid', date: '2026-05-15', reference: 'CC-1004', notes: 'Full payment' },
        { id: 8, reservationId: 9, amount: 100, method: 'cash', status: 'paid', date: '2026-06-09', reference: 'CS-3002', notes: 'Deposit' },
        { id: 9, reservationId: 11, amount: 840, method: 'bank_transfer', status: 'paid', date: '2026-06-12', reference: 'BT-2002', notes: 'Full payment - Corporate' },
        { id: 10, reservationId: 12, amount: 200, method: 'cash', status: 'paid', date: '2026-05-28', reference: 'CS-3003', notes: '' }
    ],

    // ============================================
    // INVOICES
    // ============================================
    invoices: [
        { id: 1, reservationId: 1, guestId: 1, roomId: 2, issueDate: '2026-06-12', total: 240, tax: 28.80, grandTotal: 268.80, status: 'paid', items: [{ description: 'Room 102 - Standard Single x 3 nights', amount: 240 }] },
        { id: 2, reservationId: 2, guestId: 2, roomId: 30, issueDate: '2026-06-10', total: 720, tax: 86.40, grandTotal: 806.40, status: 'partial', items: [{ description: 'Room 210 - Deluxe Double x 4 nights', amount: 720 }] },
        { id: 3, reservationId: 8, guestId: 8, roomId: 38, issueDate: '2026-06-10', total: 560, tax: 67.20, grandTotal: 627.20, status: 'paid', items: [{ description: 'Room 302 - Executive Suite x 2 nights', amount: 560 }] }
    ],

    // ============================================
    // HOUSEKEEPING
    // ============================================
    housekeeping: [
        { id: 1, roomId: 2, assignedTo: 'Tom Housekeep', taskType: 'Daily Cleaning', status: 'in-progress', scheduledDate: '2026-06-13', notes: '' },
        { id: 2, roomId: 5, assignedTo: 'Tom Housekeep', taskType: 'Deep Cleaning', status: 'pending', scheduledDate: '2026-06-13', notes: 'Post-checkout deep clean' },
        { id: 3, roomId: 10, assignedTo: 'Tom Housekeep', taskType: 'Daily Cleaning', status: 'in-progress', scheduledDate: '2026-06-13', notes: '' },
        { id: 4, roomId: 18, assignedTo: 'Tom Housekeep', taskType: 'Daily Cleaning', status: 'pending', scheduledDate: '2026-06-13', notes: '' },
        { id: 5, roomId: 22, assignedTo: 'Tom Housekeep', taskType: 'Daily Cleaning', status: 'completed', scheduledDate: '2026-06-13', notes: 'Guest requested extra towels' },
        { id: 6, roomId: 30, assignedTo: 'Tom Housekeep', taskType: 'Evening Turn-down', status: 'pending', scheduledDate: '2026-06-13', notes: '' },
        { id: 7, roomId: 36, assignedTo: 'Tom Housekeep', taskType: 'Daily Cleaning', status: 'pending', scheduledDate: '2026-06-13', notes: '' },
        { id: 8, roomId: 8, assignedTo: 'Tom Housekeep', taskType: 'Maintenance Check', status: 'pending', scheduledDate: '2026-06-13', notes: 'AC repair follow-up' },
        { id: 9, roomId: 38, assignedTo: 'Tom Housekeep', taskType: 'Deep Cleaning', status: 'completed', scheduledDate: '2026-06-13', notes: 'Preparing for next guest' },
        { id: 10, roomId: 43, assignedTo: 'Tom Housekeep', taskType: 'Daily Cleaning', status: 'completed', scheduledDate: '2026-06-13', notes: 'VIP room' }
    ],

    // ============================================
    // EMPLOYEES
    // ============================================
    employees: [
        { id: 1, name: 'Tom Housekeep', department: 'Housekeeping', position: 'Housekeeper', email: 'tom.h@hotelpro.com', phone: '+1-555-2001', salary: 28000, hireDate: '2023-03-01', shift: 'Morning', status: 'active' },
        { id: 2, name: 'Sarah Manager', department: 'Management', position: 'General Manager', email: 'sarah.m@hotelpro.com', phone: '+1-555-2002', salary: 65000, hireDate: '2022-01-15', shift: 'Morning', status: 'active' },
        { id: 3, name: 'Mike Reception', department: 'Front Desk', position: 'Senior Receptionist', email: 'mike.r@hotelpro.com', phone: '+1-555-2003', salary: 32000, hireDate: '2023-06-01', shift: 'Rotating', status: 'active' },
        { id: 4, name: 'Lisa Cashier', department: 'Finance', position: 'Cashier', email: 'lisa.c@hotelpro.com', phone: '+1-555-2004', salary: 30000, hireDate: '2023-09-01', shift: 'Morning', status: 'active' },
        { id: 5, name: 'Amy Restaurant', department: 'F&B', position: 'Restaurant Manager', email: 'amy.r@hotelpro.com', phone: '+1-555-2005', salary: 38000, hireDate: '2023-04-15', shift: 'Evening', status: 'active' },
        { id: 6, name: 'Paul Accountant', department: 'Finance', position: 'Accountant', email: 'paul.a@hotelpro.com', phone: '+1-555-2006', salary: 45000, hireDate: '2022-11-01', shift: 'Morning', status: 'active' },
        { id: 7, name: 'Anna Bell', department: 'Housekeeping', position: 'Housekeeping Supervisor', email: 'anna.b@hotelpro.com', phone: '+1-555-2007', salary: 35000, hireDate: '2023-02-01', shift: 'Morning', status: 'active' },
        { id: 8, name: 'James Cook', department: 'F&B', position: 'Chef', email: 'james.c@hotelpro.com', phone: '+1-555-2008', salary: 42000, hireDate: '2023-07-01', shift: 'Morning', status: 'active' }
    ],

    // ============================================
    // INVENTORY
    // ============================================
    inventory: [
        { id: 1, name: 'Toilet Paper Rolls', category: 'Bathroom Supplies', quantity: 500, minStock: 100, unit: 'rolls', price: 1.5, supplierId: 1 },
        { id: 2, name: 'Hand Soap', category: 'Bathroom Supplies', quantity: 200, minStock: 50, unit: 'bottles', price: 3.0, supplierId: 1 },
        { id: 3, name: 'Shampoo', category: 'Bathroom Supplies', quantity: 150, minStock: 40, unit: 'bottles', price: 4.5, supplierId: 1 },
        { id: 4, name: 'White Towels', category: 'Linen', quantity: 300, minStock: 80, unit: 'pieces', price: 12.0, supplierId: 2 },
        { id: 5, name: 'Bath Towels', category: 'Linen', quantity: 250, minStock: 60, unit: 'pieces', price: 15.0, supplierId: 2 },
        { id: 6, name: 'Bed Sheets - Single', category: 'Linen', quantity: 100, minStock: 30, unit: 'sets', price: 25.0, supplierId: 2 },
        { id: 7, name: 'Bed Sheets - Double', category: 'Linen', quantity: 80, minStock: 20, unit: 'sets', price: 30.0, supplierId: 2 },
        { id: 8, name: 'Pillows', category: 'Linen', quantity: 60, minStock: 15, unit: 'pieces', price: 20.0, supplierId: 2 },
        { id: 9, name: 'Coffee Packets', category: 'Mini Bar', quantity: 400, minStock: 100, unit: 'packets', price: 1.0, supplierId: 3 },
        { id: 10, name: 'Tea Bags', category: 'Mini Bar', quantity: 300, minStock: 80, unit: 'boxes', price: 5.0, supplierId: 3 },
        { id: 11, name: 'Water Bottles', category: 'Mini Bar', quantity: 500, minStock: 150, unit: 'bottles', price: 2.0, supplierId: 3 },
        { id: 12, name: 'Cleaning Spray', category: 'Cleaning Supplies', quantity: 40, minStock: 10, unit: 'bottles', price: 5.0, supplierId: 1 },
        { id: 13, name: 'Trash Bags', category: 'Cleaning Supplies', quantity: 600, minStock: 100, unit: 'rolls', price: 0.8, supplierId: 1 },
        { id: 14, name: 'Wine - Red', category: 'Mini Bar', quantity: 30, minStock: 10, unit: 'bottles', price: 25.0, supplierId: 3 },
        { id: 15, name: 'Wine - White', category: 'Mini Bar', quantity: 25, minStock: 10, unit: 'bottles', price: 22.0, supplierId: 3 }
    ],

    // ============================================
    // SUPPLIERS
    // ============================================
    suppliers: [
        { id: 1, name: 'Hotel Supplies Co.', contact: 'Mark S.', phone: '+1-555-3001', email: 'mark@hotelsupplies.com', category: 'General Supplies', address: '100 Industrial Blvd' },
        { id: 2, name: 'Linen World', contact: 'Lisa W.', phone: '+1-555-3002', email: 'lisa@linenworld.com', category: 'Linen', address: '50 Textile Ave' },
        { id: 3, name: 'Gourmet Foods Inc.', contact: 'Peter G.', phone: '+1-555-3003', email: 'peter@gourmetfoods.com', category: 'Food & Beverage', address: '200 Market St' }
    ],

    // ============================================
    // RESTAURANT - MENU
    // ============================================
    menuCategories: [
        { id: 1, name: 'Breakfast', icon: 'sunrise' },
        { id: 2, name: 'Main Courses', icon: 'cup-hot' },
        { id: 3, name: 'Beverages', icon: 'cup-straw' },
        { id: 4, name: 'Desserts', icon: 'cake' },
        { id: 5, name: 'Snacks', icon: 'basket' }
    ],

    menuItems: [
        { id: 1, name: 'Continental Breakfast', categoryId: 1, price: 12.00, description: 'Toast, eggs, bacon, coffee', available: true },
        { id: 2, name: 'Full English Breakfast', categoryId: 1, price: 18.00, description: 'Eggs, sausage, bacon, beans, toast, tea', available: true },
        { id: 3, name: 'Pancakes', categoryId: 1, price: 14.00, description: 'With maple syrup and fresh fruit', available: true },
        { id: 4, name: 'Grilled Chicken', categoryId: 2, price: 22.00, description: 'Served with vegetables and rice', available: true },
        { id: 5, name: 'Beef Steak', categoryId: 2, price: 35.00, description: '300g ribeye with fries and salad', available: true },
        { id: 6, name: 'Grilled Salmon', categoryId: 2, price: 28.00, description: 'With lemon butter sauce and asparagus', available: true },
        { id: 7, name: 'Vegetable Pasta', categoryId: 2, price: 18.00, description: 'Penne with seasonal vegetables', available: true },
        { id: 8, name: 'Club Sandwich', categoryId: 2, price: 15.00, description: 'Triple-decker with fries', available: true },
        { id: 9, name: 'Coffee', categoryId: 3, price: 4.00, description: 'Freshly brewed', available: true },
        { id: 10, name: 'Tea', categoryId: 3, price: 3.50, description: 'Selection of premium teas', available: true },
        { id: 11, name: 'Orange Juice', categoryId: 3, price: 5.00, description: 'Freshly squeezed', available: true },
        { id: 12, name: 'Mineral Water', categoryId: 3, price: 3.00, description: '500ml bottle', available: true },
        { id: 13, name: 'Chocolate Cake', categoryId: 4, price: 8.00, description: 'With vanilla ice cream', available: true },
        { id: 14, name: 'Fruit Salad', categoryId: 4, price: 7.00, description: 'Seasonal fresh fruits', available: true },
        { id: 15, name: 'French Fries', categoryId: 5, price: 6.00, description: 'Crispy golden fries', available: true },
        { id: 16, name: 'Mixed Nuts', categoryId: 5, price: 5.00, description: 'Roasted and salted', available: true }
    ],

    // ============================================
    // RESTAURANT ORDERS
    // ============================================
    restaurantOrders: [
        { id: 1, roomId: '102', guestName: 'John Smith', items: [{ menuItemId: 2, qty: 1, price: 18 }, { menuItemId: 9, qty: 2, price: 4 }], total: 26, status: 'delivered', type: 'room_service', date: '2026-06-13', time: '08:30' },
        { id: 2, roomId: '210', guestName: 'Emma Johnson', items: [{ menuItemId: 5, qty: 1, price: 35 }, { menuItemId: 14, qty: 1, price: 7 }, { menuItemId: 11, qty: 1, price: 5 }], total: 47, status: 'preparing', type: 'dine_in', date: '2026-06-13', time: '12:15' },
        { id: 3, roomId: '202', guestName: 'Yuki Tanaka', items: [{ menuItemId: 4, qty: 1, price: 22 }, { menuItemId: 12, qty: 1, price: 3 }], total: 25, status: 'pending', type: 'room_service', date: '2026-06-13', time: '13:00' },
        { id: 4, roomId: '110', guestName: 'Robert Williams', items: [{ menuItemId: 8, qty: 1, price: 15 }, { menuItemId: 15, qty: 1, price: 6 }, { menuItemId: 10, qty: 1, price: 3.5 }], total: 24.5, status: 'delivered', type: 'room_service', date: '2026-06-13', time: '19:30' },
        { id: 5, roomId: '302', guestName: 'David Chen', items: [{ menuItemId: 6, qty: 1, price: 28 }, { menuItemId: 13, qty: 1, price: 8 }, { menuItemId: 11, qty: 1, price: 5 }], total: 41, status: 'preparing', type: 'dine_in', date: '2026-06-13', time: '20:00' }
    ],

    // ============================================
    // EXPENSES
    // ============================================
    expenses: [
        { id: 1, category: 'Utilities', description: 'Electricity Bill - May', amount: 4500, date: '2026-06-05', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 2, category: 'Utilities', description: 'Water Bill - May', amount: 1200, date: '2026-06-05', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 3, category: 'Supplies', description: 'Linen Purchase - Towels', amount: 3000, date: '2026-06-08', paymentMethod: 'Credit Card', status: 'paid' },
        { id: 4, category: 'Salaries', description: 'Staff Salaries - June', amount: 35000, date: '2026-06-01', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 5, category: 'Maintenance', description: 'AC Repair - Room 108', amount: 350, date: '2026-06-10', paymentMethod: 'Cash', status: 'paid' },
        { id: 6, category: 'Marketing', description: 'Google Ads - June', amount: 1000, date: '2026-06-02', paymentMethod: 'Credit Card', status: 'paid' },
        { id: 7, category: 'Supplies', description: 'Mini Bar Restock', amount: 2500, date: '2026-06-12', paymentMethod: 'Credit Card', status: 'pending' },
        { id: 8, category: 'Utilities', description: 'Internet Service', amount: 800, date: '2026-06-03', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 9, category: 'Maintenance', description: 'Pool Cleaning Service', amount: 600, date: '2026-06-11', paymentMethod: 'Cash', status: 'paid' },
        { id: 10, category: 'Food & Beverage', description: 'Restaurant Supplies', amount: 4500, date: '2026-06-10', paymentMethod: 'Credit Card', status: 'pending' }
    ],

    // ============================================
    // NOTIFICATIONS
    // ============================================
    notifications: [
        { id: 1, type: 'checkout', message: 'Room 102 - John Smith checking out today', time: '2026-06-13 10:00', read: false, priority: 'high' },
        { id: 2, type: 'checkin', message: 'Room 104 - Carlos Garcia arriving today', time: '2026-06-13 09:30', read: false, priority: 'high' },
        { id: 3, type: 'housekeeping', message: 'Room 108 - Maintenance completed', time: '2026-06-13 08:15', read: false, priority: 'normal' },
        { id: 4, type: 'payment', message: 'Payment received: Room 302 - $840', time: '2026-06-12 14:00', read: false, priority: 'normal' },
        { id: 5, type: 'inventory', message: 'Low stock alert: Cleaning Spray (40 units)', time: '2026-06-12 11:30', read: false, priority: 'low' },
        { id: 6, type: 'restaurant', message: 'New order from Room 202', time: '2026-06-13 13:05', read: false, priority: 'normal' },
        { id: 7, type: 'reservation', message: 'New booking: Room 214 - June 20-23', time: '2026-06-12 16:45', read: false, priority: 'normal' }
    ],

    // ============================================
    // MODULE SETTINGS
    // ============================================
    moduleSettings: {
        housekeeping: true,
        restaurant: true,
        inventory: true,
        employees: true,
        onlineBooking: true,
        notifications: true,
        loyalty: false,
        multiBranch: false
    },

    // ============================================
    // HOTEL SETTINGS
    // ============================================
    hotelSettings: {
        name: 'HotelPro Grand',
        address: '123 Luxury Avenue, Downtown City',
        phone: '+1-555-0000',
        email: 'info@hotelprogrand.com',
        website: 'www.hotelprogrand.com',
        taxRate: 12,
        currency: 'USD',
        checkInTime: '14:00',
        checkOutTime: '11:00',
        logo: ''
    }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

HotelData.getRoomType = function(typeId) {
    return this.roomTypes.find(t => t.id === typeId);
};

HotelData.getRoomDetails = function(roomId) {
    const room = this.rooms.find(r => r.id === roomId);
    if (!room) return null;
    const type = this.getRoomType(room.typeId);
    return { ...room, typeName: type ? type.name : 'Unknown', basePrice: type ? type.basePrice : 0 };
};

HotelData.getGuestName = function(guestId) {
    const g = this.guests.find(g => g.id === guestId);
    return g ? `${g.firstName} ${g.lastName}` : 'Unknown';
};

HotelData.getReservationDetails = function(resId) {
    const res = this.reservations.find(r => r.id === resId);
    if (!res) return null;
    return {
        ...res,
        guestName: this.getGuestName(res.guestId),
        room: this.getRoomDetails(res.roomId)
    };
};

HotelData.getDailyStats = function() {
    const totalRooms = this.rooms.length;
    const occupied = this.rooms.filter(r => r.status === 'occupied').length;
    const available = this.rooms.filter(r => r.status === 'available').length;
    const reserved = this.rooms.filter(r => r.status === 'reserved').length;
    const maintenance = this.rooms.filter(r => r.status === 'maintenance').length;
    const cleaning = this.rooms.filter(r => r.status === 'cleaning').length;
    const todayCheckins = this.reservations.filter(r => r.checkIn === '2026-06-13' && (r.status === 'reserved' || r.status === 'confirmed')).length;
    const todayCheckouts = this.reservations.filter(r => r.checkOut === '2026-06-13' && r.status === 'checked-in').length;
    const totalRevenue = this.payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
    const pendingPayments = this.reservations.filter(r => r.paidAmount < r.totalAmount).reduce((sum, r) => sum + (r.totalAmount - r.paidAmount), 0);
    return {
        occupancyRate: Math.round((occupied / totalRooms) * 100),
        occupied, available, reserved, maintenance, cleaning, totalRooms,
        todayCheckins, todayCheckouts, totalRevenue, pendingPayments
    };
};

HotelData.generateId = function(array) {
    if (array.length === 0) return 1;
    return Math.max(...array.map(item => item.id)) + 1;
};

HotelData.getToday = function() {
    return new Date().toISOString().split('T')[0];
};

HotelData.formatCurrency = function(amount) {
    return '$' + parseFloat(amount).toFixed(2);
};

HotelData.searchGuests = function(query) {
    const q = query.toLowerCase();
    return this.guests.filter(g =>
        g.firstName.toLowerCase().includes(q) ||
        g.lastName.toLowerCase().includes(q) ||
        g.email.toLowerCase().includes(q) ||
        g.phone.includes(q) ||
        g.idNumber.toLowerCase().includes(q)
    );
};

HotelData.getStatusCounts = function() {
    const counts = { available: 0, occupied: 0, reserved: 0, maintenance: 0, cleaning: 0 };
    this.rooms.forEach(r => { if (counts[r.status] !== undefined) counts[r.status]++; });
    return counts;
};