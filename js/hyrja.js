/* =========================================================
   MerrJep – hyrja.html (Hyr / Regjistrohu / Llogaria ime)
   Llogaritë ruhen në shfletues me funksionet e js/llogaria.js.
   ========================================================= */

const MONTH_NAMES = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];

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

// Faqja ku kthehet përdoruesi pas hyrjes (?kthehu=posto.html).
// Lejohen vetëm faqet tona, jo adresa të jashtme.
function getReturnPage() {
  const page = new URLSearchParams(window.location.search).get('kthehu');
  return page && /^[a-z]+\.html(\?[a-z0-9=&-]*)?$/.test(page) ? page : '';
}

// Plotëson një listë <ul> me linqe; tregon tekstin "bosh" kur s'ka asgjë
function fillList(listId, items) {
  const list = document.getElementById(listId);
  list.innerHTML = '';
  items.forEach(function (item) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.text;
    const note = document.createElement('span');
    note.textContent = item.note;
    li.append(link, note);
    list.appendChild(li);
  });
  document.getElementById(listId + '-count').textContent = items.length;
  document.getElementById(listId + '-empty').hidden = items.length > 0;
}

function setupAuthPage() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  if (!loginForm || !registerForm) return;

  const switcher = document.querySelector('.auth-switch');
  const tabs = switcher.querySelectorAll('button');
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  const message = document.getElementById('auth-message');
  const footer = document.getElementById('auth-footer');
  const switchText = document.getElementById('switch-text');
  const switchButton = document.getElementById('switch-button');
  const accountPanel = document.getElementById('account-panel');
  message.tabIndex = -1;

  function showMessage(text) {
    message.textContent = text;
    message.hidden = false;
  }

  // Ndërrimi mes skedës "Hyr" dhe "Regjistrohu"
  function setMode(mode) {
    const isLogin = mode === 'login';
    switcher.hidden = false;
    footer.hidden = false;
    accountPanel.hidden = true;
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

  // Paneli "Llogaria ime" për përdoruesin e kyçur
  function showAccount(user) {
    switcher.hidden = true;
    footer.hidden = true;
    loginForm.hidden = true;
    registerForm.hidden = true;
    accountPanel.hidden = false;

    const created = new Date(user.createdAt);
    title.textContent = 'Llogaria ime';
    subtitle.textContent = 'Jeni të kyçur si ' + user.name + '.';
    document.getElementById('account-avatar').textContent = userInitials(user.name);
    document.getElementById('account-name').textContent = user.name;
    document.getElementById('account-since').textContent =
      'Anëtar që nga ' + MONTH_NAMES[created.getMonth()] + ' ' + created.getFullYear();
    document.getElementById('account-email').textContent = user.email;
    document.getElementById('account-phone').textContent = user.phone;

    // Njoftimet e postuara nga ky përdorues
    fillList('my-listings', getUserListings().filter(function (listing) {
      return listing.ownerEmail === user.email;
    }).reverse().map(function (listing) {
      return {
        href: 'njoftimi.html?id=' + listing.id,
        text: listing.title,
        note: listing.price.toLocaleString('en-US') + ' € · ' + timeAgo(listing.createdAt),
      };
    }));

    // Aplikimet për punë (js/pune.js)
    fillList('my-applications', readStorage('merrjep-applications', []).filter(function (application) {
      return application.userEmail === user.email;
    }).reverse().map(function (application) {
      return {
        href: 'pune.html',
        text: application.jobTitle,
        note: application.company + ' · ' + timeAgo(application.date),
      };
    }));
  }

  // Pas hyrjes ose regjistrimit: kthehu te faqja nga erdhi përdoruesi (nëse ka)
  function finishLogin(user, text) {
    loginUser(user.email);
    const returnPage = getReturnPage();
    if (returnPage) {
      window.location.href = returnPage;
      return;
    }
    showAccount(user);
    showMessage(text);
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setMode(tab.dataset.mode);
    });
  });
  switchButton.addEventListener('click', function () {
    setMode(switchButton.dataset.mode);
  });

  document.getElementById('logout-button').addEventListener('click', function () {
    logoutUser();
    setMode('login');
    showMessage('Dolët nga llogaria.');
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

  // ---------- Hyrja ----------
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');

  document.getElementById('fill-demo').addEventListener('click', function () {
    loginEmail.value = DEMO_USER.email;
    loginPassword.value = DEMO_USER.password;
  });

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const user = isValidEmail(loginEmail.value) ? findUser(loginEmail.value) : null;
    let valid = true;

    if (!isValidEmail(loginEmail.value)) {
      showFieldError(loginEmail, 'Shkruani një email të vlefshëm.');
      valid = false;
    } else if (!user) {
      showFieldError(loginEmail, 'Nuk ka llogari me këtë email. Regjistrohuni më parë.');
      valid = false;
    } else {
      showFieldError(loginEmail, '');
    }

    if (loginPassword.value === '') {
      showFieldError(loginPassword, 'Shkruani fjalëkalimin.');
      valid = false;
    } else if (user && loginPassword.value !== user.password) {
      showFieldError(loginPassword, 'Fjalëkalimi nuk është i saktë.');
      valid = false;
    } else {
      showFieldError(loginPassword, '');
    }

    if (!valid) {
      loginForm.querySelector('.form-input--error').focus();
      return;
    }

    loginForm.reset();
    finishLogin(user, 'Mirë se u ktheve, ' + user.name.split(' ')[0] + '!');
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
    if (!isValidEmail(emailInput.value)) {
      check(emailInput, false, 'Shkruani një email të vlefshëm.');
    } else {
      check(emailInput, !findUser(emailInput.value), 'Ekziston tashmë një llogari me këtë email.');
    }
    check(phoneInput, isValidPhone(phoneInput.value), 'Shkruani një numër telefoni të vlefshëm, p.sh. +383 44 123 456.');
    check(passwordInput, checkPasswordRules(), 'Fjalëkalimi nuk i plotëson rregullat më lart.');
    check(confirmInput, confirmInput.value !== '' && confirmInput.value === passwordInput.value, 'Fjalëkalimet nuk përputhen.');
    check(termsInput, termsInput.checked, 'Duhet të pranoni kushtet e përdorimit.');

    if (!valid) {
      registerForm.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    // Llogaria e re ruhet dhe përdoruesi kyçet menjëherë
    const user = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim().toLowerCase(),
      phone: phoneInput.value.trim(),
      password: passwordInput.value,
      createdAt: new Date().toISOString(),
    };
    const users = getUsers();
    users.push(user);
    saveUsers(users);

    registerForm.reset();
    checkPasswordRules();
    finishLogin(user, 'Mirë se erdhe, ' + user.name.split(' ')[0] + '! Llogaria jote u krijua me sukses.');
  });

  // Nëse përdoruesi është tashmë i kyçur, shfaqet llogaria e tij
  const currentUser = getCurrentUser();
  if (currentUser) {
    showAccount(currentUser);
  } else {
    setMode('login');
    if (getReturnPage()) showMessage('Hyni ose regjistrohuni për të vazhduar.');
  }
}

setupAuthPage();
