document.addEventListener('DOMContentLoaded', function () {
  var COMMENTS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbxTX_1NtkXCOrtsHyTqjR5jjnhBvARcRQ2BMPU-A6N0h_G7Y28pSBTMU0Mw5XdoJDlR4A/exec';
  var ARTICLE_ID = window.PILLAR_ARTICLE_ID;
  var form = document.getElementById('newCommentForm');
  var submitBtn = document.getElementById('submitComment');
  var successMessage = document.getElementById('successMessage');
  var commentsList = document.getElementById('commentsList');
  var commentCount = document.getElementById('commentCount');
  var loginRequired = document.getElementById('loginRequired');

  if (!form || !ARTICLE_ID) return;

  var userData = localStorage.getItem('pillarandpew_user') || sessionStorage.getItem('pillarandpew_user');

  if (userData) {
    var user = JSON.parse(userData);
    form.style.display = 'block';
    loginRequired.style.display = 'none';
    document.getElementById('commentName').value = user.firstName + ' ' + user.lastName;
    document.getElementById('commentEmail').value = user.email;
  } else {
    form.style.display = 'none';
    loginRequired.style.display = 'block';
  }

  loadComments();

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var commentText = document.getElementById('commentText').value.trim();
    var commentName = document.getElementById('commentName').value.trim();
    var commentEmail = document.getElementById('commentEmail').value.trim();

    if (!commentText || !commentName) {
      alert('Please fill in your name and comment');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Posting...';

    try {
      await fetch(COMMENTS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          articleId: ARTICLE_ID,
          name: commentName,
          email: commentEmail,
          comment: commentText,
          timestamp: new Date().toISOString(),
        }),
      });
      successMessage.style.display = 'block';
      form.reset();
      document.getElementById('commentName').value = commentName;
      document.getElementById('commentEmail').value = commentEmail;
      setTimeout(function () {
        successMessage.style.display = 'none';
      }, 7000);
      successMessage.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
      alert('Error posting comment. Please try again or email hello@pillarandpew.com');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Post Comment';
    }
  });

  async function loadComments() {
    try {
      var response = await fetch(COMMENTS_SCRIPT_URL + '?articleId=' + encodeURIComponent(ARTICLE_ID));
      var data = await response.json();
      if (data.status === 'success' && data.comments.length > 0) {
        displayComments(data.comments);
        commentCount.textContent = data.comments.length + ' Comment' + (data.comments.length !== 1 ? 's' : '');
      }
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  }

  function displayComments(comments) {
    commentsList.innerHTML = '';
    comments.forEach(function (comment) {
      commentsList.appendChild(createCommentElement(comment));
    });
    if (typeof feather !== 'undefined') feather.replace();
  }

  function createCommentElement(comment) {
    var div = document.createElement('div');
    div.className = 'comment';
    var initials = getInitials(comment.name);
    var timeAgo = formatTimeAgo(new Date(comment.timestamp));
    div.innerHTML =
      '<div class="comment-header">' +
      '<div class="comment-avatar">' +
      initials +
      '</div>' +
      '<div><div class="comment-author">' +
      escapeHtml(comment.name) +
      '</div><div class="comment-time">' +
      timeAgo +
      '</div></div>' +
      '</div>' +
      '<div class="comment-body">' +
      escapeHtml(comment.comment).replace(/\n/g, '<br>') +
      '</div>' +
      '<div class="comment-actions">' +
      '<span class="comment-action-btn"><i data-feather="thumbs-up" class="w-4 h-4"></i> Helpful</span>' +
      '<span class="comment-action-btn"><i data-feather="message-circle" class="w-4 h-4"></i> Reply</span>' +
      '</div>';
    return div;
  }

  function getInitials(name) {
    var parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  }

  function formatTimeAgo(date) {
    var seconds = Math.floor((new Date() - date) / 1000);
    var intervals = { year: 31536000, month: 2592000, week: 604800, day: 86400, hour: 3600, minute: 60 };
    var units = Object.keys(intervals);
    for (var i = 0; i < units.length; i++) {
      var unit = units[i];
      var interval = Math.floor(seconds / intervals[unit]);
      if (interval >= 1) return interval + ' ' + unit + (interval !== 1 ? 's' : '') + ' ago';
    }
    return 'just now';
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  if (typeof feather !== 'undefined') feather.replace();
});
