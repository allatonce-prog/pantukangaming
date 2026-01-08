const AuthModule = (() => {
    let currentUser = null;
    let userRole = null;

    function init() {
        checkAuthentication();
        setupAuthListeners();
    }

    function checkAuthentication() {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const role = localStorage.getItem('userRole');
        const username = localStorage.getItem('username');

        if (isLoggedIn === 'true' && role && username) {
            currentUser = username;
            userRole = role;
            return true;
        }
        return false;
    }

    function login(username, password, role) {
        // In production, this would be an API call
        const validCredentials = {
            user: { password: 'user123' },
            host: { password: 'host123' }
        };

        if (validCredentials[role] && validCredentials[role].password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', role);
            localStorage.setItem('username', username);
            currentUser = username;
            userRole = role;
            return true;
        }
        return false;
    }

    function logout() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userRole');
        localStorage.removeItem('username');
        currentUser = null;
        userRole = null;
        window.location.href = '../pages/login.html';
    }

    function getCurrentUser() {
        return currentUser;
    }

    function getUserRole() {
        return userRole;
    }

    function isAuthenticated() {
        return checkAuthentication();
    }

    function requireAuth() {
        if (!isAuthenticated()) {
            window.location.href = '../pages/login.html';
            return false;
        }
        return true;
    }

    function requireRole(requiredRole) {
        if (!requireAuth()) return false;
        if (userRole !== requiredRole) {
            alert('Access denied. You don\'t have permission to access this page.');
            logout();
            return false;
        }
        return true;
    }

    function setupAuthListeners() {
        // Add logout button if user is logged in
        if (isAuthenticated()) {
            addLogoutButton();
        }
    }

    function addLogoutButton() {
        const header = document.querySelector('.header-content');
        if (header && !document.querySelector('.logout-btn')) {
            const logoutBtn = document.createElement('button');
            logoutBtn.className = 'logout-btn';
            logoutBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                Logout
            `;
            logoutBtn.onclick = logout;
            logoutBtn.style.cssText = `
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem 1rem;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.2);
                color: white;
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.875rem;
                transition: all 0.3s ease;
            `;
            logoutBtn.onmouseover = () => {
                logoutBtn.style.background = 'rgba(255, 255, 255, 0.2)';
            };
            logoutBtn.onmouseout = () => {
                logoutBtn.style.background = 'rgba(255, 255, 255, 0.1)';
            };
            header.appendChild(logoutBtn);
        }
    }

    function showUserInfo() {
        if (isAuthenticated()) {
            const welcomeText = document.querySelector('.section-subtitle');
            if (welcomeText) {
                welcomeText.textContent = `Welcome back, ${currentUser}! Discover the beauty of Pantukan, Davao de Oro`;
            }
        }
    }

    return {
        init,
        login,
        logout,
        getCurrentUser,
        getUserRole,
        isAuthenticated,
        requireAuth,
        requireRole,
        showUserInfo
    };
})();
