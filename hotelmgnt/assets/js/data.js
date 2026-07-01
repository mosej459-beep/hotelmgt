// SmartStay HMS - Data Layer
// Contains all mock data for the Hotel Management System

const HMS = {
    // ==================== CONFIGURATION ====================
    config: {
        hotelName: 'SmartStay Grand Hotel',
        hotelAddress: '123 Luxury Avenue, Downtown, City',
        hotelPhone: '+1 (555) 123-4567',
        hotelEmail: 'info@smartstaygrand.com',
        currency: 'USD',
        taxRate: 0.10, // 10%
        checkInTime: '14:00',
        checkOutTime: '11:00'
    },

    // ==================== USERS & ROLES ====================
    roles: [
        { id: 1, name: 'Administrator', permissions: ['all'] },
        { id: 2, name: 'Manager', permissions: ['reports', 'supervision', 'reservations', 'guests', 'billing', 'housekeeping', 'inventory', 'employees'] },
        { id: 3, name: 'Receptionist', permissions: ['reservations', 'guests', 'frontdesk', 'rooms_read'] },
        { id: 4, name: 'Cashier', permissions: ['billing', 'payments', 'invoices'] },
        { id: 5, name: 'Housekeeper', permissions: ['housekeeping', 'inventory_read'] },
        { id: 6, name: 'Restaurant Staff', permissions: ['restaurant', 'pos'] },
        { id: 7, name: 'Accountant', permissions: ['accounting', 'reports', 'financial'] }
    ],

    users: [
        { id: 1, username: 'admin', password: 'admin', name: 'John Administrator', email: 'admin@smartstay.com', role: 'Administrator', phone: '+1-555-0001', active: true },
        { id: 2, username: 'manager', password: 'admin', name: 'Sarah Manager', email: 'manager@smartstay.com', role: 'Manager', phone: '+1-555-0002', active: true },
        { id: 3, username: 'reception', password: 'admin', name: 'Mike Reception', email: 'reception@smartstay.com', role: 'Receptionist', phone: '+1-555-0003', active: true },
        { id: 4, username: 'cashier', password: 'admin', name: 'Emma Cashier', email: 'cashier@smartstay.com', role: 'Cashier', phone: '+1-555-0004', active: true },
        { id: 5, username: 'housekeeper', password: 'admin', name: 'David House', email: 'house@smartstay.com', role: 'Housekeeper', phone: '+1-555-0005', active: true },
        { id: 6, username: 'restaurant', password: 'admin', name: 'Lisa Chef', email: 'restaurant@smartstay.com', role: 'Restaurant Staff', phone: '+1-555-0006', active: true },
        { id: 7, username: 'accountant', password: 'admin', name: 'Robert Books', email: 'accountant@smartstay.com', role: 'Accountant', phone: '+1-555-0007', active: true }
    ],

    // ==================== ROOM TYPES & ROOMS ====================
    roomTypes: [
        { id: 1, name: 'Standard Single', code: 'SS', description: 'Single bed room with basic amenities', basePrice: 80, maxGuests: 1, amenities: ['WiFi', 'TV', 'Air Conditioning', 'Work Desk'] },
        { id: 2, name: 'Standard Double', code: 'SD', description: 'Double bed room with basic amenities', basePrice: 100, maxGuests: 2, amenities: ['WiFi', 'TV', 'Air Conditioning', 'Work Desk', 'Mini Fridge'] },
        { id: 3, name: 'Deluxe Single', code: 'DS', description: 'Premium single room with upgraded amenities', basePrice: 130, maxGuests: 1, amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Safe', 'Work Desk', 'City View'] },
        { id: 4, name: 'Deluxe Double', code: 'DD', description: 'Premium double room with upgraded amenities', basePrice: 160, maxGuests: 2, amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Safe', 'Work Desk', 'City View', 'Bathtub'] },
        { id: 5, name: 'Junior Suite', code: 'JS', description: 'Spacious suite with separate sitting area', basePrice: 220, maxGuests: 3, amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Safe', 'Living Area', 'City View', 'Bathtub', 'Coffee Machine'] },
        { id: 6, name: 'Executive Suite', code: 'ES', description: 'Luxury suite with premium furnishings', basePrice: 350, maxGuests: 4, amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Full Bar', 'Safe', 'Living Room', 'Panoramic View', 'Jacuzzi', 'Coffee Machine', 'Butler Service'] },
        { id: 7, name: 'Presidential Suite', code: 'PS', description: 'Ultimate luxury with panoramic views', basePrice: 600, maxGuests: 6, amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Full Bar', 'Safe', 'Living Room', 'Dining Room', 'Panoramic View', 'Jacuzzi', 'Coffee Machine', 'Butler Service', 'Private Terrace'] }
    ],

    rooms: [
        // Floor 1 - Standard Singles (101-108)
        { id: 1, roomNumber: '101', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 2, roomNumber: '102', typeId: 1, floor: 1, status: 'occupied', notes: 'Check-out today' },
        { id: 3, roomNumber: '103', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 4, roomNumber: '104', typeId: 1, floor: 1, status: 'cleaning', notes: 'Deep cleaning' },
        { id: 5, roomNumber: '105', typeId: 1, floor: 1, status: 'reserved', notes: 'Arriving today' },
        { id: 6, roomNumber: '106', typeId: 1, floor: 1, status: 'available', notes: '' },
        { id: 7, roomNumber: '107', typeId: 1, floor: 1, status: 'maintenance', notes: 'AC repair needed' },
        { id: 8, roomNumber: '108', typeId: 1, floor: 1, status: 'available', notes: '' },
        // Floor 2 - Standard Doubles (201-208)
        { id: 9, roomNumber: '201', typeId: 2, floor: 2, status: 'occupied', notes: '' },
        { id: 10, roomNumber: '202', typeId: 2, floor: 2, status: 'occupied', notes: 'VIP guest' },
        { id: 11, roomNumber: '203', typeId: 2, floor: 2, status: 'available', notes: '' },
        { id: 12, roomNumber: '204', typeId: 2, floor: 2, status: 'available', notes: '' },
        { id: 13, roomNumber: '205', typeId: 2, floor: 2, status: 'reserved', notes: 'Group booking' },
        { id: 14, roomNumber: '206', typeId: 2, floor: 2, status: 'occupied', notes: '' },
        { id: 15, roomNumber: '207', typeId: 2, floor: 2, status: 'available', notes: '' },
        { id: 16, roomNumber: '208', typeId: 2, floor: 2, status: 'cleaning', notes: '' },
        // Floor 3 - Deluxe Singles (301-306)
        { id: 17, roomNumber: '301', typeId: 3, floor: 3, status: 'occupied', notes: 'Extended stay' },
        { id: 18, roomNumber: '302', typeId: 3, floor: 3, status: 'available', notes: '' },
        { id: 19, roomNumber: '303', typeId: 3, floor: 3, status: 'occupied', notes: '' },
        { id: 20, roomNumber: '304', typeId: 3, floor: 3, status: 'available', notes: '' },
        { id: 21, roomNumber: '305', typeId: 3, floor: 3, status: 'reserved', notes: 'Honeymoon guest' },
        { id: 22, roomNumber: '306', typeId: 3, floor: 3, status: 'available', notes: '' },
        // Floor 4 - Deluxe Doubles (401-406)
        { id: 23, roomNumber: '401', typeId: 4, floor: 4, status: 'occupied', notes: '' },
        { id: 24, roomNumber: '402', typeId: 4, floor: 4, status: 'occupied', notes: '' },
        { id: 25, roomNumber: '403', typeId: 4, floor: 4, status: 'available', notes: '' },
        { id: 26, roomNumber: '404', typeId: 4, floor: 4, status: 'reserved', notes: '' },
        { id: 27, roomNumber: '405', typeId: 4, floor: 4, status: 'occupied', notes: 'Corporate guest' },
        { id: 28, roomNumber: '406', typeId: 4, floor: 4, status: 'available', notes: '' },
        // Floor 5 - Junior Suites (501-504)
        { id: 29, roomNumber: '501', typeId: 5, floor: 5, status: 'available', notes: '' },
        { id: 30, roomNumber: '502', typeId: 5, floor: 5, status: 'occupied', notes: 'VIP guest' },
        { id: 31, roomNumber: '503', typeId: 5, floor: 5, status: 'occupied', notes: '' },
        { id: 32, roomNumber: '504', typeId: 5, floor: 5, status: 'available', notes: '' },
        // Floor 6 - Executive Suites (601-603)
        { id: 33, roomNumber: '601', typeId: 6, floor: 6, status: 'occupied', notes: 'CEO - Tech Corp' },
        { id: 34, roomNumber: '602', typeId: 6, floor: 6, status: 'available', notes: '' },
        { id: 35, roomNumber: '603', typeId: 6, floor: 6, status: 'reserved', notes: 'Diplomatic visit' },
        // Floor 7 - Presidential Suite (701)
        { id: 36, roomNumber: '701', typeId: 7, floor: 7, status: 'available', notes: 'Minimum 2 nights' }
    ],

    // ==================== GUESTS ====================
    guests: [
        { id: 1, firstName: 'James', lastName: 'Wilson', email: 'jwilson@email.com', phone: '+1-555-1001', nationality: 'USA', idType: 'Passport', idNumber: 'P123456789', address: '123 Main St, New York, NY', dateOfBirth: '1985-06-15', preferences: 'Non-smoking, Extra pillows', isLoyaltyMember: true, loyaltyPoints: 1250, totalVisits: 12, notes: 'Prefers top floor rooms' },
        { id: 2, firstName: 'Maria', lastName: 'Garcia', email: 'mgarcia@email.com', phone: '+1-555-1002', nationality: 'Spain', idType: 'Passport', idNumber: 'P987654321', address: 'Calle Mayor 45, Madrid', dateOfBirth: '1990-11-22', preferences: 'Vegetarian meal, Late check-out', isLoyaltyMember: true, loyaltyPoints: 850, totalVisits: 8, notes: 'Allergic to peanuts' },
        { id: 3, firstName: 'Robert', lastName: 'Chen', email: 'rchen@email.com', phone: '+1-555-1003', nationality: 'China', idType: 'Passport', idNumber: 'P456789123', address: '456 Beijing Rd, Shanghai', dateOfBirth: '1978-03-08', preferences: 'Chinese newspaper, Green tea in room', isLoyaltyMember: true, loyaltyPoints: 2100, totalVisits: 20, notes: 'Business traveler, needs work desk' },
        { id: 4, firstName: 'Sarah', lastName: 'Johnson', email: 'sjohnson@email.com', phone: '+1-555-1004', nationality: 'UK', idType: 'Passport', idNumber: 'P789123456', address: '78 Baker St, London', dateOfBirth: '1995-08-30', preferences: 'Extra towels, Mini bar stocked', isLoyaltyMember: false, loyaltyPoints: 0, totalVisits: 2, notes: '' },
        { id: 5, firstName: 'Ahmed', lastName: 'Al-Rashid', email: 'arashid@email.com', phone: '+1-555-1005', nationality: 'UAE', idType: 'Passport', idNumber: 'P321654987', address: 'Dubai Marina, Dubai', dateOfBirth: '1982-01-15', preferences: 'Suite upgrade, Private driver', isLoyaltyMember: true, loyaltyPoints: 3200, totalVisits: 25, notes: 'High-profile guest, VIP treatment required' },
        { id: 6, firstName: 'Emily', lastName: 'Brown', email: 'ebrown@email.com', phone: '+1-555-1006', nationality: 'Australia', idType: 'Drivers License', idNumber: 'DL-AUS-4455', address: '22 Beach Rd, Sydney', dateOfBirth: '1992-12-05', preferences: 'Ocean view room, Early check-in', isLoyaltyMember: false, loyaltyPoints: 0, totalVisits: 1, notes: '' },
        { id: 7, firstName: 'Kenji', lastName: 'Tanaka', email: 'ktanaka@email.com', phone: '+1-555-1007', nationality: 'Japan', idType: 'Passport', idNumber: 'P654321987', address: '1-2-3 Ginza, Tokyo', dateOfBirth: '1988-07-20', preferences: 'Japanese breakfast, Tatami room', isLoyaltyMember: true, loyaltyPoints: 1750, totalVisits: 15, notes: 'Prefers quiet rooms' },
        { id: 8, firstName: 'Olga', lastName: 'Petrova', email: 'opetrova@email.com', phone: '+1-555-1008', nationality: 'Russia', idType: 'Passport', idNumber: 'P147258369', address: '10 Tverskaya St, Moscow', dateOfBirth: '1975-09-14', preferences: 'Spa services, Room service', isLoyaltyMember: false, loyaltyPoints: 0, totalVisits: 3, notes: '' }
    ],

    // ==================== RESERVATIONS ====================
    reservations: [
        { id: 1001, guestId: 1, roomId: 2, typeId: 2, checkIn: '2026-06-12', checkOut: '2026-06-15', status: 'checked_in', adults: 2, children: 0, totalAmount: 300.00, paidAmount: 150.00, source: 'direct', specialRequests: 'Extra pillows', createdAt: '2026-05-20', createdBy: 3 },
        { id: 1002, guestId: 3, roomId: 17, typeId: 3, checkIn: '2026-06-10', checkOut: '2026-06-20', status: 'checked_in', adults: 1, children: 0, totalAmount: 1300.00, paidAmount: 650.00, source: 'online', specialRequests: 'Work desk setup, Green tea daily', createdAt: '2026-05-15', createdBy: 3 },
        { id: 1003, guestId: 5, roomId: 30, typeId: 5, checkIn: '2026-06-11', checkOut: '2026-06-14', status: 'checked_in', adults: 2, children: 0, totalAmount: 660.00, paidAmount: 660.00, source: 'direct', specialRequests: 'VIP treatment, Airport pickup', createdAt: '2026-05-25', createdBy: 1 },
        { id: 1004, guestId: 2, roomId: 9, typeId: 2, checkIn: '2026-06-10', checkOut: '2026-06-16', status: 'checked_in', adults: 1, children: 1, totalAmount: 600.00, paidAmount: 300.00, source: 'phone', specialRequests: 'Vegetarian meals, Crib for baby', createdAt: '2026-05-22', createdBy: 3 },
        { id: 1005, guestId: 7, roomId: 33, typeId: 6, checkIn: '2026-06-13', checkOut: '2026-06-18', status: 'checked_in', adults: 1, children: 0, totalAmount: 1750.00, paidAmount: 1000.00, source: 'online', specialRequests: 'Japanese breakfast daily', createdAt: '2026-06-01', createdBy: 2 },
        { id: 1006, guestId: 4, roomId: 5, typeId: 1, checkIn: '2026-06-13', checkOut: '2026-06-15', status: 'confirmed', adults: 1, children: 0, totalAmount: 160.00, paidAmount: 80.00, source: 'direct', specialRequests: '', createdAt: '2026-06-10', createdBy: 3 },
        { id: 1007, guestId: 6, roomId: 13, typeId: 2, checkIn: '2026-06-14', checkOut: '2026-06-17', status: 'confirmed', adults: 2, children: 0, totalAmount: 300.00, paidAmount: 0.00, source: 'online', specialRequests: 'Ocean view requested', createdAt: '2026-06-08', createdBy: 3 },
        { id: 1008, guestId: 8, roomId: 21, typeId: 3, checkIn: '2026-06-15', checkOut: '2026-06-19', status: 'confirmed', adults: 1, children: 0, totalAmount: 520.00, paidAmount: 200.00, source: 'phone', specialRequests: 'Spa appointment needed', createdAt: '2026-06-05', createdBy: 3 },
        { id: 1009, guestId: 1, roomId: 26, typeId: 4, checkIn: '2026-06-16', checkOut: '2026-06-18', status: 'confirmed', adults: 2, children: 0, totalAmount: 320.00, paidAmount: 0.00, source: 'direct', specialRequests: '', createdAt: '2026-06-12', createdBy: 3 },
        { id: 1010, guestId: 3, roomId: 35, typeId: 6, checkIn: '2026-06-20', checkOut: '2026-06-25', status: 'confirmed', adults: 2, children: 0, totalAmount: 1750.00, paidAmount: 500.00, source: 'online', specialRequests: 'Diplomatic visit - security clearance', createdAt: '2026-06-11', createdBy: 2 },
        { id: 1011, guestId: 2, roomId: null, typeId: 2, checkIn: '2026-06-22', checkOut: '2026-06-24', status: 'pending', adults: 1, children: 0, totalAmount: 200.00, paidAmount: 0.00, source: 'online', specialRequests: '', createdAt: '2026-06-13', createdBy: 3 },
        { id: 1012, guestId: 5, roomId: null, typeId: 7, checkIn: '2026-06-25', checkOut: '2026-06-28', status: 'pending', adults: 4, children: 0, totalAmount: 1800.00, paidAmount: 0.00, source: 'phone', specialRequests: 'Butler service required', createdAt: '2026-06-13', createdBy: 3 }
    ],

    // ==================== PAYMENTS ====================
    payments: [
        { id: 2001, reservationId: 1001, guestId: 1, amount: 150.00, method: 'Credit Card', status: 'completed', reference: 'CC-20260601-001', date: '2026-06-01', notes: 'Visa ending in 4242' },
        { id: 2002, reservationId: 1002, guestId: 3, amount: 650.00, method: 'Bank Transfer', status: 'completed', reference: 'BT-20260520-001', date: '2026-05-20', notes: 'Corporate account payment' },
        { id: 2003, reservationId: 1003, guestId: 5, amount: 660.00, method: 'Cash', status: 'completed', reference: 'CS-20260601-001', date: '2026-06-01', notes: 'Full payment at booking' },
        { id: 2004, reservationId: 1004, guestId: 2, amount: 300.00, method: 'Mobile Money', status: 'completed', reference: 'MM-20260522-001', date: '2026-05-22', notes: 'Partial payment' },
        { id: 2005, reservationId: 1005, guestId: 7, amount: 1000.00, method: 'Credit Card', status: 'completed', reference: 'CC-20260605-001', date: '2026-06-05', notes: 'Amex - Corporate card' },
        { id: 2006, reservationId: 1006, guestId: 4, amount: 80.00, method: 'Cash', status: 'completed', reference: 'CS-20260610-001', date: '2026-06-10', notes: 'Deposit paid' },
        { id: 2007, reservationId: 1008, guestId: 8, amount: 200.00, method: 'Credit Card', status: 'completed', reference: 'CC-20260608-001', date: '2026-06-08', notes: 'Partial deposit' },
        { id: 2008, reservationId: 1010, guestId: 3, amount: 500.00, method: 'Bank Transfer', status: 'completed', reference: 'BT-20260612-001', date: '2026-06-12', notes: 'Reservation deposit' },
        // Today's payments
        { id: 2009, reservationId: 1001, guestId: 1, amount: 150.00, method: 'Credit Card', status: 'pending', reference: 'Pending', date: new Date().toISOString().split('T')[0], notes: 'Balance payment' }
    ],

    // ==================== INVOICES ====================
    invoices: [
        { id: 3001, reservationId: 1001, guestId: 1, issueDate: '2026-06-12', dueDate: '2026-06-15', amount: 300.00, paidAmount: 150.00, status: 'partial', items: [{ description: 'Standard Double - 3 nights', amount: 300.00 }] },
        { id: 3002, reservationId: 1002, guestId: 3, issueDate: '2026-06-10', dueDate: '2026-06-20', amount: 1300.00, paidAmount: 650.00, status: 'partial', items: [{ description: 'Deluxe Single - 10 nights', amount: 1300.00 }] },
        { id: 3003, reservationId: 1003, guestId: 5, issueDate: '2026-06-11', dueDate: '2026-06-14', amount: 660.00, paidAmount: 660.00, status: 'paid', items: [{ description: 'Junior Suite - 3 nights', amount: 660.00 }] },
        { id: 3004, reservationId: 1005, guestId: 7, issueDate: '2026-06-13', dueDate: '2026-06-18', amount: 1750.00, paidAmount: 1000.00, status: 'partial', items: [{ description: 'Executive Suite - 5 nights', amount: 1750.00 }] }
    ],

    // ==================== HOUSEKEEPING ====================
    housekeepingTasks: [
        { id: 4001, roomId: 4, assignedTo: 5, taskType: 'Deep Clean', priority: 'high', status: 'in_progress', scheduledDate: '2026-06-13', notes: 'Complete room overhaul', createdBy: 2 },
        { id: 4002, roomId: 16, assignedTo: 5, taskType: 'Standard Clean', priority: 'normal', status: 'pending', scheduledDate: '2026-06-13', notes: 'Post-checkout cleaning', createdBy: 3 },
        { id: 4003, roomId: 1, assignedTo: 5, taskType: 'Turndown Service', priority: 'normal', status: 'pending', scheduledDate: '2026-06-13', notes: 'Evening turndown', createdBy: 2 },
        { id: 4004, roomId: 7, assignedTo: 5, taskType: 'Maintenance Check', priority: 'urgent', status: 'pending', scheduledDate: '2026-06-13', notes: 'AC unit not cooling - needs urgent repair', createdBy: 3 },
        { id: 4005, roomId: 2, assignedTo: 5, taskType: 'Standard Clean', priority: 'high', status: 'pending', scheduledDate: '2026-06-13', notes: 'Guest checking out - need quick turnaround', createdBy: 3 },
        { id: 4006, roomId: 9, assignedTo: 5, taskType: 'Restock Supplies', priority: 'normal', status: 'completed', scheduledDate: '2026-06-12', notes: 'Restocked minibar and toiletries', createdBy: 5 },
        { id: 4007, roomId: 21, assignedTo: 5, taskType: 'Prepare Room', priority: 'high', status: 'in_progress', scheduledDate: '2026-06-13', notes: 'VIP arrival tomorrow - extra amenities needed', createdBy: 2 },
        { id: 4008, roomId: 33, assignedTo: 5, taskType: 'Standard Clean', priority: 'normal', status: 'completed', scheduledDate: '2026-06-13', notes: 'Daily cleaning done', createdBy: 5 }
    ],

    housekeepingStaff: [
        { id: 1, name: 'Maria Santos', department: 'Housekeeping', shift: 'Morning', phone: '+1-555-2001', active: true },
        { id: 2, name: 'John Okafor', department: 'Housekeeping', shift: 'Morning', phone: '+1-555-2002', active: true },
        { id: 3, name: 'Lisa Wang', department: 'Housekeeping', shift: 'Evening', phone: '+1-555-2003', active: true },
        { id: 4, name: 'Carlos Mendez', department: 'Maintenance', shift: 'Morning', phone: '+1-555-2004', active: true }
    ],

    // ==================== RESTAURANT & BAR ====================
    menuCategories: [
        { id: 1, name: 'Breakfast', icon: 'sunrise' },
        { id: 2, name: 'Main Course', icon: 'grid' },
        { id: 3, name: 'Beverages', icon: 'cup-straw' },
        { id: 4, name: 'Desserts', icon: 'cake' },
        { id: 5, name: 'Bar & Cocktails', icon: 'wine' }
    ],

    menuItems: [
        // Breakfast
        { id: 1, categoryId: 1, name: 'Continental Breakfast', price: 15.00, description: 'Toast, eggs, bacon, fruit, coffee', available: true },
        { id: 2, categoryId: 1, name: 'Full English Breakfast', price: 22.00, description: 'Eggs, sausages, bacon, beans, toast, tea', available: true },
        { id: 3, categoryId: 1, name: 'American Pancakes', price: 18.00, description: 'Stack with maple syrup, berries & cream', available: true },
        { id: 4, categoryId: 1, name: 'Fresh Fruit Bowl', price: 12.00, description: 'Seasonal fresh fruits with yogurt', available: true },
        // Main Courses
        { id: 5, categoryId: 2, name: 'Grilled Salmon', price: 32.00, description: 'With seasonal vegetables & herb butter', available: true },
        { id: 6, categoryId: 2, name: 'Beef Steak', price: 45.00, description: '8oz Ribeye with mashed potatoes & asparagus', available: true },
        { id: 7, categoryId: 2, name: 'Chicken Alfredo', price: 24.00, description: 'Creamy pasta with grilled chicken', available: true },
        { id: 8, categoryId: 2, name: 'Caesar Salad', price: 16.00, description: 'Romaine, croutons, parmesan, Caesar dressing', available: true },
        { id: 9, categoryId: 2, name: 'Club Sandwich', price: 18.00, description: 'Triple-decker with fries', available: true },
        { id: 10, categoryId: 2, name: 'Vegetable Stir Fry', price: 20.00, description: 'Mixed vegetables with rice noodles', available: true },
        // Beverages
        { id: 11, categoryId: 3, name: 'Espresso', price: 4.50, description: 'Single shot espresso', available: true },
        { id: 12, categoryId: 3, name: 'Cappuccino', price: 5.50, description: 'With foamed milk', available: true },
        { id: 13, categoryId: 3, name: 'Fresh Orange Juice', price: 6.00, description: 'Freshly squeezed', available: true },
        { id: 14, categoryId: 3, name: 'Mineral Water', price: 3.00, description: '500ml bottle', available: true },
        { id: 15, categoryId: 3, name: 'Green Tea', price: 4.00, description: 'Premium Japanese green tea', available: true },
        // Desserts
        { id: 16, categoryId: 4, name: 'Chocolate Lava Cake', price: 14.00, description: 'With vanilla ice cream', available: true },
        { id: 17, categoryId: 4, name: 'Cheesecake', price: 12.00, description: 'New York style with berry compote', available: true },
        { id: 18, categoryId: 4, name: 'Fruit Tart', price: 11.00, description: 'Seasonal fruits on pastry cream', available: true },
        // Bar & Cocktails
        { id: 19, categoryId: 5, name: 'House Wine (Glass)', price: 12.00, description: 'Red or White', available: true },
        { id: 20, categoryId: 5, name: 'Margarita', price: 14.00, description: 'Tequila, lime, triple sec', available: true },
        { id: 21, categoryId: 5, name: 'Mojito', price: 13.00, description: 'Rum, mint, lime, soda', available: true },
        { id: 22, categoryId: 5, name: 'Local Beer', price: 7.00, description: 'Draft beer 330ml', available: true },
        { id: 23, categoryId: 5, name: 'Whiskey Sour', price: 15.00, description: 'Bourbon, lemon, sugar, egg white', available: true }
    ],

    restaurantOrders: [
        { id: 5001, guestId: 1, roomId: 2, items: [{ itemId: 5, name: 'Grilled Salmon', qty: 1, price: 32.00 }, { itemId: 12, name: 'Cappuccino', qty: 2, price: 5.50 }], total: 43.00, status: 'delivered', type: 'room_service', date: '2026-06-12', time: '19:30', notes: '' },
        { id: 5002, guestId: 5, roomId: 30, items: [{ itemId: 6, name: 'Beef Steak', qty: 2, price: 45.00 }, { itemId: 20, name: 'Margarita', qty: 2, price: 14.00 }, { itemId: 16, name: 'Chocolate Lava Cake', qty: 2, price: 14.00 }], total: 146.00, status: 'preparing', type: 'restaurant', date: '2026-06-13', time: '12:15', notes: 'VIP table 7' },
        { id: 5003, guestId: 3, roomId: 17, items: [{ itemId: 11, name: 'Espresso', qty: 1, price: 4.50 }, { itemId: 15, name: 'Green Tea', qty: 1, price: 4.00 }], total: 8.50, status: 'pending', type: 'room_service', date: '2026-06-13', time: '08:00', notes: 'Morning delivery' }
    ],

    // ==================== INVENTORY ====================
    inventoryCategories: [
        { id: 1, name: 'Food & Beverage' },
        { id: 2, name: 'Cleaning Supplies' },
        { id: 3, name: 'Linen & Textiles' },
        { id: 4, name: 'Toiletries & Amenities' },
        { id: 5, name: 'Maintenance Supplies' },
        { id: 6, name: 'Office Supplies' }
    ],

    inventory: [
        { id: 1, categoryId: 1, name: 'Mineral Water (500ml)', sku: 'F&B-001', quantity: 500, minStock: 100, unit: 'bottles', unitPrice: 0.80, supplierId: 1, lastRestocked: '2026-06-10' },
        { id: 2, categoryId: 1, name: 'Coffee Beans (Arabica)', sku: 'F&B-002', quantity: 25, minStock: 10, unit: 'kg', unitPrice: 15.00, supplierId: 2, lastRestocked: '2026-06-08' },
        { id: 3, categoryId: 1, name: 'Tea Bags (Premium)', sku: 'F&B-003', quantity: 200, minStock: 50, unit: 'boxes', unitPrice: 8.00, supplierId: 2, lastRestocked: '2026-06-05' },
        { id: 4, categoryId: 2, name: 'All-Purpose Cleaner', sku: 'CLN-001', quantity: 45, minStock: 20, unit: 'liters', unitPrice: 4.50, supplierId: 3, lastRestocked: '2026-06-01' },
        { id: 5, categoryId: 2, name: 'Disposable Gloves', sku: 'CLN-002', quantity: 500, minStock: 200, unit: 'pairs', unitPrice: 0.25, supplierId: 3, lastRestocked: '2026-06-01' },
        { id: 6, categoryId: 3, name: 'Bath Towels (White)', sku: 'LT-001', quantity: 150, minStock: 80, unit: 'pieces', unitPrice: 12.00, supplierId: 4, lastRestocked: '2026-05-20' },
        { id: 7, categoryId: 3, name: 'Bed Sheets (King)', sku: 'LT-002', quantity: 60, minStock: 30, unit: 'sets', unitPrice: 35.00, supplierId: 4, lastRestocked: '2026-05-20' },
        { id: 8, categoryId: 3, name: 'Pillows (Premium)', sku: 'LT-003', quantity: 30, minStock: 20, unit: 'pieces', unitPrice: 25.00, supplierId: 4, lastRestocked: '2026-05-15' },
        { id: 9, categoryId: 4, name: 'Shampoo (Luxury)', sku: 'TA-001', quantity: 8, minStock: 20, unit: 'bottles', unitPrice: 6.00, supplierId: 5, lastRestocked: '2026-05-25', notes: 'LOW STOCK - reorder needed' },
        { id: 10, categoryId: 4, name: 'Soap Bars', sku: 'TA-002', quantity: 200, minStock: 50, unit: 'pieces', unitPrice: 1.50, supplierId: 5, lastRestocked: '2026-06-10' },
        { id: 11, categoryId: 4, name: 'Toilet Paper', sku: 'TA-003', quantity: 400, minStock: 100, unit: 'rolls', unitPrice: 0.75, supplierId: 3, lastRestocked: '2026-06-10' },
        { id: 12, categoryId: 5, name: 'LED Light Bulbs', sku: 'MT-001', quantity: 12, minStock: 20, unit: 'pieces', unitPrice: 5.00, supplierId: 6, lastRestocked: '2026-05-10', notes: 'LOW STOCK' },
        { id: 13, categoryId: 5, name: 'Air Conditioner Filters', sku: 'MT-002', quantity: 15, minStock: 10, unit: 'pieces', unitPrice: 8.00, supplierId: 6, lastRestocked: '2026-05-30' },
        { id: 14, categoryId: 6, name: 'Printer Paper', sku: 'OFF-001', quantity: 25, minStock: 10, unit: 'reams', unitPrice: 5.00, supplierId: 7, lastRestocked: '2026-06-05' },
        { id: 15, categoryId: 6, name: 'Ballpoint Pens', sku: 'OFF-002', quantity: 100, minStock: 30, unit: 'pieces', unitPrice: 0.50, supplierId: 7, lastRestocked: '2026-06-01' }
    ],

    suppliers: [
        { id: 1, name: 'AquaPure Beverages', contact: '+1-555-3001', email: 'orders@aquapure.com', category: 'Beverages', leadTime: '2 days' },
        { id: 2, name: 'Gourmet Coffee Co.', contact: '+1-555-3002', email: 'orders@gourmetcoffee.com', category: 'Food & Beverage', leadTime: '3 days' },
        { id: 3, name: 'CleanPro Solutions', contact: '+1-555-3003', email: 'orders@cleanpro.com', category: 'Cleaning Supplies', leadTime: '2 days' },
        { id: 4, name: 'Luxury Linens Ltd.', contact: '+1-555-3004', email: 'sales@luxurylinens.com', category: 'Linen & Textiles', leadTime: '5 days' },
        { id: 5, name: 'Hotel Amenities Inc.', contact: '+1-555-3005', email: 'orders@hotelamenities.com', category: 'Toiletries', leadTime: '4 days' },
        { id: 6, name: 'FixIt Hardware', contact: '+1-555-3006', email: 'orders@fixithardware.com', category: 'Maintenance', leadTime: '1 day' },
        { id: 7, name: 'OfficeMart', contact: '+1-555-3007', email: 'sales@officemart.com', category: 'Office Supplies', leadTime: '2 days' }
    ],

    purchaseRequests: [
        { id: 6001, itemId: 9, supplierId: 5, quantity: 30, status: 'pending', requestedBy: 5, date: '2026-06-13', notes: 'Urgent - almost out of stock' },
        { id: 6002, itemId: 12, supplierId: 6, quantity: 20, status: 'pending', requestedBy: 5, date: '2026-06-12', notes: 'Need more bulbs for maintenance' },
        { id: 6003, itemId: 1, supplierId: 1, quantity: 200, status: 'approved', requestedBy: 5, date: '2026-06-10', notes: 'Monthly restock' }
    ],

    // ==================== EMPLOYEES ====================
    employees: [
        { id: 1, name: 'John Administrator', department: 'Management', position: 'General Manager', email: 'admin@smartstay.com', phone: '+1-555-0001', hireDate: '2020-01-15', salary: 85000, status: 'active', shift: 'Day', emergencyContact: '+1-555-9001' },
        { id: 2, name: 'Sarah Manager', department: 'Management', position: 'Operations Manager', email: 'manager@smartstay.com', phone: '+1-555-0002', hireDate: '2021-03-20', salary: 65000, status: 'active', shift: 'Day', emergencyContact: '+1-555-9002' },
        { id: 3, name: 'Mike Reception', department: 'Front Desk', position: 'Senior Receptionist', email: 'reception@smartstay.com', phone: '+1-555-0003', hireDate: '2022-06-01', salary: 38000, status: 'active', shift: 'Rotating', emergencyContact: '+1-555-9003' },
        { id: 4, name: 'Emma Cashier', department: 'Finance', position: 'Cashier', email: 'cashier@smartstay.com', phone: '+1-555-0004', hireDate: '2022-09-15', salary: 35000, status: 'active', shift: 'Day', emergencyContact: '+1-555-9004' },
        { id: 5, name: 'David House', department: 'Housekeeping', position: 'Head of Housekeeping', email: 'house@smartstay.com', phone: '+1-555-0005', hireDate: '2021-11-01', salary: 42000, status: 'active', shift: 'Day', emergencyContact: '+1-555-9005' },
        { id: 6, name: 'Lisa Chef', department: 'Food & Beverage', position: 'Executive Chef', email: 'restaurant@smartstay.com', phone: '+1-555-0006', hireDate: '2022-01-10', salary: 55000, status: 'active', shift: 'Morning', emergencyContact: '+1-555-9006' },
        { id: 7, name: 'Robert Books', department: 'Finance', position: 'Accountant', email: 'accountant@smartstay.com', phone: '+1-555-0007', hireDate: '2023-02-01', salary: 48000, status: 'active', shift: 'Day', emergencyContact: '+1-555-9007' },
        { id: 8, name: 'Maria Santos', department: 'Housekeeping', position: 'Housekeeper', email: 'maria@smartstay.com', phone: '+1-555-2001', hireDate: '2023-04-15', salary: 28000, status: 'active', shift: 'Morning', emergencyContact: '+1-555-9008' },
        { id: 9, name: 'John Okafor', department: 'Housekeeping', position: 'Housekeeper', email: 'john@smartstay.com', phone: '+1-555-2002', hireDate: '2023-05-01', salary: 28000, status: 'active', shift: 'Morning', emergencyContact: '+1-555-9009' },
        { id: 10, name: 'Lisa Wang', department: 'Housekeeping', position: 'Housekeeper', email: 'lw@smartstay.com', phone: '+1-555-2003', hireDate: '2023-06-01', salary: 28000, status: 'active', shift: 'Evening', emergencyContact: '+1-555-9010' },
        { id: 11, name: 'Carlos Mendez', department: 'Maintenance', position: 'Maintenance Technician', email: 'carlos@smartstay.com', phone: '+1-555-2004', hireDate: '2022-08-15', salary: 35000, status: 'active', shift: 'Day', emergencyContact: '+1-555-9011' },
        { id: 12, name: 'Anna Kowalski', department: 'Food & Beverage', position: 'Waitress', email: 'anna@smartstay.com', phone: '+1-555-3008', hireDate: '2023-09-01', salary: 25000, status: 'active', shift: 'Rotating', emergencyContact: '+1-555-9012' },
        { id: 13, name: 'Tom Bradley', department: 'Security', position: 'Security Officer', email: 'tom@smartstay.com', phone: '+1-555-4001', hireDate: '2021-07-01', salary: 32000, status: 'active', shift: 'Night', emergencyContact: '+1-555-9013' }
    ],

    attendance: [
        { id: 1, employeeId: 1, date: '2026-06-13', checkIn: '08:00', checkOut: '17:00', status: 'present' },
        { id: 2, employeeId: 2, date: '2026-06-13', checkIn: '08:30', checkOut: '17:30', status: 'present' },
        { id: 3, employeeId: 3, date: '2026-06-13', checkIn: '07:00', checkOut: '15:00', status: 'present' },
        { id: 4, employeeId: 4, date: '2026-06-13', checkIn: '09:00', checkOut: '18:00', status: 'present' },
        { id: 5, employeeId: 5, date: '2026-06-13', checkIn: '07:30', checkOut: '16:30', status: 'present' },
        { id: 6, employeeId: 6, date: '2026-06-13', checkIn: '06:00', checkOut: '15:00', status: 'present' },
        { id: 7, employeeId: 7, date: '2026-06-13', checkIn: '08:00', checkOut: '17:00', status: 'present' },
        { id: 8, employeeId: 8, date: '2026-06-13', checkIn: '07:00', checkOut: '16:00', status: 'present' },
        { id: 9, employeeId: 9, date: '2026-06-13', checkIn: '07:00', checkOut: '16:00', status: 'present' },
        { id: 10, employeeId: 10, date: '2026-06-13', checkIn: null, checkOut: null, status: 'absent' },
        { id: 11, employeeId: 11, date: '2026-06-13', checkIn: '08:00', checkOut: '17:00', status: 'present' },
        { id: 12, employeeId: 12, date: '2026-06-13', checkIn: null, checkOut: null, status: 'leave' },
        { id: 13, employeeId: 13, date: '2026-06-13', checkIn: '22:00', checkOut: '06:00', status: 'present' }
    ],

    shifts: [
        { id: 1, employeeId: 1, day: 'Monday', start: '08:00', end: '17:00' },
        { id: 2, employeeId: 1, day: 'Tuesday', start: '08:00', end: '17:00' },
        { id: 3, employeeId: 1, day: 'Wednesday', start: '08:00', end: '17:00' },
        { id: 4, employeeId: 1, day: 'Thursday', start: '08:00', end: '17:00' },
        { id: 5, employeeId: 1, day: 'Friday', start: '08:00', end: '17:00' },
        { id: 6, employeeId: 3, day: 'Monday', start: '07:00', end: '15:00' },
        { id: 7, employeeId: 3, day: 'Tuesday', start: '07:00', end: '15:00' },
        { id: 8, employeeId: 3, day: 'Wednesday', start: '07:00', end: '15:00' },
        { id: 9, employeeId: 3, day: 'Thursday', start: '15:00', end: '23:00' },
        { id: 10, employeeId: 3, day: 'Friday', start: '15:00', end: '23:00' },
        { id: 11, employeeId: 8, day: 'Monday', start: '07:00', end: '16:00' },
        { id: 12, employeeId: 8, day: 'Tuesday', start: '07:00', end: '16:00' },
        { id: 13, employeeId: 8, day: 'Wednesday', start: '07:00', end: '16:00' },
        { id: 14, employeeId: 8, day: 'Thursday', start: '07:00', end: '16:00' },
        { id: 15, employeeId: 8, day: 'Friday', start: '07:00', end: '16:00' }
    ],

    // ==================== EXPENSES ====================
    expenses: [
        { id: 7001, category: 'Utilities', description: 'Electricity bill - May', amount: 4500.00, date: '2026-06-05', vendor: 'City Power', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 7002, category: 'Utilities', description: 'Water bill - May', amount: 1200.00, date: '2026-06-05', vendor: 'City Water', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 7003, category: 'Supplies', description: 'Monthly linen cleaning service', amount: 2800.00, date: '2026-06-03', vendor: 'CleanPro Laundry', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 7004, category: 'Food & Beverage', description: 'Weekly grocery supply', amount: 3500.00, date: '2026-06-10', vendor: 'FreshMart Wholesale', paymentMethod: 'Cash', status: 'paid' },
        { id: 7005, category: 'Salaries', description: 'Staff salaries - May', amount: 45000.00, date: '2026-06-01', vendor: 'Payroll', paymentMethod: 'Bank Transfer', status: 'paid' },
        { id: 7006, category: 'Maintenance', description: 'AC repair - Room 107', amount: 450.00, date: '2026-06-12', vendor: 'CoolAir Services', paymentMethod: 'Credit Card', status: 'paid' },
        { id: 7007, category: 'Marketing', description: 'Google Ads - May campaign', amount: 1500.00, date: '2026-06-02', vendor: 'Google LLC', paymentMethod: 'Credit Card', status: 'paid' },
        { id: 7008, category: 'Supplies', description: 'Stationery order', amount: 350.00, date: '2026-06-08', vendor: 'OfficeMart', paymentMethod: 'Credit Card', status: 'paid' },
        { id: 7009, category: 'Food & Beverage', description: 'Wine & Spirits restock', amount: 2800.00, date: '2026-06-11', vendor: 'Premium Wines Ltd', paymentMethod: 'Bank Transfer', status: 'pending' },
        { id: 7010, category: 'Utilities', description: 'Internet & Cable - June', amount: 800.00, date: '2026-06-13', vendor: 'ConnectTel', paymentMethod: 'Bank Transfer', status: 'pending' }
    ],

    // ==================== NOTIFICATIONS ====================
    notifications: [
        { id: 8001, type: 'checkout', title: 'Check-out Reminder', message: 'Room 102 (James Wilson) is checking out today at 11:00 AM', date: '2026-06-13', time: '08:00', read: false, priority: 'high', forRoles: ['Administrator', 'Manager', 'Receptionist'] },
        { id: 8002, type: 'checkout', title: 'Check-out Reminder', message: 'Room 201 (Maria Garcia) is checking out on June 16th', date: '2026-06-13', time: '08:00', read: false, priority: 'normal', forRoles: ['Administrator', 'Manager', 'Receptionist'] },
        { id: 8003, type: 'checkin', title: 'Check-in Today', message: 'Sarah Johnson arriving today for Room 105 (Standard Single)', date: '2026-06-13', time: '08:00', read: false, priority: 'normal', forRoles: ['Administrator', 'Manager', 'Receptionist'] },
        { id: 8004, type: 'maintenance', title: 'Maintenance Required', message: 'Room 107 AC unit needs urgent repair - guest complaint received', date: '2026-06-13', time: '09:15', read: false, priority: 'urgent', forRoles: ['Administrator', 'Manager', 'Housekeeper'] },
        { id: 8005, type: 'inventory', title: 'Low Stock Alert', message: 'Luxury Shampoo (SKU: TA-001) is running low. Only 8 bottles remaining.', date: '2026-06-13', time: '07:30', read: false, priority: 'high', forRoles: ['Administrator', 'Manager', 'Housekeeper'] },
        { id: 8006, type: 'payment', title: 'Payment Due', message: 'Pending balance of $150 for Room 102 (James Wilson)', date: '2026-06-13', time: '09:00', read: false, priority: 'high', forRoles: ['Administrator', 'Manager', 'Cashier'] },
        { id: 8007, type: 'reservation', title: 'New Online Booking', message: 'New reservation request from Sarah Johnson (Check-in: June 13)', date: '2026-06-12', time: '14:20', read: true, priority: 'normal', forRoles: ['Administrator', 'Manager', 'Receptionist'] },
        { id: 8008, type: 'housekeeping', title: 'Housekeeping Task', message: 'Room 304 needs deep cleaning - VIP guest arriving tomorrow', date: '2026-06-12', time: '16:00', read: true, priority: 'high', forRoles: ['Administrator', 'Manager', 'Housekeeper'] },
        { id: 8009, type: 'restaurant', title: 'VIP Order', message: 'Table 7 - VIP order being prepared for Ahmed Al-Rashid', date: '2026-06-13', time: '12:15', read: false, priority: 'high', forRoles: ['Administrator', 'Manager', 'Restaurant Staff'] },
        { id: 8010, type: 'system', title: 'System Backup', message: 'Daily system backup completed successfully', date: '2026-06-13', time: '03:00', read: true, priority: 'low', forRoles: ['Administrator'] }
    ],

    // ==================== HELPER FUNCTIONS ====================
    helpers: {
        getRoomType: function(roomId) {
            const room = HMS.rooms.find(r => r.id === roomId);
            if (!room) return null;
            return HMS.roomTypes.find(rt => rt.id === room.typeId);
        },

        getRoomTypeById: function(typeId) {
            return HMS.roomTypes.find(rt => rt.id === typeId);
        },

        getGuestName: function(guestId) {
            const guest = HMS.guests.find(g => g.id === guestId);
            return guest ? `${guest.firstName} ${guest.lastName}` : 'Unknown';
        },

        getRoomNumber: function(roomId) {
            const room = HMS.rooms.find(r => r.id === roomId);
            return room ? room.roomNumber : 'Unassigned';
        },

        getReservationStatus: function(status) {
            const statuses = {
                'pending': { label: 'Pending', class: 'bg-warning' },
                'confirmed': { label: 'Confirmed', class: 'bg-primary' },
                'checked_in': { label: 'Checked In', class: 'bg-success' },
                'checked_out': { label: 'Checked Out', class: 'bg-secondary' },
                'cancelled': { label: 'Cancelled', class: 'bg-danger' }
            };
            return statuses[status] || { label: status, class: 'bg-info' };
        },

        getRoomStatusInfo: function(status) {
            const statuses = {
                'available': { label: 'Available', class: 'badge-available' },
                'occupied': { label: 'Occupied', class: 'badge-occupied' },
                'reserved': { label: 'Reserved', class: 'badge-reserved' },
                'maintenance': { label: 'Maintenance', class: 'badge-maintenance' },
                'cleaning': { label: 'Cleaning', class: 'badge-cleaning' }
            };
            return statuses[status] || { label: status, class: 'badge bg-info' };
        },

        formatCurrency: function(amount) {
            return `$${amount.toFixed(2)}`;
        },

        formatDate: function(dateStr) {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        },

        getTodayDate: function() {
            return new Date().toISOString().split('T')[0];
        },

        calculateTotalRevenue: function() {
            return HMS.payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
        },

        calculatePendingPayments: function() {
            return HMS.reservations.reduce((sum, r) => sum + (r.totalAmount - r.paidAmount), 0);
        },

        getOccupancyRate: function() {
            const total = HMS.rooms.length;
            const occupied = HMS.rooms.filter(r => r.status === 'occupied').length;
            return Math.round((occupied / total) * 100);
        },

        getTodayReservations: function() {
            const today = new Date().toISOString().split('T')[0];
            return {
                checkIns: HMS.reservations.filter(r => r.checkIn === today && (r.status === 'confirmed' || r.status === 'checked_in')),
                checkOuts: HMS.reservations.filter(r => r.checkOut === today && (r.status === 'checked_in')),
                total: HMS.reservations.filter(r => r.checkIn === today || r.checkOut === today).length
            };
        },

        getNotificationCount: function(role) {
            return HMS.notifications.filter(n => !n.read && n.forRoles.includes(role)).length;
        },

        generateId: function(prefix, collection) {
            const maxId = Math.max(...collection.map(item => item.id), 0);
            return prefix ? parseInt(`${prefix}${maxId + 1}`) : maxId + 1;
        }
    }
};