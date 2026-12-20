/* =========================================================
   MerrJep – hyrja.html (Hyr / Regjistrohu)
   Faqe shtesë, e marrë nga versioni React. Është vetëm demonstrim:
   asgjë nuk dërgohet dhe asgjë nuk ruhet.
   ========================================================= */

const DEMO_EMAIL = 'demo@merrjep.com';
const DEMO_PASSWORD = 'Demo1234';

// Email-i duhet të ketë diçka para @, pas @ dhe një pikë me prapashtesë
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

// Numri lejohet me hapësira; pa to duhet të ketë 8–15 shifra (me + opsional në fillim)
function isValidPhone(phone) {
  return /^\+?[0-9]{8,15}$/.test(phone.replace(/\s/g, ''));
}

// Shfaq ose fsheh mesazhin e gabimit poshtë një fushe
function showFieldError(input, message) {
  const errorElement = document.getElementById(input.id + '-error');
  errorElement.textContent = message;
  errorElement.hidden = message === '';
  input.classList.toggle('form-input--error', message !== '');
  input.setAttribute('aria-invalid', message !== '');
}

function setupAuthPage() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  if (!loginForm || !registerForm) return;

  const tabs = document.querySelectorAll('.auth-switch button');
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  const message = document.getElementById('auth-message');
  const switchText = document.getElementById('switch-text');
  const switchButton = document.getElementById('switch-button');

  // Ndërrimi mes skedës "Hyr" dhe "Regjistrohu"
  function setMode(mode) {
    const isLogin = mode === 'login';
    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;
    message.hidden = true;

    tabs.forEach(function (tab) {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('auth-switch__active', active);
      tab.setAttribute('aria-selected', active);
    });

    title.textContent = isLogin ? 'Mirë se u ktheve!' : 'Krijo llogarinë tënde';
    subtitle.textContent = isLogin
      ? 'Hyr për të postuar njoftime dhe për t’u shkruar shitësve.'
      : 'Regjistrimi është falas dhe zgjat më pak se një minutë.';
    switchText.textContent = isLogin ? 'Nuk keni llogari?' : 'Keni tashmë llogari?';
    switchButton.textContent = isLogin ? 'Regjistrohu' : 'Hyr';
    switchButton.dataset.mode = isLogin ? 'register' : 'login';
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setMode(tab.dataset.mode);
    });
  });
  switchButton.dataset.mode = 'register';
  switchButton.addEventListener('click', function () {
    setMode(switchButton.dataset.mode);
  });

  // Butonat "Shfaq / Fshih" te fjalëkalimet
  document.querySelectorAll('.password-field__toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      const input = document.getElementById(button.dataset.target);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.textContent = show ? 'Fshih' : 'Shfaq';
    });
  });

  function showMessage(text) {
    message.textContent = text;
    message.hidden = false;
    message.focus();
  }
  message.tabIndex = -1;

  // ---------- Hyrja ----------
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');

  document.getElementById('fill-demo').addEventListener('click', function () {
    loginEmail.value = DEMO_EMAIL;
    loginPassword.value = DEMO_PASSWORD;
  });

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let valid = true;

    if (!isValidEmail(loginEmail.value)) {
      showFieldError(loginEmail, 'Shkruani një email të vlefshëm.');
      valid = false;
    } else {
      showFieldError(loginEmail, '');
    }

    if (loginPassword.value === '') {
      showFieldError(loginPassword, 'Shkruani fjalëkalimin.');
      valid = false;
    } else if (loginEmail.value.trim().toLowerCase() === DEMO_EMAIL && loginPassword.value !== DEMO_PASSWORD) {
      showFieldError(loginPassword, 'Fjalëkalimi nuk është i saktë.');
      valid = false;
    } else {
      showFieldError(loginPassword, '');
    }

    if (!valid) {
      loginForm.querySelector('.form-input--error').focus();
      return;
    }

    showMessage('Hyrja u krye me sukses. Kjo është vetëm demonstrim: nuk ka llogari reale dhe asgjë nuk u dërgua.');
    loginForm.reset();
  });

  // ---------- Regjistrimi ----------
  const nameInput = document.getElementById('register-name');
  const emailInput = document.getElementById('register-email');
  const phoneInput = document.getElementById('register-phone');
  const passwordInput = document.getElementById('register-password');
  const confirmInput = document.getElementById('register-confirm');
  const termsInput = document.getElementById('register-terms');
  const rules = document.querySelectorAll('#password-rules li');

  // Kontrollon rregullat e fjalëkalimit dhe i shënon ato që plotësohen
  function checkPasswordRules() {
    const password = passwordInput.value;
    const results = {
      length: password.length >= 8,
      upper: /[A-Z]/.test(password),
      digit: /[0-9]/.test(password),
    };
    rules.forEach(function (rule) {
      rule.classList.toggle('password-rules__ok', results[rule.dataset.rule]);
    });
    return results.length && results.upper && results.digit;
  }
  passwordInput.addEventListener('input', checkPasswordRules);

  registerForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let valid = true;

    function check(input, condition, errorText) {
      showFieldError(input, condition ? '' : errorText);
      if (!condition) valid = false;
    }

    check(nameInput, nameInput.value.trim().length >= 3, 'Shkruani emrin dhe mbiemrin (të paktën 3 karaktere).');
    check(emailInput, isValidEmail(emailInput.value), 'Shkruani një email të vlefshëm.');
    check(phoneInput, isValidPhone(phoneInput.value), 'Shkruani një numër telefoni të vlefshëm, p.sh. +383 44 123 456.');
    check(passwordInput, checkPasswordRules(), 'Fjalëkalimi nuk i plotëson rregullat më lart.');
    check(confirmInput, confirmInput.value !== '' && confirmInput.value === passwordInput.value, 'Fjalëkalimet nuk përputhen.');
    check(termsInput, termsInput.checked, 'Duhet të pranoni kushtet e përdorimit.');

    if (!valid) {
      registerForm.querySelector('.form-input--error, [aria-invalid="true"]').focus();
      return;
    }

    const firstName = nameInput.value.trim().split(' ')[0];
    setMode('login');
    showMessage('Faleminderit, ' + firstName + '! Llogaria u krijua – por kjo është vetëm demonstrim, të dhënat nuk u ruajtën askund.');
    registerForm.reset();
    checkPasswordRules();
  });
}

setupAuthPage();
