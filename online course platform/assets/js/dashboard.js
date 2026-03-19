/**
 * dashboard.js - Handles loading user data and rendering enrolled/wishlist courses
 */

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Check Auth
    const currentUser = JSON.parse(localStorage.getItem('learndepth_user'));
    
    if (!currentUser) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }

    // 2. Populate Profile
    document.getElementById('dash-name').textContent = currentUser.name;
    document.getElementById('dash-email').textContent = currentUser.email;
    const initials = currentUser.name.split(' ').filter(Boolean).map(n => n[0]).join('').substring(0, 2).toUpperCase();
    
    // Quick nested div find (the text node is alongside a child div)
    const avatarEl = document.getElementById('dash-avatar');
    if (avatarEl) {
        // Clear all text nodes only, preserve child elements (the checkmark div)
        Array.from(avatarEl.childNodes).forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) avatarEl.removeChild(node);
        });
        avatarEl.prepend(document.createTextNode(initials));
    }

    // 3. Load Courses Metadata
    const allCourses = await fetchCourses();
    
    // 4. Render Enrolled
    const enrolledIds = JSON.parse(localStorage.getItem('learndepth_enrolled')) || [];
    document.getElementById('stat-enrolled').textContent = enrolledIds.length;
    
    const enrolledGrid = document.getElementById('enrolled-grid');
    const noEnrolled = document.getElementById('no-enrolled');
    
    if (enrolledIds.length === 0) {
        noEnrolled.classList.remove('hidden');
    } else {
        const enrolledHtml = enrolledIds.map(id => {
            const course = allCourses.find(c => c.id === id);
            return course ? createDashboardCard(course) : '';
        }).join('');
        enrolledGrid.innerHTML = enrolledHtml;
    }

    // 5. Render Wishlist
    const wishlistIds = JSON.parse(localStorage.getItem('learndepth_wishlist')) || [];
    document.getElementById('stat-wishlist').textContent = wishlistIds.length;
    
    const wishlistGrid = document.getElementById('wishlist-grid');
    const noWishlist = document.getElementById('no-wishlist');
    
    if (wishlistIds.length === 0) {
        noWishlist.classList.remove('hidden');
    } else {
        const wishlistHtml = wishlistIds.map(id => {
            const course = allCourses.find(c => c.id === id);
            return course ? createCourseCard(course) : ''; // Re-use standard card for wishlist
        }).join('');
        wishlistGrid.innerHTML = wishlistHtml;
    }
});

function handleLogout() {
    localStorage.removeItem('learndepth_user');
    window.location.href = 'index.html';
}

/**
 * Creates a specialized small card for "Enrolled" items representing partial progress
 */
function createDashboardCard(course) {
    // Random mock progress based on ID to simulate reality
    const randomProgress = Math.floor(Math.random() * 80) + 10;
    
    return `
        <div class="bg-white dark:bg-dark-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm group hover:shadow-md transition-all">
            <div class="flex">
                <div class="w-1/3 min-h-[100px] bg-slate-200">
                    <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover">
                </div>
                <div class="w-2/3 p-4 flex flex-col justify-between">
                    <div>
                        <h3 class="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 mb-1">
                            <a href="course-details.html?id=${course.id}" class="hover:text-primary transition-colors">${course.title}</a>
                        </h3>
                        <p class="text-xs text-slate-500">${course.instructor}</p>
                    </div>
                    
                    <div class="mt-3">
                        <div class="flex justify-between text-xs mb-1 text-slate-500">
                            <span>Progress</span>
                            <span>${randomProgress}%</span>
                        </div>
                        <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                            <div class="bg-secondary h-1.5 rounded-full" style="width: ${randomProgress}%"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bg-slate-50 dark:bg-slate-800/50 p-3 border-t border-slate-100 dark:border-slate-700 text-center">
                <a href="course-details.html?id=${course.id}" class="text-sm font-semibold text-primary hover:text-indigo-600">Continue Learning</a>
            </div>
        </div>
    `;
}
