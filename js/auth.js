/* NEXUS open demo access v11
   Demo gate only: any non-empty username and password are accepted.
   This is NOT real authentication or website security. */
(() => {
  'use strict';

  const SESSION_KEY = 'nexus_demo_session_v1';
  const body = document.body;
  const page = body?.dataset.authPage || '';
  const isAuthPage = page === 'login' || page === 'register';

  function hasSession() {
    try { return sessionStorage.getItem(SESSION_KEY) === 'open'; }
    catch (error) { return false; }
  }

  function startDemoSession() {
    try {
      sessionStorage.setItem(SESSION_KEY, 'open');
      return sessionStorage.getItem(SESSION_KEY) === 'open';
    } catch (error) {
      console.error('NEXUS demo session could not be saved:', error);
      return false;
    }
  }

  function goToLogin() {
    const current = location.pathname + location.search + location.hash;
    const loginPath = location.pathname.includes('/pages/') ? 'login.html' : 'pages/login.html';
    location.replace(`${loginPath}?next=${encodeURIComponent(current)}`);
  }

  function safeDestination(fallback) {
    const requested = new URLSearchParams(location.search).get('next');
    if (!requested || requested.startsWith('//') || requested.includes('\\\\') || /^[a-z]+:/i.test(requested)) return fallback;
    if (requested.startsWith('/')) return requested;
    if (/^[a-z0-9._/-]+(?:[?#].*)?$/i.test(requested) && !requested.split('/').includes('..')) return requested;
    return fallback;
  }

  if (!isAuthPage && !hasSession()) {
    goToLogin();
    return;
  }

  function init() {
    const message = document.querySelector('[data-auth-message]');
    const showMessage = (value, type = 'error') => {
      if (!message) return;
      message.textContent = value;
      message.className = `auth-message ${type}`;
    };

    function prepareInputs(form) {
      form.setAttribute('autocomplete', 'off');
      const username = form.querySelector('input[name="username"]');
      const password = form.querySelector('input[name="password"]');
      [username, password].forEach(input => {
        if (!input) return;
        input.value = '';
        input.setAttribute('autocomplete', 'off');
        input.setAttribute('autocapitalize', 'none');
        input.setAttribute('spellcheck', 'false');
        input.setAttribute('autocorrect', 'off');
      });
      return { username, password };
    }

    const loginForm = document.querySelector('[data-login-form]');
    if (loginForm) {
      const fields = prepareInputs(loginForm);
      loginForm.addEventListener('submit', event => {
        event.preventDefault();
        const username = String(fields.username?.value ?? '').trim();
        const password = String(fields.password?.value ?? '');
        if (!username || !password) {
          showMessage('اكتب أي اسم مستخدم وأي كلمة مرور للمتابعة.');
          return;
        }
        if (!startDemoSession()) {
          showMessage('المتصفح منع حفظ جلسة الدخول. افتح الموقع من رابط HTTPS أو Live Server.');
          return;
        }
        showMessage('تم الدخول بنجاح، جاري فتح الموقع...', 'success');
        const destination = safeDestination('../index.html');
        location.replace(destination);
      });
    }

    const registerForm = document.querySelector('[data-register-form]');
    if (registerForm) {
      const fields = prepareInputs(registerForm);
      registerForm.addEventListener('submit', event => {
        event.preventDefault();
        const username = String(fields.username?.value ?? '').trim();
        const password = String(fields.password?.value ?? '');
        if (!username || !password) {
          showMessage('اكتب أي اسم مستخدم وأي كلمة مرور للمتابعة.');
          return;
        }
        if (!startDemoSession()) {
          showMessage('المتصفح منع حفظ جلسة الدخول. افتح الموقع من رابط HTTPS أو Live Server.');
          return;
        }
        showMessage('تم المتابعة بنجاح، جاري فتح الموقع...', 'success');
        location.replace('../index.html');
      });
    }

    const navLinks = document.querySelector('.nav-links');
    if (navLinks && !isAuthPage && hasSession() && !navLinks.querySelector('.auth-logout-item')) {
      navLinks.querySelector('.auth-login-item')?.remove();
      const item = document.createElement('li');
      item.className = 'auth-logout-item';
      const link = document.createElement('a');
      link.href = '#';
      link.textContent = 'تسجيل الخروج';
      link.addEventListener('click', event => {
        event.preventDefault();
        try { sessionStorage.removeItem(SESSION_KEY); } catch (error) {}
        goToLogin();
      });
      item.appendChild(link);
      navLinks.appendChild(item);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
