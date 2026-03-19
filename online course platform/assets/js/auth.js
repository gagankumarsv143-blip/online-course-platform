/**
 * auth.js - Handles mock authentication logic for login and signup forms
 */

document.addEventListener('DOMContentLoaded', () => {
    // Password toggler
    const togglePwdBtns = document.querySelectorAll('#toggle-pwd');
    togglePwdBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find sibling input
            const input = e.currentTarget.parentElement.querySelector('input');
            const icon = e.currentTarget.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Form Submissions
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Real-time Email Validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    emailInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const val = e.target.value;
            const errorBox = input.parentElement.querySelector('#email-error');
            
            if (val.length === 0) {
                // reset styling
                input.classList.remove('border-red-500', 'focus:ring-red-500', 'border-green-500', 'focus:ring-green-500');
                if(errorBox) errorBox.classList.add('hidden');
            } else if (!emailRegex.test(val)) {
                // invalid
                input.classList.remove('border-green-500', 'focus:ring-green-500');
                input.classList.add('border-red-500', 'focus:ring-red-500');
                if(errorBox) errorBox.classList.remove('hidden');
            } else {
                // valid
                input.classList.remove('border-red-500', 'focus:ring-red-500');
                input.classList.add('border-green-500', 'focus:ring-green-500');
                if(errorBox) errorBox.classList.add('hidden');
            }
        });
    });

    // Password Strength Meter (Signup page only)
    const signupPwdInput = document.querySelector('#signup-form #password');
    const pwdStrengthContainer = document.getElementById('pwd-strength-container');
    
    if (signupPwdInput && pwdStrengthContainer) {
        const bars = [
            document.getElementById('pwd-bar-1'),
            document.getElementById('pwd-bar-2'),
            document.getElementById('pwd-bar-3'),
            document.getElementById('pwd-bar-4')
        ];
        const textEl = document.getElementById('pwd-strength-text');
        
        signupPwdInput.addEventListener('input', (e) => {
            const val = e.target.value;
            
            if (val.length === 0) {
                pwdStrengthContainer.classList.add('hidden');
                return;
            }
            
            pwdStrengthContainer.classList.remove('hidden');
            
            let strength = 0;
            if (val.length >= 8) strength += 1;
            if (/[a-z]/.test(val) && /[A-Z]/.test(val)) strength += 1;
            if (/[0-9]/.test(val)) strength += 1;
            if (/[^a-zA-Z0-9]/.test(val)) strength += 1;
            
            // Reset colors
            bars.forEach(bar => {
                bar.className = 'h-full w-1/4 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-300';
            });
            
            let colorClass = '';
            let text = '';
            
            switch (strength) {
                case 1:
                    colorClass = 'bg-red-500';
                    text = 'Weak';
                    break;
                case 2:
                    colorClass = 'bg-orange-500';
                    text = 'Fair';
                    break;
                case 3:
                    colorClass = 'bg-blue-500';
                    text = 'Good';
                    break;
                case 4:
                    colorClass = 'bg-green-500';
                    text = 'Strong';
                    break;
                default:
                    colorClass = 'bg-red-500';
                    text = 'Very Weak';
                    strength = 1; // display at least one bar red if started typing
            }
            
            for (let i = 0; i < strength; i++) {
                bars[i].classList.remove('bg-slate-200', 'dark:bg-slate-700');
                bars[i].classList.add(colorClass);
            }
            
            textEl.textContent = text;
        });
    }
});

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorBox = document.getElementById('auth-error');
    
    // Validate
    if (!email || !password) {
        showError(errorBox, "Please fill in all fields.");
        return;
    }

    // Mock Login - Any standard email passes, must have >= 8 char pass
    if (password.length < 8) {
        showError(errorBox, "Password must be at least 8 characters.");
        return;
    }

    // "Login" User
    const mockUser = {
        id: 'usr_' + Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' '),
        email: email
    };

    localStorage.setItem('learndepth_user', JSON.stringify(mockUser));
    
    // Redirect logic
    redirectAfterAuth();
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const terms = document.getElementById('terms').checked;
    const errorBox = document.getElementById('auth-error');
    
    if (!name || !email || !password) {
        showError(errorBox, "Please fill in all fields.");
        return;
    }

    if (!terms) {
        showError(errorBox, "You must agree to the terms.");
        return;
    }

    if (password.length < 8) {
        showError(errorBox, "Password must be at least 8 characters.");
        return;
    }

    // "Signup" User
    const mockUser = {
        id: 'usr_' + Math.random().toString(36).substr(2, 9),
        name: name,
        email: email
    };

    localStorage.setItem('learndepth_user', JSON.stringify(mockUser));
    
    // Add welcome notification logic optionally, then redirect
    redirectAfterAuth();
}

function showError(box, msg) {
    box.textContent = msg;
    box.classList.remove('hidden');
    
    // Shake animation
    box.classList.add('animate-pulse');
    setTimeout(() => box.classList.remove('animate-pulse'), 500);
}

function redirectAfterAuth() {
    const urlParams = new URLSearchParams(window.location.search);
    const redirect = urlParams.get('redirect');
    
    if (redirect) {
        window.location.href = redirect;
    } else {
        window.location.href = 'dashboard.html'; // Default authed page
    }
}
