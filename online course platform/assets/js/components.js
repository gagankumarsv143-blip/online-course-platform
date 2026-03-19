/**
 * components.js - Modularize Navbar and Footer 
 */

const navbarHTML = `
    <!-- Navbar -->
    <nav class="fixed w-full z-50 bg-white/70 dark:bg-dark-900/70 backdrop-blur-xl border-b border-white/20 dark:border-slate-800 transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16 items-center">
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center gap-2 cursor-pointer" onclick="window.location.href='index.html'">
                    <div class="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xl">L</div>
                    <span class="font-bold text-xl tracking-tight hidden sm:block">LearnDepth</span>
                </div>

                <!-- Desktop Menu -->
                <div class="hidden md:flex items-center space-x-8">
                    <a href="index.html" class="nav-link text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors" data-page="index.html">Home</a>
                    <a href="courses.html" class="nav-link text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors" data-page="courses.html">Courses</a>
                    <a href="dashboard.html" class="nav-link text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors" data-page="dashboard.html">Dashboard</a>
                    <a href="contact.html" class="nav-link text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors" data-page="contact.html">Contact</a>
                </div>

                <!-- Right Side Tools (Search, Dark Mode, Auth) -->
                <div class="flex items-center space-x-4">
                    <!-- Search Icon (Desktop) -->
                    <button class="hidden sm:block text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-indigo-400 transition-colors" onclick="window.location.href='courses.html?search=focus'">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </button>

                    <!-- Dark Mode Toggle -->
                    <button id="theme-toggle" class="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none">
                        <i id="theme-icon-dark" class="fa-solid fa-moon hidden"></i>
                        <i id="theme-icon-light" class="fa-solid fa-sun hidden"></i>
                    </button>

                    <!-- Auth Buttons -->
                    <div id="auth-buttons" class="hidden sm:flex items-center space-x-4">
                        <a href="login.html" class="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors">Login</a>
                        <a href="signup.html" class="bg-primary hover:bg-violet-700 text-white px-5 py-2.5 rounded-full font-medium transition-all transform hover:-translate-y-0.5 shadow-md shadow-primary/20">Sign Up</a>
                    </div>
                    
                    <!-- User Profile Dropdown Placeholder (Visible when logged in) -->
                    <div id="user-menu" class="hidden items-center group relative cursor-pointer">
                        <div class="w-8 h-8 rounded-full bg-indigo-100 dark:bg-slate-700 flex items-center justify-center text-primary dark:text-white font-bold border-2 border-primary">
                            JD
                        </div>
                    </div>

                    <!-- Mobile Menu Button -->
                    <div class="md:hidden flex items-center">
                        <button id="mobile-menu-btn" class="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-indigo-400 focus:outline-none">
                            <i class="fa-solid fa-bars text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Mobile Menu (Hidden by default) -->
        <div id="mobile-menu" class="md:hidden hidden bg-white dark:bg-dark-800 border-t border-slate-200 dark:border-slate-700 absolute w-full shadow-lg">
            <div class="px-4 pt-2 pb-4 space-y-1">
                <a href="index.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" data-page="index.html">Home</a>
                <a href="courses.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" data-page="courses.html">Courses</a>
                <a href="dashboard.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" data-page="dashboard.html">Dashboard</a>
                <a href="contact.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" data-page="contact.html">Contact</a>
                <div class="border-t border-slate-200 dark:border-slate-700 my-2 pt-2">
                    <a href="login.html" class="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300">Login</a>
                    <a href="signup.html" class="block px-3 py-2 rounded-md text-base font-medium text-primary">Sign Up</a>
                </div>
            </div>
        </div>
    </nav>
`;

const footerHTML = `
    <!-- Footer -->
    <footer class="bg-white dark:bg-dark-900 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <!-- Brand -->
                <div class="col-span-1 md:col-span-1">
                    <div class="flex items-center gap-2 mb-4">
                        <div class="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xl">L</div>
                        <span class="font-bold text-xl tracking-tight text-slate-900 dark:text-white">LearnDepth</span>
                    </div>
                    <p class="text-slate-500 dark:text-slate-400 text-sm mb-6">
                        Empowering learners worldwide to master new skills, advance their careers, and explore new passions.
                    </p>
                    <div class="flex space-x-4">
                        <a href="#" class="text-slate-400 hover:text-primary transition-colors"><i class="fa-brands fa-twitter text-xl"></i></a>
                        <a href="#" class="text-slate-400 hover:text-primary transition-colors"><i class="fa-brands fa-github text-xl"></i></a>
                        <a href="#" class="text-slate-400 hover:text-primary transition-colors"><i class="fa-brands fa-linkedin text-xl"></i></a>
                    </div>
                </div>
                
                <!-- Links -->
                <div>
                    <h3 class="font-semibold text-slate-900 dark:text-white mb-4">Platform</h3>
                    <ul class="space-y-3 text-sm">
                        <li><a href="courses.html" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Browse Courses</a></li>
                        <li><a href="#" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Pricing</a></li>
                        <li><a href="#" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Mentors</a></li>
                    </ul>
                </div>
                
                <!-- Resources -->
                <div>
                    <h3 class="font-semibold text-slate-900 dark:text-white mb-4">Resources</h3>
                    <ul class="space-y-3 text-sm">
                        <li><a href="#" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Blog</a></li>
                        <li><a href="#" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Tutorials</a></li>
                        <li><a href="contact.html" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Support center</a></li>
                    </ul>
                </div>

                <!-- Newsletter -->
                <div>
                    <h3 class="font-semibold text-slate-900 dark:text-white mb-4">Subscribe to Newsletter</h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm mb-4">Get the latest news and articles to your inbox every month.</p>
                    <form class="flex">
                        <input type="email" placeholder="Your email" class="w-full px-4 py-2 rounded-l-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm">
                        <button type="button" class="bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-r-lg transition-colors">
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>
            <div class="border-t border-slate-200 dark:border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                <p>&copy; 2024 LearnDepth Inc. All rights reserved.</p>
                <div class="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" class="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" class="hover:text-primary transition-colors">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
`;

function injectNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
        placeholder.innerHTML = navbarHTML;
        setActiveLink();
    }
}

function injectFooter() {
    const placeholder = document.getElementById('footer-placeholder');
    if (placeholder) {
        placeholder.innerHTML = footerHTML;
    }
}

function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Desktop links
    document.querySelectorAll('.nav-link').forEach(link => {
        const isActive = link.getAttribute('data-page') === currentPage;
        link.classList.toggle('text-primary', isActive);
        link.classList.toggle('text-slate-600', !isActive);
        link.classList.toggle('dark:text-slate-300', !isActive);
    });

    // Mobile links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        const isActive = link.getAttribute('data-page') === currentPage;
        link.classList.toggle('text-primary', isActive);
        link.classList.toggle('bg-indigo-50', isActive);
        link.classList.toggle('dark:bg-slate-800/50', isActive);
        link.classList.toggle('text-slate-600', !isActive);
        link.classList.toggle('dark:text-slate-300', !isActive);
    });
}
