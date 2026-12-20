/* =========================================================
   MerrJep – pune.html (vendet e punës)
   Faqe shtesë, e marrë nga versioni React: kërkimi, filtrat,
   renditja, ruajtja e punëve dhe aplikimi demonstrues.
   ========================================================= */

function setupJobs() {
  const list = document.getElementById('jobs-list');
  if (!list) return;

  const cards = Array.from(list.querySelectorAll('.job-card'));
  const searchForm = document.getElementById('jobs-search');
  const queryInput = document.getElementById('job-query');
  const citySelect = document.getElementById('job-city');
  const sortSelect = document.getElementById('job-sort');
  const resetChip = document.getElementById('job-reset');
  const typeChips = document.querySelectorAll('.job-chip[data-type]');
  const industryChips = document.querySelectorAll('.job-chip[data-industry]');
  const industryBoxes = document.querySelectorAll('input[name="industria"]');
  const experienceButtons = document.querySelectorAll('.radio-option');
  const count = document.getElementById('jobs-count');
  const empty = document.getElementById('jobs-empty');

  // Gjendja e filtrave
  const filters = { query: '', city: '', type: '', experience: '', industries: [] };

  // Heq shkronjat me shenja (ë, ç) që kërkimi të mos varet prej tyre
  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  // Përditëson pamjen e chip-ave dhe të checkbox-eve sipas filtrave
  function updateControls() {
    resetChip.classList.toggle('job-chip--active', filters.type === '' && filters.industries.length === 0);
    typeChips.forEach(function (chip) {
      chip.classList.toggle('job-chip--active', chip.dataset.type === filters.type);
    });
    industryChips.forEach(function (chip) {
      chip.classList.toggle('job-chip--active', filters.industries.includes(chip.dataset.industry));
    });
    industryBoxes.forEach(function (box) {
      box.checked = filters.industries.includes(box.value);
    });
    experienceButtons.forEach(function (button) {
      const checked = button.dataset.experience === filters.experience;
      button.classList.toggle('radio-option--checked', checked);
      button.setAttribute('aria-checked', checked);
    });
  }

  // Shfaq vetëm kartelat që i plotësojnë të gjithë filtrat
  function applyFilters() {
    let visible = 0;
    const query = normalize(filters.query);

    cards.forEach(function (card) {
      const text = normalize(card.querySelector('.job-card__title').textContent + ' ' +
        card.querySelector('.job-card__company').textContent);
      const matches =
        text.includes(query) &&
        (filters.city === '' || card.dataset.city === filters.city) &&
        (filters.type === '' || card.dataset.type === filters.type) &&
        (filters.experience === '' || card.dataset.experience === filters.experience) &&
        (filters.industries.length === 0 || filters.industries.includes(card.dataset.industry));

      card.hidden = !matches;
      if (matches) visible++;
    });

    count.textContent = visible + (visible === 1 ? ' Vend Pune' : ' Vende Punë');
    empty.hidden = visible > 0;
    updateControls();
  }

  // Renditja: ndryshon radhën e kartelave brenda listës
  function sortJobs() {
    const sorted = cards.slice().sort(function (a, b) {
      if (sortSelect.value === 'paga-larte') return b.dataset.salary - a.dataset.salary;
      if (sortSelect.value === 'paga-ulet') return a.dataset.salary - b.dataset.salary;
      return a.dataset.minutes - b.dataset.minutes; // më të rejat
    });
    sorted.forEach(function (card) {
      list.appendChild(card);
    });
  }

  function toggleIndustry(id) {
    if (filters.industries.includes(id)) {
      filters.industries = filters.industries.filter(function (item) {
        return item !== id;
      });
    } else {
      filters.industries.push(id);
    }
    applyFilters();
  }

  searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    filters.query = queryInput.value;
    filters.city = citySelect.value;
    applyFilters();
    document.getElementById('jobs-results').scrollIntoView({ behavior: 'smooth' });
  });

  resetChip.addEventListener('click', function () {
    filters.type = '';
    filters.industries = [];
    applyFilters();
  });

  typeChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filters.type = filters.type === chip.dataset.type ? '' : chip.dataset.type;
      applyFilters();
    });
  });

  industryChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      toggleIndustry(chip.dataset.industry);
    });
  });

  industryBoxes.forEach(function (box) {
    box.addEventListener('change', function () {
      toggleIndustry(box.value);
    });
  });

  experienceButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      // Klikimi mbi opsionin e zgjedhur e heq zgjedhjen
      filters.experience = filters.experience === button.dataset.experience ? '' : button.dataset.experience;
      applyFilters();
    });
  });

  sortSelect.addEventListener('change', sortJobs);

  document.getElementById('jobs-clear').addEventListener('click', function () {
    filters.query = '';
    filters.city = '';
    filters.type = '';
    filters.experience = '';
    filters.industries = [];
    queryInput.value = '';
    citySelect.value = '';
    applyFilters();
  });

  // ---------- Ruajtja e punëve (zemra) ----------
  cards.forEach(function (card) {
    const saveButton = card.querySelector('.job-card__save');
    saveButton.addEventListener('click', function () {
      const saved = saveButton.getAttribute('aria-pressed') !== 'true';
      saveButton.setAttribute('aria-pressed', saved);
      saveButton.classList.toggle('job-card__save--active', saved);
      saveButton.setAttribute('aria-label', saved ? 'Hiq nga punët e ruajtura' : 'Ruaj punën');
    });
  });

  setupApplyModal(cards);
  sortJobs();
  applyFilters();
}

// ---------- Dritarja e aplikimit ----------
function setupApplyModal(cards) {
  const modal = document.getElementById('apply-modal');
  const form = document.getElementById('apply-form');
  const success = document.getElementById('apply-success');
  const nameInput = document.getElementById('apply-name');
  const emailInput = document.getElementById('apply-email');
  const letterInput = document.getElementById('apply-letter');
  let currentCard = null;
  let openedBy = null;

  function setError(input, message) {
    const errorElement = document.getElementById(input.id + '-error');
    errorElement.textContent = message;
    errorElement.hidden = message === '';
    input.classList.toggle('form-input--error', message !== '');
  }

  function openModal(card, button) {
    currentCard = card;
    openedBy = button;
    document.getElementById('apply-job').textContent = card.querySelector('.job-card__title').textContent;
    document.getElementById('apply-company').textContent = card.querySelector('.job-card__company').textContent;
    success.hidden = true;
    form.hidden = false;
    form.reset();
    [nameInput, emailInput, letterInput].forEach(function (input) {
      setError(input, '');
    });
    modal.hidden = false;
    nameInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (openedBy) openedBy.focus();
  }

  cards.forEach(function (card) {
    const applyButton = card.querySelector('.job-card__apply');
    applyButton.addEventListener('click', function () {
      openModal(card, applyButton);
    });
  });

  document.getElementById('apply-close').addEventListener('click', closeModal);
  modal.addEventListener('click', function (event) {
    if (event.target === modal) closeModal(); // klikimi jashtë dritares e mbyll
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    let valid = true;

    if (nameInput.value.trim().length < 3) {
      setError(nameInput, 'Emri duhet të ketë të paktën 3 karaktere.');
      valid = false;
    } else {
      setError(nameInput, '');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim())) {
      setError(emailInput, 'Shkruani një email të vlefshëm.');
      valid = false;
    } else {
      setError(emailInput, '');
    }
    if (letterInput.value.trim().length < 20) {
      setError(letterInput, 'Shkruani të paktën 20 karaktere.');
      valid = false;
    } else {
      setError(letterInput, '');
    }

    if (!valid) {
      form.querySelector('.form-input--error').focus();
      return;
    }

    success.textContent = 'Aplikimi u përgatit me sukses. Kjo është vetëm demonstrim: asgjë nuk u dërgua te kompania.';
    success.hidden = false;
    form.hidden = true;

    // Butoni "Apliko" i kartelës bëhet "Aplikuar"
    const applyButton = currentCard.querySelector('.job-card__apply');
    applyButton.textContent = '✓ Aplikuar';
    applyButton.disabled = true;
    applyButton.classList.remove('btn--primary');
    applyButton.classList.add('btn--secondary');
    openedBy = currentCard.querySelector('.job-card__save');
  });
}

setupJobs();
