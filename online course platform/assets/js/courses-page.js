/**
 * courses-page.js - Logic for the Course Listing page (search, filter, sort)
 */

let allCourses = [];
let filteredCourses = [];

// Filter State
const filters = {
    search: '',
    categories: new Set(),
    levels: new Set(),
    sort: 'relevance'
};

document.addEventListener('DOMContentLoaded', async () => {
    // Check URL parameters for search query passing from home
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('search')) {
        filters.search = urlParams.get('search').toLowerCase();
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.value = filters.search;
        
        // If it was just 'focus', set to empty but focus input
        if (filters.search === 'focus') {
            filters.search = '';
            searchInput.value = '';
            setTimeout(() => searchInput.focus(), 100);
        }
    }

    await initializePage();
    setupEventListeners();
});

async function initializePage() {
    allCourses = await fetchCourses();
    filteredCourses = [...allCourses];
    
    populateFilterSidebar();
    applyFiltersAndRender();
}

function setupEventListeners() {
    // Search Input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filters.search = e.target.value.toLowerCase();
            applyFiltersAndRender();
        });
    }

    // Sort Select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            filters.sort = e.target.value;
            applyFiltersAndRender();
        });
    }

    // Clear Filters Top Button
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', resetAllFilters);
    }
    
    // Clear Filters Empty State Button
    const resetSearchBtn = document.getElementById('reset-search-btn');
    if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', resetAllFilters);
    }
}

function resetAllFilters() {
    filters.search = '';
    filters.categories.clear();
    filters.levels.clear();
    filters.sort = 'relevance';
    
    document.getElementById('search-input').value = '';
    document.getElementById('sort-select').value = 'relevance';
    
    // Uncheck boxes
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    applyFiltersAndRender();
}

function populateFilterSidebar() {
    const categoryFiltersEl = document.getElementById('category-filters');
    const levelFiltersEl = document.getElementById('level-filters');
    
    if (!categoryFiltersEl || !levelFiltersEl) return;

    // Extract unique categories and levels
    const categories = [...new Set(allCourses.map(c => c.category))];
    const levels = [...new Set(allCourses.map(c => c.level))];

    // Build Categories HTML
    categoryFiltersEl.innerHTML = categories.map(cat => `
        <label class="flex items-center gap-2 cursor-pointer group">
            <input type="checkbox" value="${cat}" class="category-cb w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-700">
            <span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">${cat}</span>
        </label>
    `).join('');

    // Build Levels HTML
    levelFiltersEl.innerHTML = levels.map(level => `
        <label class="flex items-center gap-2 cursor-pointer group">
            <input type="checkbox" value="${level}" class="level-cb w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-700">
            <span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">${level}</span>
        </label>
    `).join('');

    // Event Delegation for Checkboxes
    categoryFiltersEl.addEventListener('change', (e) => {
        if (e.target.classList.contains('category-cb')) {
            if (e.target.checked) filters.categories.add(e.target.value);
            else filters.categories.delete(e.target.value);
            applyFiltersAndRender();
        }
    });

    levelFiltersEl.addEventListener('change', (e) => {
        if (e.target.classList.contains('level-cb')) {
            if (e.target.checked) filters.levels.add(e.target.value);
            else filters.levels.delete(e.target.value);
            applyFiltersAndRender();
        }
    });
}

function applyFiltersAndRender() {
    // 1. Filter
    filteredCourses = allCourses.filter(course => {
        // Search Filter (checks title, instructor, and tags)
        const matchesSearch = filters.search === '' || 
            course.title.toLowerCase().includes(filters.search) ||
            course.instructor.toLowerCase().includes(filters.search) ||
            course.tags.some(t => t.toLowerCase().includes(filters.search));

        // Category Filter
        const matchesCategory = filters.categories.size === 0 || filters.categories.has(course.category);

        // Level Filter
        const matchesLevel = filters.levels.size === 0 || filters.levels.has(course.level);

        return matchesSearch && matchesCategory && matchesLevel;
    });

    // 2. Sort
    switch (filters.sort) {
        case 'rating':
            filteredCourses.sort((a, b) => b.rating - a.rating);
            break;
        case 'price_low':
            filteredCourses.sort((a, b) => a.price - b.price);
            break;
        case 'price_high':
            filteredCourses.sort((a, b) => b.price - a.price);
            break;
        case 'relevance':
        default:
            // Just use default order (ID based)
            filteredCourses.sort((a, b) => a.id - b.id);
            break;
    }

    // 3. Render
    renderGrid();
}

function renderGrid() {
    const gridEl = document.getElementById('all-courses-grid');
    const countEl = document.getElementById('course-count');
    const noResultsEl = document.getElementById('no-results');

    if (!gridEl || !countEl || !noResultsEl) return;

    countEl.textContent = filteredCourses.length;

    if (filteredCourses.length === 0) {
        gridEl.classList.add('hidden');
        noResultsEl.classList.remove('hidden');
    } else {
        gridEl.classList.remove('hidden');
        noResultsEl.classList.add('hidden');
        
        // Re-use createCourseCard from data.js
        gridEl.innerHTML = filteredCourses.map(course => createCourseCard(course)).join('');
    }
}
