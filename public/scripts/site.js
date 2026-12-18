(function () {
  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function replaceFeather() {
    if (window.feather) window.feather.replace();
  }

  ready(function () {
    var raw = localStorage.getItem('pillarandpew_user') || sessionStorage.getItem('pillarandpew_user');
    var user = null;
    try {
      user = raw ? JSON.parse(raw) : null;
    } catch (e) {
      user = null;
    }

    var loginLink = document.getElementById('loginLink');
    var mobileLoginLink = document.getElementById('mobileLoginLink');
    var logoutBtn = document.getElementById('logoutBtn');
    var mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
    var userWelcome = document.getElementById('userWelcome');
    var mobileUserWelcome = document.getElementById('mobileUserWelcome');

    function handleLogout(e) {
      e.preventDefault();
      localStorage.removeItem('pillarandpew_user');
      sessionStorage.removeItem('pillarandpew_user');
      window.location.href = '/index.html';
    }

    if (user && user.firstName) {
      if (loginLink) loginLink.hidden = true;
      if (mobileLoginLink) mobileLoginLink.hidden = true;
      if (userWelcome) {
        userWelcome.hidden = false;
        userWelcome.textContent = 'Welcome, ' + user.firstName;
      }
      if (mobileUserWelcome) {
        mobileUserWelcome.hidden = false;
        mobileUserWelcome.textContent = 'Welcome, ' + user.firstName;
      }
      if (logoutBtn) {
        logoutBtn.hidden = false;
        logoutBtn.addEventListener('click', handleLogout);
      }
      if (mobileLogoutBtn) {
        mobileLogoutBtn.hidden = false;
        mobileLogoutBtn.addEventListener('click', handleLogout);
      }
    }

    var mobileMenuBtn = document.getElementById('mobile-menu-btn');
    var mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
      function setMenuOpen(isOpen) {
        mobileMenu.classList.toggle('hidden', !isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        var icon = mobileMenuBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-feather', isOpen ? 'x' : 'menu');
          replaceFeather();
        }
      }

      mobileMenuBtn.addEventListener('click', function () {
        setMenuOpen(mobileMenu.classList.contains('hidden'));
      });
      mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) entry.target.classList.add('section-animate');
          });
        },
        { threshold: 0.1 }
      );
      document.querySelectorAll('section').forEach(function (section) {
        observer.observe(section);
      });
    }

    document.querySelectorAll('a[href*="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = anchor.getAttribute('href') || '';
        if (href === '#') return;
        var url;
        try {
          url = new URL(anchor.href, window.location.href);
        } catch (err) {
          return;
        }
        if (url.pathname !== window.location.pathname || !url.hash) return;
        var target = document.querySelector(url.hash);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    replaceFeather();
  });

  window.addEventListener('load', function () {
    setTimeout(replaceFeather, 100);
  });
})();
