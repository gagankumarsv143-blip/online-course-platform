/**
 * data.js - Service for fetching and managing courses data and user interactions.
 */

const MOCK_COURSES = [
  {
    "id": 1,
    "title": "Full-Stack Web Development",
    "instructor": "Angela Yu",
    "rating": 4.8,
    "reviews": 15432,
    "price": 199.00,
    "originalPrice": 299.00,
    "category": "Web Development",
    "level": "Beginner to Advanced",
    "duration": "64 total hours",
    "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "featured": true,
    "tags": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    "description": "Master modern tools and techniques in this comprehensive, project-based curriculum designed for real-world application. Go from zero to a fully fledged full-stack developer.",
    "benefits": [
      "Build modern, responsive real-world applications",
      "Understand best practices and architectural patterns",
      "Create scalable APIs and integrate with frontends",
      "Deploy applications to production environments"
    ]
  },
  {
    "id": 2,
    "title": "Python for Beginners",
    "instructor": "Jose Portilla",
    "rating": 4.9,
    "reviews": 12045,
    "price": 99.00,
    "originalPrice": 149.00,
    "category": "Data Science",
    "level": "Beginner",
    "duration": "22 total hours",
    "image": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "featured": true,
    "tags": ["Python", "Programming", "Data Basics"],
    "description": "Learn Python like a Professional! Start from the basics and go all the way to creating your own applications and games.",
    "benefits": [
      "Learn to use Python professionally",
      "Learn an object-oriented programming language",
      "Create games like Tic Tac Toe and Blackjack",
      "Understand complex topics, like decorators"
    ]
  },
  {
    "id": 3,
    "title": "Digital Marketing Masterclass",
    "instructor": "Rob Percival",
    "rating": 4.7,
    "reviews": 9830,
    "price": 149.00,
    "originalPrice": 199.00,
    "category": "Business",
    "level": "All Levels",
    "duration": "18 total hours",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "featured": true,
    "tags": ["SEO", "Social Media", "Marketing", "Ads"],
    "description": "Grow your business online. Master Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!",
    "benefits": [
      "Grow a Business Online From Scratch",
      "Make Money as an Affiliate Marketer",
      "Land a High-Paying Job in Digital Marketing",
      "Work From Home as a Freelance Marketer"
    ]
  },
  {
    "id": 4,
    "title": "Advanced React Patterns & Next.js",
    "instructor": "Maximilian Schwarzmüller",
    "rating": 4.9,
    "reviews": 8201,
    "price": 94.99,
    "originalPrice": 149.99,
    "category": "Web Development",
    "level": "Advanced",
    "duration": "32 total hours",
    "image": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "featured": false,
    "tags": ["React", "Next.js", "TypeScript"],
    "description": "Dive deep into React under the hood, and build blazing fast server-side rendered apps with Next.js 14.",
    "benefits": [
      "Master advanced React concepts like Server Components",
      "Build fullstack apps without separate backends",
      "Optimize applications for top performance",
      "Deploy seamlessly with Vercel"
    ]
  },
  {
    "id": 5,
    "title": "Mastering UI/UX Design Fundamentals",
    "instructor": "Gary Simon",
    "rating": 4.6,
    "reviews": 5120,
    "price": 79.99,
    "originalPrice": 129.99,
    "category": "Design",
    "level": "Intermediate",
    "duration": "12 total hours",
    "image": "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "featured": false,
    "tags": ["Figma", "UI/UX", "Web Design"],
    "description": "Learn the principles of beautiful layout, color theory, typography, and master Figma for collaborative design.",
    "benefits": [
      "Create stunning interfaces that convert",
      "Master Figma's newest features (Variables, Auto Layout)",
      "Build scalable design systems",
      "Prototype interactive flows for user testing"
    ]
  },
  {
  "id": 6,
  "title": "Agentic AI Developer Bootcamp",
  "instructor": "Dr. Alan Turing",
  "rating": 5.0,
  "reviews": 3410,
  "price": 249.00,
  "originalPrice": 299.00,
  "category": "Artificial Intelligence",
  "level": "Advanced",
  "duration": "45 total hours",
  "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  "featured": true,
  "tags": ["AI", "LLMs", "LangChain", "Python"],
  "description": "Learn to build autonomous AI agents that can reason, plan, and execute complex workflows. Master the cutting-edge of Artificial Intelligence.",
  "benefits": [
    "Build production-grade agentic workflows",
    "Master LangChain, LlamaIndex, and function calling",
    "Understand multi-agent orchestration",
    "Deploy AI agents securely to the cloud"
  ]
}
];

/**
 * Fetch all courses
 */
async function fetchCourses() {
    try {
        const response = await fetch('assets/data/courses.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching courses list:', error);
        return MOCK_COURSES;
    }
}

/**
 * Get courses matching specific criteria
 */
async function getFeaturedCourses() {
    const courses = await fetchCourses();
    return courses.filter(c => c.featured);
}

/**
 * Get course by ID
 */
async function getCourseById(id) {
    const courses = await fetchCourses();
    return courses.find(c => c.id === parseInt(id));
}

/**
 * Wishlist Functions (using localStorage)
 */
function getWishlist() {
    return JSON.parse(localStorage.getItem('learndepth_wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('learndepth_wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(courseId) {
    let wishlist = getWishlist();
    const index = wishlist.indexOf(courseId);
    
    if (index > -1) {
        // Remove
        wishlist.splice(index, 1);
        saveWishlist(wishlist);
        return false; // Removed
    } else {
        // Add
        wishlist.push(courseId);
        saveWishlist(wishlist);
        return true; // Added
    }
}

function isInWishlist(courseId) {
    const wishlist = getWishlist();
    return wishlist.includes(courseId);
}

/**
 * UI Component Generators
 */

// Generate Star Rating HTML
function generateStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<i class="fa-solid fa-star text-yellow-400"></i>';
        } else if (i === fullStars && hasHalf) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke text-yellow-400"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-slate-300 dark:text-slate-600"></i>';
        }
    }
    return `
        <div class="flex items-center gap-1 text-sm">
            <span class="font-bold text-slate-700 dark:text-slate-300 mr-1">${rating}</span>
            <div class="flex">${starsHtml}</div>
        </div>
    `;
}

// Generate Course Card HTML
function createCourseCard(course) {
    const isWished = isInWishlist(course.id);
    const heartIcon = isWished ? 'fa-solid text-red-500' : 'fa-regular text-slate-400 dark:text-slate-500 hover:text-red-500';
    
    return `
        <div class="bg-white dark:bg-dark-800 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] border border-transparent dark:border-white/5 overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] group">
            <div class="relative overflow-hidden aspect-video">
                <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <div class="absolute top-4 left-4 flex gap-2">
                    ${course.featured ? '<span class="px-3 py-1 bg-white/90 dark:bg-black/70 backdrop-blur-md text-slate-900 dark:text-white text-xs font-bold rounded-full shadow-sm">Featured</span>' : ''}
                </div>
                <button onclick="handleWishlistToggle(event, ${course.id}, this)" class="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-dark-900/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-md hover:bg-white dark:hover:bg-slate-800 transition-colors z-10 group/btn">
                    <i class="${heartIcon} fa-heart transition-transform duration-300 group-hover/btn:scale-110"></i>
                </button>
            </div>
            
            <div class="p-6">
                <div class="flex items-center gap-2 mb-3 text-xs font-bold text-primary dark:text-violet-400">
                    <span class="bg-primary/10 dark:bg-primary/20 px-2 py-1 rounded-md">${course.category}</span>
                    <span class="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                    <span class="text-slate-500 dark:text-slate-400">${course.level}</span>
                </div>
                
                <h3 class="font-extrabold text-xl text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight">
                    <a href="course-details.html?id=${course.id}" class="hover:text-primary transition-colors cursor-pointer">
                        ${course.title}
                    </a>
                </h3>
                
                <p class="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                    <i class="fa-solid fa-chalkboard-user opacity-70"></i> ${course.instructor}
                </p>
                
                <div class="flex items-center gap-2 mb-5">
                    ${generateStars(course.rating)}
                    <span class="text-xs font-medium text-slate-400 dark:text-slate-500">(${course.reviews.toLocaleString()} reviews)</span>
                </div>
                
                <div class="flex items-center justify-between pt-4 pb-2 border-t border-slate-100 dark:border-white/5">
                    <div class="flex items-baseline gap-2">
                        <span class="text-2xl font-black text-slate-900 dark:text-white">${window.formatPrice ? window.formatPrice(course.price) : '$' + course.price}</span>
                        ${course.originalPrice ? `<span class="text-sm font-medium text-slate-400 line-through">${window.formatPrice ? window.formatPrice(course.originalPrice) : '$' + course.originalPrice}</span>` : ''}
                    </div>
                </div>
                
                <a href="course-details.html?id=${course.id}" class="mt-2 w-full bg-primary/10 hover:bg-primary text-primary hover:text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300">
                    Enroll Now <i class="fa-solid fa-arrow-right text-sm"></i>
                </a>
            </div>
        </div>
    `;
}

// Global handler for the wishlist heart click on cards
window.handleWishlistToggle = function(event, id, buttonElement) {
    event.preventDefault();
    event.stopPropagation();
    
    const isNowAdded = toggleWishlist(id);
    const icon = buttonElement.querySelector('i');
    
    if (isNowAdded) {
        icon.classList.remove('fa-regular', 'text-slate-400', 'dark:text-slate-500');
        icon.classList.add('fa-solid', 'text-red-500');
        // Add a small bounce animation
        icon.classList.add('animate-bounce');
        setTimeout(() => icon.classList.remove('animate-bounce'), 1000);
    } else {
        icon.classList.remove('fa-solid', 'text-red-500');
        icon.classList.add('fa-regular', 'text-slate-400', 'dark:text-slate-500');
    }
};
