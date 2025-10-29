// Login/Register Form Toggle and Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Theme detection and application
    applySavedTheme();

    // Form toggle functionality
    const loginToggle = document.getElementById('loginToggle');
    const registerToggle = document.getElementById('registerToggle');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginToggle && registerToggle && loginForm && registerForm) {
        loginToggle.addEventListener('click', function() {
            switchToLogin();
        });

        registerToggle.addEventListener('click', function() {
            switchToRegister();
        });
    }

    // Form submissions
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Password toggle functionality
    setupPasswordToggles();

    // Form validation
    setupFormValidation();
});

// Theme application function
function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// Form switching functions
function switchToLogin() {
    const loginToggle = document.getElementById('loginToggle');
    const registerToggle = document.getElementById('registerToggle');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginToggle && registerToggle && loginForm && registerForm) {
        loginToggle.classList.add('active');
        registerToggle.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    }
}

function switchToRegister() {
    const loginToggle = document.getElementById('loginToggle');
    const registerToggle = document.getElementById('registerToggle');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginToggle && registerToggle && loginForm && registerForm) {
        registerToggle.classList.add('active');
        loginToggle.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    }
}

// Password toggle functionality
function setupPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.input-action');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.type === 'password') {
                input.type = 'text';
                this.innerHTML = '<i class="ph ph-eye-slash"></i>';
            } else if (input && input.type === 'text') {
                input.type = 'password';
                this.innerHTML = '<i class="ph ph-eye"></i>';
            }
        });
    });
}

// Form validation setup
function setupFormValidation() {
    // Real-time validation for mobile number
    const mobileInput = document.getElementById('mobileNumber');
    if (mobileInput) {
        mobileInput.addEventListener('input', function() {
            validateMobileNumber(this);
        });
    }

    // Password confirmation validation
    const confirmPassword = document.getElementById('confirmPassword');
    const registerPassword = document.getElementById('registerPassword');

    if (confirmPassword && registerPassword) {
        confirmPassword.addEventListener('input', function() {
            validatePasswordMatch();
        });

        registerPassword.addEventListener('input', function() {
            if (confirmPassword.value) {
                validatePasswordMatch();
            }
        });
    }
}

// Mobile number validation
function validateMobileNumber(input) {
    const value = input.value;
    const isValid = /^[6-9][0-9]{9}$/.test(value);

    const formGroup = input.closest('.form-group');
    removeValidationClasses(formGroup);

    if (value && !isValid) {
        formGroup.classList.add('error');
        showErrorMessage(formGroup, 'Please enter a valid 10-digit mobile number starting with 6-9');
    } else if (value && isValid) {
        formGroup.classList.add('success');
        removeErrorMessage(formGroup);
    } else {
        removeErrorMessage(formGroup);
    }
}

// Password match validation
function validatePasswordMatch() {
    const password = document.getElementById('registerPassword');
    const confirmPassword = document.getElementById('confirmPassword');

    if (!password || !confirmPassword) return;

    const formGroup = confirmPassword.closest('.form-group');
    removeValidationClasses(formGroup);

    if (confirmPassword.value && password.value !== confirmPassword.value) {
        formGroup.classList.add('error');
        showErrorMessage(formGroup, 'Passwords do not match');
    } else if (confirmPassword.value && password.value === confirmPassword.value) {
        formGroup.classList.add('success');
        removeErrorMessage(formGroup);
    } else {
        removeErrorMessage(formGroup);
    }
}

// Validation helper functions
function removeValidationClasses(element) {
    element.classList.remove('error', 'success');
}

function showErrorMessage(formGroup, message) {
    removeErrorMessage(formGroup);
    const errorDiv = document.createElement('span');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    formGroup.appendChild(errorDiv);
}

function removeErrorMessage(formGroup) {
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Form submission handlers
function handleLogin(event) {
    event.preventDefault();

    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Basic validation
    if (!identifier || !password) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);

    // Simulate login process (replace with actual authentication)
    setTimeout(() => {
        // For demo purposes, accept any email/mobile and password
        if (password.length >= 6) {
            showNotification('Login successful! Redirecting...', 'success');

            // Store login info if remember me is checked
            if (rememberMe) {
                localStorage.setItem('userIdentifier', identifier);
                localStorage.setItem('rememberMe', 'true');
            }

            // Redirect after successful login
            setTimeout(() => {
                window.location.href = 'settings.php'; // Redirect to dashboard
            }, 1500);
        } else {
            showNotification('Invalid credentials. Please try again.', 'error');
        }

        setLoadingState(submitBtn, false);
    }, 2000);
}

function handleRegister(event) {
    event.preventDefault();

    const businessName = document.getElementById('businessName').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value;
    const mobileNumber = document.getElementById('mobileNumber').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if (!businessName || !city || !state || !mobileNumber || !email || !password || !confirmPassword) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (password.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return;
    }

    if (!/^[6-9][0-9]{9}$/.test(mobileNumber)) {
        showNotification('Please enter a valid mobile number', 'error');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);

    // Simulate registration process
    setTimeout(() => {
        // Store registration data (in real app, this would be sent to server)
        const userData = {
            businessName,
            city,
            state,
            mobileNumber,
            email,
            registeredAt: new Date().toISOString()
        };

        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('isRegistered', 'true');

        showNotification('Registration successful! Welcome to allbooks.in', 'success');

        // Switch to login form after successful registration
        setTimeout(() => {
            switchToLogin();
            // Pre-fill the login form with the registered email
            document.getElementById('loginIdentifier').value = email;
        }, 1500);

        setLoadingState(submitBtn, false);
    }, 2500);
}

// Utility functions
function setLoadingState(button, isLoading) {
    if (isLoading) {
        button.classList.add('loading');
        button.disabled = true;
        button.innerHTML = '<i class="ph ph-spinner-gap btn-loading"></i> Processing...';
    } else {
        button.classList.remove('loading');
        button.disabled = false;
        button.innerHTML = button.getAttribute('data-original-text') || button.innerHTML.replace('Processing...', button.textContent.split('Processing...')[1] || 'Submit');
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="ph ph-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="ph ph-x"></i>
        </button>
    `;

    // Add to notification container
    const container = document.getElementById('notificationContainer') || createNotificationContainer();
    container.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'x-circle',
        warning: 'warning',
        info: 'info'
    };
    return icons[type] || 'info';
}

function createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notificationContainer';
    container.className = 'notification-container';
    document.body.appendChild(container);
    return container;
}

// Forgot Password functionality
document.addEventListener('DOMContentLoaded', function() {
    const forgotPasswordLink = document.querySelector('.forgot-password-link');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Password reset functionality coming soon! Please contact support.', 'info');
        });
    }
});

// Google OAuth simulation
function handleGoogleLogin() {
    showNotification('Google login integration coming soon!', 'info');
}

// OTP Input Functionality
function setupOTPInputs() {
    const otpInputs = document.querySelectorAll('.otp-input');

    otpInputs.forEach((input, index) => {
        input.addEventListener('input', function(e) {
            // Allow only numbers
            this.value = this.value.replace(/[^0-9]/g, '');

            // Auto focus next input
            if (this.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', function(e) {
            // Handle backspace
            if (e.key === 'Backspace' && !this.value && index > 0) {
                otpInputs[index - 1].focus();
            }

            // Handle left/right arrow keys
            if (e.key === 'ArrowLeft' && index > 0) {
                e.preventDefault();
                otpInputs[index - 1].focus();
            }

            if (e.key === 'ArrowRight' && index < otpInputs.length - 1) {
                e.preventDefault();
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pasteData = e.clipboardData.getData('text').replace(/[^0-9]/g, '');

            if (pasteData.length >= 6) {
                otpInputs.forEach((input, i) => {
                    if (i < 6) {
                        input.value = pasteData[i] || '';
                    }
                });
                otpInputs[5].focus();
            }
        });
    });
}

// Verify Form Submission
function setupVerifyForm() {
    const verifyForm = document.getElementById('verifyForm');
    const resendBtn = document.getElementById('resendBtn');
    const changeEmailBtn = document.getElementById('changeEmailBtn');

    if (verifyForm) {
        verifyForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const otpInputs = document.querySelectorAll('.otp-input');
            const otpCode = Array.from(otpInputs).map(input => input.value).join('');

            if (otpCode.length !== 6) {
                showNotification('Please enter the complete 6-digit code', 'error');
                return;
            }

            // Show loading state
            const submitBtn = verifyForm.querySelector('button[type="submit"]');
            setLoadingState(submitBtn, true);

            // Simulate verification process
            setTimeout(() => {
                if (otpCode === '123456') { // Demo success code
                    showNotification('Account verified successfully! Welcome to allbooks.in', 'success');
                    setTimeout(() => {
                        window.location.href = 'settings.php'; // Redirect to dashboard
                    }, 1500);
                } else {
                    showNotification('Invalid verification code. Please try again.', 'error');
                }
                setLoadingState(submitBtn, false);
            }, 2000);
        });
    }

    if (resendBtn) {
        resendBtn.addEventListener('click', function() {
            setLoadingState(this, true);

            setTimeout(() => {
                showNotification('Verification code sent successfully!', 'success');
                setLoadingState(this, false);

                // Disable resend button for 30 seconds
                this.disabled = true;
                let countdown = 30;
                const originalText = this.innerHTML;

                const countdownInterval = setInterval(() => {
                    this.innerHTML = `<i class="ph ph-arrow-clockwise"></i> Resend in ${countdown}s`;
                    countdown--;

                    if (countdown < 0) {
                        clearInterval(countdownInterval);
                        this.innerHTML = originalText;
                        this.disabled = false;
                    }
                }, 1000);
            }, 1500);
        });
    }

    if (changeEmailBtn) {
        changeEmailBtn.addEventListener('click', function() {
            showNotification('Email change functionality coming soon!', 'info');
        });
    }
}

// Set user email display
function setUserEmail() {
    const userEmailElement = document.getElementById('userEmail');
    const userData = localStorage.getItem('userData');

    if (userEmailElement && userData) {
        const data = JSON.parse(userData);
        userEmailElement.textContent = data.email || 'user@example.com';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already registered and pre-fill forms
    const isRegistered = localStorage.getItem('isRegistered');
    const userData = localStorage.getItem('userData');

    if (isRegistered && userData) {
        const data = JSON.parse(userData);
        // Pre-fill register form with stored data
        const businessName = document.getElementById('businessName');
        const city = document.getElementById('city');
        const state = document.getElementById('state');
        const mobileNumber = document.getElementById('mobileNumber');
        const registerEmail = document.getElementById('registerEmail');

        if (businessName) businessName.value = data.businessName || '';
        if (city) city.value = data.city || '';
        if (state) state.value = data.state || '';
        if (mobileNumber) mobileNumber.value = data.mobileNumber || '';
        if (registerEmail) registerEmail.value = data.email || '';
    }

    // Check for remember me
    const rememberMe = localStorage.getItem('rememberMe');
    const userIdentifier = localStorage.getItem('userIdentifier');

    if (rememberMe && userIdentifier) {
        const loginIdentifier = document.getElementById('loginIdentifier');
        const rememberMeCheckbox = document.getElementById('rememberMe');

        if (loginIdentifier) loginIdentifier.value = userIdentifier;
        if (rememberMeCheckbox) rememberMeCheckbox.checked = true;
    }

    // Setup verify page functionality
    setupOTPInputs();
    setupVerifyForm();
    setUserEmail();
});