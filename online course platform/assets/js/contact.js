/**
 * contact.js - Logic for validation on the Contact Us form.
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', handleContactSubmit);
    }
});

function handleContactSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('[id^="err-"]').forEach(el => el.classList.add('hidden'));
    
    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;

    // Validate First Name
    if (!firstName) {
        showError('err-first-name');
        isValid = false;
    }
    
    // Validate Last Name
    if (!lastName) {
        showError('err-last-name');
        isValid = false;
    }

    // Validate Email (Basic Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showError('err-email');
        isValid = false;
    }

    // Validate Subject
    if (!subject) {
        showError('err-subject');
        isValid = false;
    }

    // Validate Message
    if (!message) {
        showError('err-message');
        isValid = false;
    }

    if (isValid) {
        // Mock Success
        const btn = document.getElementById('submit-btn');
        btn.innerHTML = '<i class="fa-solid fa-spinner animate-spin"></i> Sending...';
        btn.disabled = true;
        
        // Timeout to simulate request
        setTimeout(() => {
            const formObj = document.getElementById('contact-form');
            formObj.reset();
            
            document.getElementById('contact-success').classList.remove('hidden');
            
            btn.innerHTML = 'Send Message';
            btn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                document.getElementById('contact-success').classList.add('hidden');
            }, 5000);
            
        }, 1500);
    }
}

function showError(id) {
    const el = document.getElementById(id);
    if (el) {
        el.classList.remove('hidden');
        // Visual shake on input
        const inputId = id.replace('err-', '');
        const input = document.getElementById(inputId);
        if (input) {
            input.classList.remove('border-slate-300', 'dark:border-slate-600', 'focus:ring-primary');
            input.classList.add('border-red-500', 'focus:ring-red-500', 'animate-pulse');
            setTimeout(() => {
                input.classList.remove('animate-pulse');
                // Revert borders slightly after shake to look correct but still red
                input.classList.add('border-red-300');
            }, 400);
            
            // Revert border completely on input
            input.addEventListener('input', function revert() {
                input.classList.remove('border-red-500', 'border-red-300', 'focus:ring-red-500');
                input.classList.add('border-slate-300', 'dark:border-slate-600', 'focus:ring-primary');
                document.getElementById(id).classList.add('hidden');
                input.removeEventListener('input', revert);
            });
        }
    }
}
