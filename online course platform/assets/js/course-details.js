/**
 * course-details.js - Logic for rendering single course details and managing sticky state
 */

let currentCourseId = null;
let currentCourse = null;

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Get Course ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');

    if (!idParam) {
        showError();
        return;
    }

    currentCourseId = parseInt(idParam);

    // 2. Fetch Data
    currentCourse = await getCourseById(currentCourseId);

    if (!currentCourse) {
        showError();
        return;
    }

    // 3. Render Data
    renderCourseDetails();

    // 4. Setup specialized events (Sticky bar, enroll logic)
    setupStickyBar();
    setupEnrollment();
    setupAccordion();
});

function showError() {
    document.getElementById('loading-spinner').classList.add('hidden');
    document.getElementById('course-details-main').classList.add('hidden');
    document.getElementById('error-state').classList.remove('hidden');
    document.getElementById('error-state').classList.add('flex');
}

function renderCourseDetails() {
    // Hide loading
    document.getElementById('loading-spinner').classList.add('hidden');
    // Show main
    document.getElementById('course-details-main').classList.remove('hidden');

    const c = currentCourse;

    // Head
    document.title = `${c.title} | LearnDepth`;

    // Hero Section
    document.getElementById('detail-category').textContent = c.category;
    document.getElementById('detail-level').textContent = c.level;
    document.getElementById('detail-title').textContent = c.title;
    
    // Dynamic Description & Benefits
    const descEl = document.getElementById('detail-description');
    if (descEl) descEl.textContent = c.description || "In-depth course on modern technologies.";
    
    const benefitsEl = document.getElementById('detail-benefits-list');
    if (benefitsEl && c.benefits) {
        benefitsEl.innerHTML = c.benefits.map(b => `
            <li class="flex items-start gap-3">
                <i class="fa-solid fa-check text-secondary mt-1 text-lg"></i>
                <span class="text-sm font-medium text-slate-700 dark:text-slate-300">${b}</span>
            </li>
        `).join('');
    }

    document.getElementById('detail-rating-num').textContent = c.rating;
    
    // Generate Stars visually
    const starsContainer = document.getElementById('detail-stars');
    let starsHtml = '';
    const fullStars = Math.floor(c.rating);
    const hasHalf = c.rating % 1 !== 0;
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) starsHtml += '<i class="fa-solid fa-star"></i>';
        else if (i === fullStars && hasHalf) starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
        else starsHtml += '<i class="fa-regular fa-star"></i>';
    }
    starsContainer.innerHTML = starsHtml;
    
    document.getElementById('detail-reviews').textContent = `(${c.reviews.toLocaleString()} reviews)`;
    document.getElementById('detail-instructor').textContent = c.instructor;
    document.getElementById('detail-duration').textContent = c.duration;
    const stickyDuration = document.getElementById('detail-duration-card'); // Fixed target
    if (stickyDuration) stickyDuration.textContent = c.duration;

    // Sticky Bar Title
    document.getElementById('sticky-course-title').textContent = c.title;

    // Card Details
    document.getElementById('detail-image').src = c.image;
    document.getElementById('detail-image').alt = c.title;
    document.getElementById('detail-price').textContent = window.formatPrice ? window.formatPrice(c.price) : '$' + c.price;
    if (c.originalPrice) {
        document.getElementById('detail-original-price').textContent = window.formatPrice ? window.formatPrice(c.originalPrice) : '$' + c.originalPrice;
    } else {
        const opEl = document.getElementById('detail-original-price');
        if (opEl) opEl.textContent = '';
    }

    // Wishlist Button State
    const wIcon = document.getElementById('detail-wishlist-icon');
    const wText = document.getElementById('detail-wishlist-text');
    if (isInWishlist(c.id)) {
        wIcon.classList.remove('fa-regular', 'text-slate-400');
        wIcon.classList.add('fa-solid', 'text-red-500');
        wText.textContent = "In Wishlist";
    }

    // If user is already "enrolled", alter UI
    checkEnrollmentState();
}

/**
 * Requirement: Sticky Progress Bar
 * When the user scrolls past the main card's enroll button, show a sticky bar at top.
 */
function setupStickyBar() {
    const stickyBar = document.getElementById('sticky-progress-container');
    const mainEnrollBtn = document.getElementById('main-enroll-btn');

    if (!stickyBar || !mainEnrollBtn) return;

    window.addEventListener('scroll', () => {
        // Get the rect of the enroll button
        const rect = mainEnrollBtn.getBoundingClientRect();
        
        // If the enroll button is scrolled out of view (going up), show sticky bar
        if (rect.bottom < 0) {
            stickyBar.classList.remove('-translate-y-full');
        } else {
            stickyBar.classList.add('-translate-y-full');
        }
    });

    // Handle sticky enroll click mirroring main click
    document.getElementById('sticky-enroll-btn').addEventListener('click', () => {
        mainEnrollBtn.click();
    });
}

/**
 * Requirement: Functional Accordion for Curriculum
 */
function setupAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('i.fa-chevron-down');
        
        if (header && content && icon) {
            header.addEventListener('click', () => {
                const isHidden = content.classList.contains('hidden');
                
                // Toggle current accordion
                if (isHidden) {
                    content.classList.remove('hidden');
                    icon.classList.add('-rotate-180');
                } else {
                    content.classList.add('hidden');
                    icon.classList.remove('-rotate-180');
                }
            });
        }
    });
}

/**
 * Handle Mock Enrollment (LocalStorage)
 */
function setupEnrollment() {
    const mainBtn = document.getElementById('main-enroll-btn');
    if (!mainBtn) return;

    mainBtn.addEventListener('click', () => {
        // Simple auth check via mock localstorage
        const currentUser = JSON.parse(localStorage.getItem('learndepth_user'));
        
        if (!currentUser) {
            // Redirect to login if not logged in, pass current URL to return
            window.location.href = `login.html?redirect=course-details.html?id=${currentCourseId}`;
            return;
        }

        // Mock Enrollment Process
        let enrolled = JSON.parse(localStorage.getItem('learndepth_enrolled')) || [];
        
        if (!enrolled.includes(currentCourseId)) {
            enrolled.push(currentCourseId);
            localStorage.setItem('learndepth_enrolled', JSON.stringify(enrolled));
            alert("Successfully Enrolled! Go to your Dashboard.");
        }
        
        checkEnrollmentState();
    });
}

function checkEnrollmentState() {
    const enrolled = JSON.parse(localStorage.getItem('learndepth_enrolled')) || [];
    const isEnrolled = enrolled.includes(currentCourseId);
    
    const mainBtn = document.getElementById('main-enroll-btn');
    const stickyBtn = document.getElementById('sticky-enroll-btn');
    
    if (isEnrolled && mainBtn) {
        mainBtn.textContent = 'Go to Course';
        mainBtn.classList.remove('bg-primary', 'hover:bg-indigo-700');
        mainBtn.classList.add('bg-secondary', 'hover:bg-emerald-600');
        
        if (stickyBtn) {
            stickyBtn.textContent = 'Go to Course';
            stickyBtn.classList.remove('bg-primary', 'hover:bg-indigo-700');
            stickyBtn.classList.add('bg-secondary', 'hover:bg-emerald-600');
        }
    }
}
