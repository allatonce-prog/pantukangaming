let deferredPrompt;

document.addEventListener('DOMContentLoaded', () => {
    // Check authentication first
    if (typeof AuthModule !== 'undefined') {
        AuthModule.init();
        if (!AuthModule.isAuthenticated()) {
            window.location.href = 'login.html';
            return;
        }
        AuthModule.showUserInfo();
    }
    
    initApp();
    setupNavigation();
    setupPWA();
    checkOnlineStatus();
    initModules();
});

function initApp() {
    console.log('Travel Companion PWA initialized');
}

function initModules() {
    if (typeof ItinerariesModule !== 'undefined') {
        ItinerariesModule.init();
    }
    
    if (typeof BudgetModule !== 'undefined') {
        BudgetModule.init();
    }
    
    if (typeof TransportModule !== 'undefined') {
        TransportModule.init();
    }
    
    if (typeof MapModule !== 'undefined') {
        MapModule.init();
        MapModule.setupCloseButton();
    }
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const featureCards = document.querySelectorAll('.feature-card');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const viewName = item.dataset.view;
            navigateToView(viewName, navItems, views);
        });
    });

    featureCards.forEach(card => {
        card.addEventListener('click', () => {
            const viewName = card.dataset.navigate;
            if (viewName) {
                navigateToView(viewName, navItems, views);
            }
        });
    });
}

function navigateToView(viewName, navItems, views) {
    navItems.forEach(nav => nav.classList.remove('active'));
    views.forEach(view => view.classList.remove('active'));

    const activeNav = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    const activeView = document.getElementById(`${viewName}-view`);

    if (activeNav) activeNav.classList.add('active');
    if (activeView) {
        activeView.classList.add('active');
        
        if (viewName === 'map' && typeof MapModule !== 'undefined') {
            MapModule.refreshMap();
        }
    }
}

function setupPWA() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.style.display = 'flex';
            
            installBtn.addEventListener('click', async () => {
                if (deferredPrompt) {
                    deferredPrompt.prompt();
                    const { outcome } = await deferredPrompt.userChoice;
                    
                    if (outcome === 'accepted') {
                        showToast('App installed successfully!');
                    }
                    
                    deferredPrompt = null;
                    installBtn.style.display = 'none';
                }
            });
        }
    });

    window.addEventListener('appinstalled', () => {
        showToast('Travel Companion installed!');
        deferredPrompt = null;
    });
}

function checkOnlineStatus() {
    const statusElement = document.getElementById('connectionStatus');
    const statusDot = document.querySelector('.status-dot');

    function updateStatus() {
        const isOnline = navigator.onLine;
        if (statusElement) {
            statusElement.textContent = isOnline ? 'Online' : 'Offline';
        }
        if (statusDot) {
            statusDot.className = isOnline ? 'status-dot online' : 'status-dot offline';
        }
    }

    updateStatus();
    
    window.addEventListener('online', () => {
        updateStatus();
        showToast('Back online!');
    });
    
    window.addEventListener('offline', () => {
        updateStatus();
        showToast('You are offline. Cached content available.');
    });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

window.showToast = showToast;
