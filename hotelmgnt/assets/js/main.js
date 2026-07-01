// SmartStay HMS - Main Application Controller
// Handles login, navigation, and global state

let currentUser = null;
let currentModule = 'dashboard';

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Login form handler
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Module navigation
    document.querySelectorAll('[data-module]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const module = this.getAttribute('data-module');
            navigateToModule(module);
        });
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const role = document.getElementById('loginRole').value;
    
    // Simple authentication
    const user = HMS.users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        // Override role with selected role for demo purposes
        currentUser.selectedRole = role;
        
        document.getElementById('loginScreen').classList.add('d-none');
        document.getElementById('appContainer').classList.remove('d-none');
        
        document.getElementById('userName').textContent = user.name;
        document.getElementById('userRole').textContent = role;
        
        // Navigate to dashboard
        navigateToModule('dashboard');
        
        showToast('Welcome, ' + user.name + '!', 'Login successful');
    } else {
        // For demo: allow any user with password "admin"
        if (password === 'admin') {
            currentUser = {
                id: 999,
                username: username,
                name: username.charAt(0).toUpperCase() + username.slice(1),
                email: username + '@smartstay.com',
                role: role,
                selectedRole: role
            };
            
            document.getElementById('loginScreen').classList.add('d-none');
            document.getElementById('appContainer').classList.remove('d-none');
            
            document.getElementById('userName').textContent = currentUser.name;
            document.getElementById('userRole').textContent = role;
            
            navigateToModule('dashboard');
            showToast('Welcome, ' + currentUser.name + '!', 'Demo login successful');
        } else {
            alert('Invalid credentials. Try: username = admin, password = admin');
        }
    }
}

function handleLogout(e) {
    e.preventDefault();
    currentUser = null;
    document.getElementById('appContainer').classList.add('d-none');
    document.getElementById('loginScreen').classList.remove('d-none');
    document.getElementById('loginForm').reset();
}

function navigateToModule(module) {
    currentModule = module;
    
    // Update active state in dropdown (visual)
    document.querySelectorAll('[data-module]').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-module="${module}"]`)?.classList.add('active');
    
    // Load module content
    const content = document.getElementById('moduleContent');
    
    switch(module) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'reservations':
            renderReservations();
            break;
        case 'frontdesk':
            renderFrontDesk();
            break;
        case 'rooms':
            renderRooms();
            break;
        case 'guests':
            renderGuests();
            break;
        case 'billing':
            renderBilling();
            break;
        case 'housekeeping':
            renderHousekeeping();
            break;
        case 'restaurant':
            renderRestaurant();
            break;
        case 'inventory':
            renderInventory();
            break;
        case 'employees':
            renderEmployees();
            break;
        case 'accounting':
            renderAccounting();
            break;
        case 'reports':
            renderReports();
            break;
        case 'notifications':
            renderNotifications();
            break;
        default:
            content.innerHTML = '<div class="alert alert-info">Module coming soon</div>';
    }
}

function showToast(message, title = 'SmartStay HMS') {
    const toastEl = document.getElementById('notificationToast');
    const toastBody = document.getElementById('toastMessage');
    toastBody.textContent = message;
    
    // Update title
    toastEl.querySelector('.toast-header strong').textContent = title;
    
    const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
    toast.show();
}

function showModal(title, bodyHtml) {
    const modal = new bootstrap.Modal(document.getElementById('genericModal'));
    document.getElementById('genericModalLabel').textContent = title;
    document.getElementById('genericModalBody').innerHTML = bodyHtml;
    modal.show();
}

// Create a generic modal on the fly if it doesn't exist
function ensureModalExists() {
    if (!document.getElementById('genericModal')) {
        const modalHtml = `
            <div class="modal fade" id="genericModal" tabindex="-1">
                <div class="modal-dialog modal-lg modal-dialog-scrollable">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="genericModalLabel">Details</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="genericModalBody"></div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }
}

// Call this when needed
document.addEventListener('DOMContentLoaded', ensureModalExists);

// Utility to check permission
function hasPermission(permission) {
    if (!currentUser) return false;
    const rolePerms = HMS.roles.find(r => r.name === currentUser.selectedRole);
    if (!rolePerms) return false;
    return rolePerms.permissions.includes('all') || rolePerms.permissions.includes(permission);
}