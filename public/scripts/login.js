const AUTH_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzRfYFwqhYOa55tZQ3s_7uxJbvokjvMstMHykGymqXJ/exec';

        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('loginForm');
            const submitBtn = document.getElementById('submitBtn');
            const errorAlert = document.getElementById('errorAlert');
            const errorMessage = document.getElementById('errorMessage');

            const currentUser = localStorage.getItem('pillarandpew_user') || sessionStorage.getItem('pillarandpew_user');
            if (currentUser) {
                window.location.href = 'index.html';
            }

            form.addEventListener('submit', async function(e) {
                e.preventDefault();

                clearErrors();

                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                const rememberMe = document.getElementById('rememberMe').checked;

                let isValid = true;

                if (!email || !isValidEmail(email)) {
                    showError('email', 'Please enter a valid email address');
                    isValid = false;
                }

                if (!password) {
                    showError('password', 'Please enter your password');
                    isValid = false;
                }

                if (!isValid) return;

                submitBtn.disabled = true;
                submitBtn.classList.add('btn-disabled');
                submitBtn.innerHTML = '<span class="spinner"></span>Logging In...';

                try {
                    const response = await fetch(AUTH_SCRIPT_URL, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            action: 'login',
                            email: email,
                            password: password
                        })
                    });

                    const data = await response.json();

                    if (data.status === 'success') {
                        const userData = {
                            firstName: data.user.firstName,
                            lastName: data.user.lastName,
                            email: data.user.email,
                            loginTime: new Date().toISOString()
                        };

                        if (rememberMe) {
                            localStorage.setItem('pillarandpew_user', JSON.stringify(userData));
                        } else {
                            sessionStorage.setItem('pillarandpew_user', JSON.stringify(userData));
                        }

                        window.location.href = 'index.html?login=success';

                    } else {
                        showAlert(data.message || 'Login failed. Please check your credentials.');
                    }

                } catch (error) {
                    console.error('Error:', error);
                    showAlert('Error logging in. Please try again or contact hello@pillarandpew.com');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('btn-disabled');
                    submitBtn.innerHTML = 'Login';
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
                errorAlert.classList.remove('show');
            }

            function showAlert(message) {
                errorMessage.textContent = message;
                errorAlert.classList.add('show');
                errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            function isValidEmail(email) {
                const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return regex.test(email);
            }

            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        });
