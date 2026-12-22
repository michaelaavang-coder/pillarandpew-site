(function () {
  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var bars = document.querySelectorAll('[data-share-bar]');
    if (!bars.length) return;

    var canNativeShare = typeof navigator.share === 'function';

    bars.forEach(function (bar) {
      var copyBtn = bar.querySelector('[data-share-copy]');
      var status = bar.querySelector('[data-share-status]');
      var nativeItem = bar.querySelector('[data-share-native]');
      var nativeBtn = bar.querySelector('[data-share-native-btn]');
      var url = bar.getAttribute('data-share-url') || window.location.href;
      var title = bar.getAttribute('data-share-title') || document.title;
      var text = bar.getAttribute('data-share-text') || '';
      var resetTimer = 0;

      function setStatus(message) {
        if (!status) return;
        status.textContent = message;
        window.clearTimeout(resetTimer);
        if (message) {
          resetTimer = window.setTimeout(function () {
            status.textContent = '';
          }, 1800);
        }
      }

      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var done = function () {
            copyBtn.textContent = 'Copied';
            setStatus('Link copied');
            window.setTimeout(function () {
              copyBtn.textContent = 'Copy link';
            }, 1600);
          };

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(done).catch(function () {
              window.prompt('Copy this link', url);
            });
          } else {
            window.prompt('Copy this link', url);
          }
        });
      }

      if (canNativeShare && nativeItem && nativeBtn) {
        nativeItem.hidden = false;
        nativeBtn.addEventListener('click', function () {
          navigator
            .share({
              title: title,
              text: text,
              url: url,
            })
            .catch(function () {});
        });
      }
    });
  });
})();
