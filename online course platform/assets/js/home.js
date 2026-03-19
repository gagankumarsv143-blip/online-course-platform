/**
 * home.js - Logic specific to the Home Page (index.html)
 */

document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedCourses();
});

async function loadFeaturedCourses() {
    const gridContainer = document.getElementById('featured-courses-grid');
    if (!gridContainer) return;

    // Show loading skeleton
    gridContainer.innerHTML = Array(3).fill(0).map(() => `
        <div class="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden animate-pulse">
            <div class="w-full aspect-video bg-slate-200 dark:bg-slate-700"></div>
            <div class="p-5">
                <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
                <div class="h-6 bg-slate-200 dark:bg-slate-700 rounded w-full mb-2"></div>
                <div class="h-6 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-4"></div>
                <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-5"></div>
                <div class="border-t border-slate-100 dark:border-slate-700 pt-4 flex gap-4">
                    <div class="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
                    <div class="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
                </div>
            </div>
        </div>
    `).join('');

    try {
        const featuredCourses = await getFeaturedCourses();
        
        if (featuredCourses.length === 0) {
            gridContainer.innerHTML = `
                <div class="col-span-full text-center py-10 text-slate-500 dark:text-slate-400">
                    <i class="fa-solid fa-box-open text-4xl mb-3"></i>
                    <p>No featured courses found at the moment.</p>
                </div>
            `;
            return;
        }

        // Limit to 3 on desktop for neat grid, or all 3
        const displayCourses = featuredCourses.slice(0, 3);
        
        // Use the generator from data.js
        gridContainer.innerHTML = displayCourses.map(course => createCourseCard(course)).join('');
        
    } catch (error) {
        console.error("Failed to load courses:", error);
        gridContainer.innerHTML = `
            <div class="col-span-full text-center py-10 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <p>Failed to load courses. Please try again later.</p>
            </div>
        `;
    }
}
