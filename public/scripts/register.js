const AUTH_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzRfYFwqhYOa55tZQ3s_7uxJbvokjvMstMHykGymqXJ/exec';

        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('registrationForm');
            const submitBtn = document.getElementById('submitBtn');
            const successMessage = document.getElementById('successMessage');
            const passwordInput = document.getElementById('password');
            const confirmPasswordInput = document.getElementById('confirmPassword');
            const passwordStrengthBar = document.getElementById('passwordStrengthBar');

            passwordInput.addEventListener('input', function() {
                const password = this.value;
                const strength = calculatePasswordStrength(password);
                
                passwordStrengthBar.className = 'password-strength-bar';
                if (password.length > 0) {
                    if (strength < 40) {
                        passwordStrengthBar.classList.add('password-strength-weak');
                    } else if (strength < 70) {
                        passwordStrengthBar.classList.add('password-strength-medium');
                    } else {
                        passwordStrengthBar.classList.add('password-strength-strong');
                    }
                }
            });

            form.addEventListener('submit', async function(e) {
                e.preventDefault();

                clearErrors();

                const firstName = document.getElementById('firstName').value.trim();
                const lastName = document.getElementById('lastName').value.trim();
                const email = document.getElementById('email').value.trim();
                const password = passwordInput.value;
                const confirmPassword = confirmPasswordInput.value;

                let isValid = true;

                if (!firstName) {
                    showError('firstName', 'Please enter your first name');
                    isValid = false;
                }

                if (!lastName) {
                    showError('lastName', 'Please enter your last name');
                    isValid = false;
                }

                if (!email || !isValidEmail(email)) {
                    showError('email', 'Please enter a valid email address');
                    isValid = false;
                }

                if (password.length < 8) {
                    showError('password', 'Password must be at least 8 characters');
                    isValid = false;
                }

                if (password !== confirmPassword) {
                    showError('confirmPassword', 'Passwords do not match');
                    isValid = false;
                }

                if (!isValid) return;

                submitBtn.disabled = true;
                submitBtn.classList.add('btn-disabled');
                submitBtn.innerHTML = '<span class="spinner"></span>Creating Account...';

                try {
                    await fetch(AUTH_SCRIPT_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            action: 'register',
                            firstName: firstName,
                            lastName: lastName,
                            email: email,
                            password: password
                        })
                    });

                    // With no-cors, we can't read response, so show success
                    successMessage.classList.add('show');
                    form.reset();
                    passwordStrengthBar.className = 'password-strength-bar';
                    
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 2000);

                } catch (error) {
                    console.error('Error:', error);
                    alert('Error creating account. Please try again or contact hello@pillarandpew.com');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('btn-disabled');
                    submitBtn.innerHTML = 'Create Account';
                }
            });

            function showError(fieldName, message) {
                const input = document.getElementById(fieldName);
                const errorDiv = document.getElementById(fieldName + 'Error');
                
                input.classList.add('error');
                errorDiv.textContent = message;
                errorDiv.classList.add('show');
            }

            function clearErrors() {
                const inputs = document.querySelectorAll('.form-input');
                const errors = document.querySelectorAll('.error-message');
                
                inputs.forEach(input => input.classList.remove('error'));
                errors.forEach(error => error.classList.remove('show'));
                successMessage.classList.remove('show');
            }

            function isValidEmail(email) {
                const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return regex.test(email);
            }

            function calculatePasswordStrength(password) {
                let strength = 0;
                
                if (password.length >= 8) strength += 25;
                if (password.length >= 12) strength += 25;
                if (/[a-z]/.test(password)) strength += 15;
                if (/[A-Z]/.test(password)) strength += 15;
                if (/[0-9]/.test(password)) strength += 10;
                if (/[^A-Za-z0-9]/.test(password)) strength += 10;
                
                return strength;
            }

            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        });
