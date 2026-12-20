/* =========================================================
   MerrJep – JavaScript-i i përbashkët për të tri faqet.
   Çdo funksion kontrollon fillimisht nëse elementet e tij
   ekzistojnë në faqen aktuale; nëse jo, nuk bën asgjë.

   A. Kërkimi dhe filtrimi i njoftimeve   (katalogu.html)
   B. Formulari interaktiv i kontaktit    (kontakti.html)
   C. Lista e të preferuarave (♡)         (katalogu.html)
   ========================================================= */

// Ndihmëse: kthen tekstin me shkronja të vogla dhe pa ë/ç,
// që "Biçikletë" të gjendet edhe kur shkruhet "biciklete".
function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/* ---------------------------------------------------------
   A. KËRKIMI SIPAS TITULLIT + FILTRIMI SIPAS KATEGORISË
   --------------------------------------------------------- */
function setupSearch() {
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  if (!searchForm || !searchInput) return;

  const cards = document.querySelectorAll('#listing-grid .listing-card');
  const categoryButtons = document.querySelectorAll('.catalog__pills .pill');
  const resultsCount = document.getElementById('results-count');
  const noResults = document.getElementById('no-results');
  const showAllButtons = document.querySelectorAll('.js-show-all');

  let activeCategory = 'te-gjitha';

  // Shfaq vetëm kartelat që përputhen me tekstin DHE me kategorinë
  function applyFilters() {
    const query = normalizeText(searchInput.value);
    let visibleCount = 0;

    cards.forEach(function (card) {
      const title = normalizeText(card.querySelector('.listing-card__title').textContent);
      const matchesText = title.includes(query);
      const matchesCategory = activeCategory === 'te-gjitha' || card.dataset.category === activeCategory;
      const isVisible = matchesText && matchesCategory;

      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount++;
      }
    });

    resultsCount.innerHTML = '<strong>' + visibleCount + '</strong> ' + (visibleCount === 1 ? 'njoftim' : 'njoftime');
    // Mesazhi "Nuk u gjet asnjë njoftim" shfaqet vetëm kur nuk ka rezultate
    noResults.hidden = visibleCount !== 0;
  }

  // Ndryshon kategorinë aktive dhe ngjyros butonin përkatës
  function setCategory(category) {
    activeCategory = category;
    categoryButtons.forEach(function (button) {
      const isActive = button.dataset.category === category;
      button.classList.toggle('pill--active', isActive);
      button.setAttribute('aria-pressed', isActive);
    });
    applyFilters();
  }

  // Kthen të gjitha kartelat: pastron tekstin dhe zgjedh "Të gjitha"
  function showAll() {
    searchInput.value = '';
    setCategory('te-gjitha');
    searchInput.focus();
  }

  searchInput.addEventListener('input', applyFilters);

  // Enter në fushën e kërkimit nuk duhet ta rifreskojë faqen
  searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    applyFilters();
  });

  categoryButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setCategory(button.dataset.category);
    });
  });

  showAllButtons.forEach(function (button) {
    button.addEventListener('click', showAll);
  });

  // Kërkimi nga header-i/ballina (?q=...) dhe kategoria (?kategoria=...) vijnë nga adresa
  const params = new URLSearchParams(window.location.search);
  searchInput.value = params.get('q') || '';
  setCategory(params.get('kategoria') || 'te-gjitha');
}

/* ---------------------------------------------------------
   B. FORMULARI INTERAKTIV I KONTAKTIT
   HTML-ja kontrollon fushat "required" dhe formatin bazë të email-it.
   JavaScript-i shton kontrolle shtesë pas trim().
   --------------------------------------------------------- */
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const summary = document.getElementById('form-summary');

  // Shfaq ose fsheh mesazhin e gabimit poshtë një fushe
  function setError(input, message) {
    const errorElement = document.getElementById(input.id + '-error');
    errorElement.textContent = message;
    errorElement.hidden = message === '';
    input.classList.toggle('form-input--error', message !== '');
    input.setAttribute('aria-invalid', message !== '');
  }

  // Kontrollon të gjitha fushat dhe kthen true nëse janë në rregull
  function validateForm() {
    const name = form.emri.value.trim();
    const email = form.email.value.trim();
    const topic = form.tema.value;
    const message = form.mesazhi.value.trim();
    let isValid = true;

    if (name.length < 3) {
      setError(form.emri, 'Emri duhet të ketë të paktën 3 karaktere (pa hapësirat në fillim e në fund).');
      isValid = false;
    } else {
      setError(form.emri, '');
    }

    // HTML-ja pranon edhe "ana@shkolla"; këtu kërkojmë edhe pikën te domeni (p.sh. ".com")
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      setError(form.email, 'Shkruani një email të vlefshëm, p.sh. emri@shembull.com.');
      isValid = false;
    } else {
      setError(form.email, '');
    }

    if (topic === '') {
      setError(form.tema, 'Zgjidhni temën e mesazhit.');
      isValid = false;
    } else {
      setError(form.tema, '');
    }

    if (message.length < 10) {
      setError(form.mesazhi, 'Mesazhi duhet të ketë të paktën 10 karaktere (tani ka ' + message.length + ').');
      isValid = false;
    } else {
      setError(form.mesazhi, '');
    }

    return isValid;
  }

  // Ndërton përmbledhjen e të dhënave me textContent (jo innerHTML), për siguri
  function showSummary(name, email, topic, message) {
    summary.innerHTML = '';

    const title = document.createElement('h3');
    title.textContent = 'Faleminderit, ' + name + '! Të dhënat janë në rregull.';

    const list = document.createElement('dl');
    const rows = [
      ['Emri', name],
      ['Email', email],
      ['Tema', topic],
      ['Mesazhi', message]
    ];
    rows.forEach(function (row) {
      const term = document.createElement('dt');
      term.textContent = row[0] + ':';
      const value = document.createElement('dd');
      value.textContent = row[1];
      list.append(term, value);
    });

    const note = document.createElement('p');
    note.className = 'form-summary__note';
    note.textContent = 'Ky është vetëm demonstrim: mesazhi nuk u dërgua me email dhe nuk u ruajt në asnjë server.';

    summary.append(title, list, note);
    summary.hidden = false;
  }

  form.addEventListener('submit', function (event) {
    // Ndalon dërgimin real të formularit
    event.preventDefault();
    summary.hidden = true;

    if (!validateForm()) {
      // Fokusi kalon te fusha e parë me gabim
      form.querySelector('.form-input--error').focus();
      return;
    }

    showSummary(form.emri.value.trim(), form.email.value.trim(), form.tema.value, form.mesazhi.value.trim());
    form.reset();
    summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

/* ---------------------------------------------------------
   C. LISTA E TË PREFERUARAVE (shtim/heqje me ♡ dhe numërues)
   Lista mbahet vetëm gjatë kohës që faqja është e hapur.
   --------------------------------------------------------- */
function setupFavorites() {
  const favoritesList = document.getElementById('fav-list');
  if (!favoritesList) return;

  const heartButtons = document.querySelectorAll('.favorite-button');
  const counter = document.getElementById('fav-count');
  const headerBadge = document.getElementById('fav-badge');
  const emptyMessage = document.getElementById('fav-empty');

  const favorites = []; // id-të e njoftimeve të ruajtura

  // Shton njoftimin nëse nuk është në listë, përndryshe e heq
  function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index === -1) {
      favorites.push(id);
    } else {
      favorites.splice(index, 1);
    }
    renderFavorites();
  }

  // Rindërton listën, numëruesit dhe pamjen e butonave ♡
  function renderFavorites() {
    favoritesList.innerHTML = '';

    favorites.forEach(function (id) {
      const card = document.querySelector('.listing-card[data-id="' + id + '"]');
      const title = card.querySelector('.listing-card__title').textContent;
      const price = card.querySelector('.listing-card__price').firstChild.textContent.trim();

      const item = document.createElement('li');
      item.className = 'favorites__item';

      const info = document.createElement('div');
      info.className = 'favorites__item-info';
      const titleElement = document.createElement('span');
      titleElement.className = 'favorites__item-title';
      titleElement.textContent = title;
      const priceElement = document.createElement('span');
      priceElement.className = 'favorites__item-price';
      priceElement.textContent = price;
      info.append(titleElement, priceElement);

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'favorites__remove';
      removeButton.textContent = 'Hiq';
      removeButton.setAttribute('aria-label', 'Hiq nga të ruajturat: ' + title);
      removeButton.addEventListener('click', function () {
        toggleFavorite(id);
      });

      item.append(info, removeButton);
      favoritesList.append(item);
    });

    // Numëruesi në panel dhe te zemra në header
    counter.textContent = favorites.length;
    headerBadge.textContent = favorites.length;
    headerBadge.hidden = favorites.length === 0;
    emptyMessage.hidden = favorites.length > 0;

    heartButtons.forEach(function (button) {
      const isSaved = favorites.includes(button.dataset.id);
      button.classList.toggle('favorite-button--active', isSaved);
      button.setAttribute('aria-pressed', isSaved);
      button.setAttribute('aria-label', isSaved ? 'Hiq nga të ruajturat' : 'Ruaj njoftimin');
    });
  }

  heartButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      toggleFavorite(button.dataset.id);
    });
  });

  renderFavorites();
}

// Nisja e tri funksionaliteteve pasi faqja është ngarkuar (script-i ka "defer")
setupSearch();
setupContactForm();
setupFavorites();
