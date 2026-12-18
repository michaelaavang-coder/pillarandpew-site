document.addEventListener('DOMContentLoaded', function () {
  var urlParams = new URLSearchParams(window.location.search);
  var justLoggedIn = urlParams.get('login') === 'success';
  var userData = localStorage.getItem('pillarandpew_user') || sessionStorage.getItem('pillarandpew_user');

  if (!userData) return;

  var user = JSON.parse(userData);
  var welcomeBanner = document.getElementById('welcomeBanner');
  var welcomeMessage = document.getElementById('welcomeMessage');
  if (!welcomeBanner || !welcomeMessage) return;

  if (justLoggedIn) {
    welcomeMessage.textContent = "Welcome back, " + user.firstName + "! You're now logged in.";
    welcomeBanner.style.display = 'block';
    window.history.replaceState({}, document.title, window.location.pathname);
    setTimeout(function () {
      welcomeBanner.style.transition = 'opacity 0.5s';
      welcomeBanner.style.opacity = '0';
      setTimeout(function () {
        welcomeBanner.style.display = 'none';
      }, 500);
    }, 5000);
  }

  if (typeof feather !== 'undefined') feather.replace();
});
