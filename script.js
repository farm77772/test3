document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const showPassword = document.getElementById('showPassword');
    const submitButton = document.getElementById('submitButton');

    const firstNameError = document.getElementById('firstNameError');
    const lastNameError = document.getElementById('lastNameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    const validationStatus = {
        firstName: false,
        lastName: false,
        email: false,
        password: false
    };

    const validateName = (nameInput, errorElement) => {
        const value = nameInput.value.trim();
        const nameRegex = /^[A-ZА-ЯІЇЄҐ][a-zA-Zа-яА-ЯіІїЇєЄґҐ']+$/;

        if (value === "") {
            errorElement.textContent = "Поле обов'язкове для заповнення.";
            nameInput.classList.add('invalid');
            nameInput.classList.remove('valid');
            return false;
        } else if (!/^[A-ZА-ЯІЇЄҐ]/.test(value)) {
            errorElement.textContent = "Має починатися з великої літери.";
            nameInput.classList.add('invalid');
            nameInput.classList.remove('valid');
            return false;
        } else if (!nameRegex.test(value)) {
            errorElement.textContent = "Допускаються лише українські чи англійські літери.";
            nameInput.classList.add('invalid');
            nameInput.classList.remove('valid');
            return false;
        } else {
            errorElement.textContent = "";
            nameInput.classList.add('valid');
            nameInput.classList.remove('invalid');
            return true;
        }
    };

    const validateEmail = () => {
        const value = email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {
            emailError.textContent = "Поле обов'язкове для заповнення.";
            email.classList.add('invalid');
            email.classList.remove('valid');
            return false;
        } else if (!emailRegex.test(value)) {
            emailError.textContent = "Невірний формат e-mail.";
            email.classList.add('invalid');
            email.classList.remove('valid');
            return false;
        } else {
            emailError.textContent = "";
            email.classList.add('valid');
            email.classList.remove('invalid');
            return true;
        }
    };

    const validatePassword = () => {
        const value = password.value;
        let errors = [];

        if (value.length < 8) {
            errors.push("Мінімум 8 символів.");
        }
        if (!/[A-ZА-ЯІЇЄҐ]/.test(value)) {
            errors.push("Щонайменше одну велику літеру.");
        }
        if (!/[a-zа-яієїґ]/.test(value)) {
            errors.push("Щонайменше одну маленьку літеру.");
        }
        if (!/\d/.test(value)) {
            errors.push("Щонайменше одну цифру.");
        }
        if (!/[!@#$%^&*]/.test(value)) {
            errors.push("Щонайменше один спеціальний символ (!@#$%^&*).");
        }

        if (errors.length > 0) {
            passwordError.textContent = errors.join(' ');
            password.classList.add('invalid');
            password.classList.remove('valid');
            return false;
        } else {
            passwordError.textContent = "";
            password.classList.add('valid');
            password.classList.remove('invalid');
            return true;
        }
    };

    const checkFormValidity = () => {
        const isFormValid = Object.values(validationStatus).every(status => status === true);
        submitButton.disabled = !isFormValid;
    };

    firstName.addEventListener('input', () => {
        validationStatus.firstName = validateName(firstName, firstNameError);
        checkFormValidity();
    });

    lastName.addEventListener('input', () => {
        validationStatus.lastName = validateName(lastName, lastNameError);
        checkFormValidity();
    });

    email.addEventListener('input', () => {
        validationStatus.email = validateEmail();
        checkFormValidity();
    });

    password.addEventListener('input', () => {
        validationStatus.password = validatePassword();
        checkFormValidity();
    });

    showPassword.addEventListener('change', () => {
        password.type = showPassword.checked ? 'text' : 'password';
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 

        validationStatus.firstName = validateName(firstName, firstNameError);
        validationStatus.lastName = validateName(lastName, lastNameError);
        validationStatus.email = validateEmail();
        validationStatus.password = validatePassword();
        checkFormValidity();

        if (submitButton.disabled) {
            alert("Будь ласка, заповніть всі поля коректно.");
        } else {
            const formData = {
                firstName: firstName.value.trim(),
                lastName: lastName.value.trim(),
                email: email.value.trim(),
                password: password.value 
            };

            console.log("Дані форми:", formData);
            alert(`Реєстрація успішна!\nІм'я: ${formData.firstName}\nПрізвище: ${formData.lastName}\nEmail: ${formData.email}`);
            
            form.reset();
            Object.keys(validationStatus).forEach(key => {
                document.getElementById(key).classList.remove('valid', 'invalid');
                validationStatus[key] = false;
            });
            checkFormValidity();
        }
    });
});