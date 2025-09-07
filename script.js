// ----- Dark Mode Toggle -----
const darkModeBtn = document.getElementById('darkModeBtn');
darkModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// ----- Counter Game -----
let count = 0;
const incrementBtn = document.getElementById('incrementBtn');
const countDisplay = document.getElementById('count');
incrementBtn.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
});

// ----- FAQ Section (Collapsible) -----
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        answer.classList.toggle('visible');
    });
});

// ----- Form Validation -----
const signupForm = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Name validation
    if(nameInput.value.trim() === '') {
        nameError.textContent = 'Name is required';
        isValid = false;
    } else { nameError.textContent = ''; }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(emailInput.value)) {
        emailError.textContent = 'Enter a valid email';
        isValid = false;
    } else { emailError.textContent = ''; }

    // Password validation
    if(passwordInput.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        isValid = false;
    } else { passwordError.textContent = ''; }

    if(isValid) {
        formSuccess.textContent = 'Form submitted successfully!';
        signupForm.reset();
    } else {
        formSuccess.textContent = '';
    }
});

// ----- Dropdown Menu -----
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

dropdownBtn.addEventListener('click', () => {
    dropdownMenu.classList.toggle('show');
});

// Close dropdown if clicked outside
window.addEventListener('click', (e) => {
    if(!e.target.matches('#dropdownBtn')) {
        dropdownMenu.classList.remove('show');
    }
});

// ----- Tabbed Interface -----
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        // Activate clicked tab
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});
