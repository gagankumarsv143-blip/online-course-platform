/**
 * main.js - Core functionality for all pages
 * UI Components (Navbar, Dark Mode Tooling, Global Events)
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    updateAuthUI();
});

/**
 * Dark Mode Configuration (Tailwind class strategy)
 */
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const iconDark = document.getElementById('theme-icon-dark');
    const iconLight = document.getElementById('theme-icon-light');

    if (!iconDark || !iconLight) return; // Exit if icons are missing (e.g. if main.js is included but not needed)

    const userTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Determine initial state
    if (userTheme === 'dark' || (!userTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
        iconLight.classList.remove('hidden');
        iconDark.classList.add('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        iconDark.classList.remove('hidden');
        iconLight.classList.add('hidden');
    }

    // Toggle logic
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            
            if (document.documentElement.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
                iconDark.classList.add('hidden');
                iconLight.classList.remove('hidden');
            } else {
                localStorage.setItem('theme', 'light');
                iconLight.classList.add('hidden');
                iconDark.classList.remove('hidden');
            }
        });
    }
}

/**
 * Mobile navigation menu toggle
 */
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const icon = btn?.querySelector('i');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
            if (menu.classList.contains('hidden')) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            }
        });
    }
}

/**
 * Updates UI based on Login State mock
 */
function updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    
    // Check local storage for mock user session
    const currentUser = JSON.parse(localStorage.getItem('learndepth_user'));

    if (currentUser) {
        // User is logged in
        if (authButtons) authButtons.classList.add('hidden');
        if (userMenu) {
            userMenu.classList.remove('hidden');
            userMenu.classList.add('flex');
            // Update initials
            const initials = currentUser.name.split(' ').filter(Boolean).map(n => n[0]).join('').substring(0, 2).toUpperCase();
            userMenu.querySelector('div').textContent = initials;
        }
    } else {
        // Not logged in
        if (authButtons) authButtons.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
    }
}

/**
 * Format Currency Utility
 */
window.formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
};
