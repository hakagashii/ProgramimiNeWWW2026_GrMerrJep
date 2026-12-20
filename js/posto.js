/* =========================================================
   MerrJep – posto.html (Posto njoftim në katër hapa)
   Faqe shtesë, e marrë nga versioni React. Njoftimi i publikuar ruhet
   në localStorage (js/llogaria.js) dhe shfaqet te katalogu dhe ballina.
   ========================================================= */

const MAX_PHOTOS = 6;
const PHOTO_SIZE = 800; // gjerësia/lartësia maksimale e fotos së ruajtur

// Zvogëlon një foto me <canvas> dhe e kthen si tekst (data URL), që të mund të ruhet
function resizePhoto(file) {
  return new Promise(function (resolve, reject) {
    const image = new Image();
    image.onload = function () {
      const scale = Math.min(1, PHOTO_SIZE / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(image.src);
      resolve(canvas.toDataURL('image/jpeg', 0.75));
    };
    image.onerror = function () {
      reject(new Error('Fotoja nuk mund të lexohej.'));
    };
    image.src = URL.createObjectURL(file);
  });
}

// Nënkategoritë e çdo kategorie (nga versioni React)
const SUBCATEGORIES = {
  makina: ['Vetura', 'Motoçikleta', 'Kamionë & Furgona', 'Pjesë këmbimi'],
  prona: ['Apartamente', 'Shtëpi', 'Toka', 'Lokale', 'Me qira'],
  elektronike: ['Telefona', 'Laptop & PC', 'Tableta', 'Aksesore', 'TV & Audio', 'Konsola & Lojëra', 'Dronë & Kamera'],
  veshje: ['Veshje meshkuj', 'Veshje femra', 'Këpucë', 'Çanta & Aksesore'],
  mobilje: ['Divane & Kolltukë', 'Tavolina & Karrige', 'Dhoma gjumi', 'Kuzhina', 'Dekor'],
  sport: ['Biçikleta', 'Fitness', 'Kamping', 'Instrumente muzikore'],
  libra: ['Libra shkollorë', 'Letërsi', 'Kurse & Mësime'],
  kafshe: ['Qen', 'Mace', 'Zogj & Peshq', 'Ushqim & Aksesorë'],
  femije: ['Veshje fëmijësh', 'Lodra', 'Karroca & Ulëse'],
  bujqesi: ['Makineri bujqësore', 'Fara & Fidanë', 'Bagëti'],
  sherbime: ['Riparime', 'Mësime private', 'Transport', 'Pastrim'],
};

// Te kafshët dhe shërbimet "gjendja" (e re / e përdorur) nuk ka kuptim
const WITHOUT_CONDITION = ['kafshe', 'sherbime'];

function setupPostForm() {
  const form = document.getElementById('post-form');
  if (!form) return;

  // Postimi kërkon llogari: pa hyrje shfaqet vetëm ftesa për t'u kyçur
  const user = getCurrentUser();
  if (!user) {
    form.hidden = true;
    document.getElementById('stepper').closest('section').hidden = true;
    document.getElementById('post-login').hidden = false;
    return;
  }

  const panels = document.querySelectorAll('.post-step__panel');
  const steps = document.querySelectorAll('.stepper__step');
  const backButton = document.getElementById('post-back');
  const nextButton = document.getElementById('post-next');

  const categoryButtons = document.querySelectorAll('.category-picker__item');
  const conditionButtons = document.querySelectorAll('[data-condition]');
  const photoInput = document.getElementById('photo-input');
  const photoGrid = document.getElementById('photo-grid');
  const photoAdd = document.getElementById('photo-add');
  const titleInput = document.getElementById('post-title');
  const subcategorySelect = document.getElementById('post-subcategory');
  const brandInput = document.getElementById('post-brand');
  const descriptionInput = document.getElementById('post-description');
  const priceInput = document.getElementById('post-price');
  const negotiableInput = document.getElementById('post-negotiable');
  const citySelect = document.getElementById('post-city');
  const areaInput = document.getElementById('post-area');
  const phoneInput = document.getElementById('post-phone');
  const termsInput = document.getElementById('post-terms');

  let currentStep = 1;
  let category = '';
  let categoryName = '';
  let condition = '';
  let conditionName = '';
  let photos = []; // fotot e zgjedhura (të zvogëluara, si data URL)

  // ---------- Ndihmëse ----------
  function setError(id, message) {
    const errorElement = document.getElementById(id + '-error');
    errorElement.textContent = message;
    errorElement.hidden = message === '';
    const input = document.getElementById(id);
    if (input && input.classList.contains('form-input')) {
      input.classList.toggle('form-input--error', message !== '');
    }
    return message === '';
  }

  function formatPrice(value) {
    return Number(value).toLocaleString('en-US') + ' €';
  }

  // ---------- Hapat ----------
  function showStep(number) {
    currentStep = number;
    panels.forEach(function (panel) {
      panel.hidden = Number(panel.dataset.panel) !== number;
    });

    steps.forEach(function (step) {
      const stepNumber = Number(step.dataset.step);
      const button = step.querySelector('button');
      const circle = step.querySelector('.stepper__circle');
      step.classList.remove('stepper__step--done', 'stepper__step--current', 'stepper__step--upcoming');

      if (stepNumber < number) {
        step.classList.add('stepper__step--done');
        circle.textContent = '✓';
        button.disabled = false; // hapat e kryer mund të klikohen për t'u kthyer
      } else {
        step.classList.add(stepNumber === number ? 'stepper__step--current' : 'stepper__step--upcoming');
        circle.textContent = stepNumber;
        button.disabled = true;
      }
      if (stepNumber === number) {
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
    });

    backButton.hidden = number === 1;
    nextButton.firstChild.textContent = number < 4 ? 'Tjetër ' : 'Publiko Njoftimin ';
    if (number === 4) fillPreview();
    window.scrollTo({ top: 0 });
  }

  steps.forEach(function (step) {
    step.querySelector('button').addEventListener('click', function () {
      showStep(Number(step.dataset.step));
    });
  });

  backButton.addEventListener('click', function () {
    showStep(currentStep - 1);
  });

  // ---------- Hapi 1: kategoria ----------
  categoryButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      category = button.dataset.category;
      categoryName = button.lastChild.textContent.trim(); // pa shkronjën e ikonës
      categoryButtons.forEach(function (other) {
        const selected = other === button;
        other.classList.toggle('category-picker__item--selected', selected);
        other.setAttribute('aria-checked', selected);
      });

      // Mbushim listën e nënkategorive për kategorinë e zgjedhur
      subcategorySelect.innerHTML = '<option value="">Zgjidhni...</option>';
      SUBCATEGORIES[category].forEach(function (name) {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        subcategorySelect.appendChild(option);
      });

      document.getElementById('condition-field').hidden = WITHOUT_CONDITION.includes(category);
      setError('category', '');
    });
  });

  // ---------- Hapi 2: fotot ----------
  function renderPhotos() {
    photoGrid.querySelectorAll('.photo-grid__item').forEach(function (item) {
      item.remove();
    });

    photos.forEach(function (url, index) {
      const item = document.createElement('div');
      item.className = 'photo-grid__item';

      const image = document.createElement('img');
      image.src = url;
      image.alt = 'Foto ' + (index + 1);
      item.appendChild(image);

      if (index === 0) {
        const main = document.createElement('span');
        main.className = 'photo-grid__main';
        main.textContent = 'Kryesore';
        item.appendChild(main);
      }

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'photo-grid__remove';
      remove.setAttribute('aria-label', 'Hiq foton ' + (index + 1));
      remove.textContent = '×';
      remove.addEventListener('click', function () {
        photos.splice(index, 1);
        renderPhotos();
      });
      item.appendChild(remove);

      photoGrid.insertBefore(item, photoAdd);
    });

    document.getElementById('photo-count').textContent = photos.length;
    photoAdd.hidden = photos.length >= MAX_PHOTOS;
  }

  photoAdd.addEventListener('click', function () {
    photoInput.click();
  });

  photoInput.addEventListener('change', function () {
    const files = Array.from(photoInput.files).filter(function (file) {
      return file.type.startsWith('image/');
    });
    const freeSlots = MAX_PHOTOS - photos.length;
    photoInput.value = '';
    if (files.length === 0) return;

    photoAdd.disabled = true;
    Promise.all(files.slice(0, freeSlots).map(resizePhoto))
      .then(function (newPhotos) {
        photos = photos.concat(newPhotos);
        setError('photos', files.length > freeSlots ? 'Mund të shtoni deri në ' + MAX_PHOTOS + ' foto.' : '');
      })
      .catch(function (error) {
        setError('photos', error.message);
      })
      .finally(function () {
        photoAdd.disabled = false;
        renderPhotos();
      });
  });

  titleInput.addEventListener('input', function () {
    document.getElementById('title-length').textContent = titleInput.value.length;
  });
  descriptionInput.addEventListener('input', function () {
    document.getElementById('description-length').textContent = descriptionInput.value.trim().length;
  });

  // ---------- Hapi 3: gjendja ----------
  conditionButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      condition = button.dataset.condition;
      conditionName = button.textContent;
      conditionButtons.forEach(function (other) {
        other.classList.toggle('pill--active', other === button);
        other.setAttribute('aria-checked', other === button);
      });
      setError('condition', '');
    });
  });

  // ---------- Kontrolli i secilit hap ----------
  function validateStep(step) {
    let valid = true;
    function check(id, condition, message) {
      if (!setError(id, condition ? '' : message)) valid = false;
    }

    if (step === 1) {
      check('category', category !== '', 'Zgjidhni një kategori për të vazhduar.');
    }
    if (step === 2) {
      check('photos', photos.length > 0, 'Shtoni të paktën një foto.');
      check('post-title', titleInput.value.trim().length >= 10, 'Titulli duhet të ketë të paktën 10 shkronja.');
      check('post-subcategory', subcategorySelect.value !== '', 'Zgjidhni nënkategorinë.');
      check('post-description', descriptionInput.value.trim().length >= 20, 'Përshkrimi duhet të ketë të paktën 20 shkronja.');
    }
    if (step === 3) {
      check('condition', condition !== '' || WITHOUT_CONDITION.includes(category), 'Zgjidhni gjendjen e artikullit.');
      check('post-price', Number(priceInput.value) > 0, 'Shkruani një çmim më të madh se 0.');
      check('post-city', citySelect.value !== '', 'Zgjidhni qytetin.');
      check('post-phone', /^\+?[0-9]{8,15}$/.test(phoneInput.value.replace(/\s/g, '')), 'Shkruani një numër telefoni të vlefshëm.');
    }
    if (step === 4) {
      check('post-terms', termsInput.checked, 'Duhet të konfirmoni kushtet për të publikuar.');
    }
    return valid;
  }

  // ---------- Hapi 4: parapamja ----------
  function fillPreview() {
    const price = formatPrice(priceInput.value) + (negotiableInput.checked ? ' (i negociueshëm)' : '');
    const place = areaInput.value.trim() ? citySelect.value + ', ' + areaInput.value.trim() : citySelect.value;

    document.getElementById('preview-image').src = photos[0];
    document.getElementById('preview-price').textContent = formatPrice(priceInput.value);
    document.getElementById('preview-title').textContent = titleInput.value.trim();
    document.getElementById('preview-city').textContent = citySelect.value + ' · tani';
    document.getElementById('preview-description').textContent = descriptionInput.value.trim();

    // Rreshtat e përmbledhjes; "step" tregon te cili hap kthehemi për ta ndryshuar
    const rows = [
      ['Kategoria', categoryName + ' › ' + subcategorySelect.value, 1],
      ['Fotot', photos.length + ' foto', 2],
      ['Marka', brandInput.value.trim() || '—', 2],
      ['Gjendja', conditionName || '—', 3],
      ['Çmimi', price, 3],
      ['Vendndodhja', place, 3],
      ['Telefoni', phoneInput.value.trim(), 3],
    ];

    const summary = document.getElementById('post-summary');
    summary.innerHTML = '';
    rows.forEach(function (row) {
      const wrapper = document.createElement('div');
      wrapper.className = 'post-summary__row';
      const term = document.createElement('dt');
      term.textContent = row[0];
      const value = document.createElement('dd');
      value.textContent = row[1];
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = 'Ndrysho';
      edit.addEventListener('click', function () {
        showStep(row[2]);
      });
      wrapper.append(term, value, edit);
      summary.appendChild(wrapper);
    });
  }

  // ---------- Butoni "Tjetër" / "Publiko" ----------
  form.addEventListener('submit', function (event) {
    event.preventDefault(); // formulari nuk dërgohet askund
    if (!validateStep(currentStep)) {
      const firstError = form.querySelector('.form-error:not([hidden])');
      firstError.scrollIntoView({ block: 'center' });
      return;
    }

    if (currentStep < 4) {
      showStep(currentStep + 1);
      return;
    }

    // Hapi i fundit: njoftimi ruhet dhe hapet faqja e tij
    const listing = createListing();
    const listings = getUserListings();
    listings.push(listing);
    try {
      saveUserListings(listings);
    } catch (error) {
      // localStorage ka vend të kufizuar (rreth 5 MB)
      setError('post-terms', 'Nuk ka vend për ta ruajtur njoftimin. Hiqni disa foto ose fshini një njoftim të vjetër.');
      return;
    }
    window.location.href = 'njoftimi.html?id=' + listing.id + '&publikuar=1';
  });

  // Krijon objektin e njoftimit me të njëjtat fusha si njoftimet te js/njoftimi.js
  function createListing() {
    const details = [
      ['Kategoria', categoryName],
      ['Nënkategoria', subcategorySelect.value],
      ['Marka', brandInput.value.trim()],
      ['Gjendja', conditionName],
      ['Çmimi', negotiableInput.checked ? 'I negociueshëm' : 'Fiks'],
      ['Qyteti', citySelect.value],
    ].filter(function (detail) {
      return detail[1] !== ''; // rreshtat bosh (p.sh. pa markë) hiqen
    });

    let badge = '';
    let badgeColor = '';
    if (condition === 'i-ri') {
      badge = 'I Ri';
      badgeColor = 'green';
    } else if (condition === 'si-i-ri') {
      badge = 'Si i Ri';
      badgeColor = 'amber';
    }

    return {
      id: 'u' + Date.now(), // id unike nga koha aktuale
      title: titleInput.value.trim(),
      category: category,
      categoryName: categoryName,
      images: photos,
      badge: badge,
      badgeColor: badgeColor,
      price: Number(priceInput.value),
      negotiable: negotiableInput.checked,
      city: citySelect.value,
      area: areaInput.value.trim(),
      phone: phoneInput.value.trim(),
      details: details,
      description: descriptionInput.value.trim(),
      seller: user.name,
      ownerEmail: user.email,
      createdAt: new Date().toISOString(),
    };
  }

  // Telefoni plotësohet nga llogaria e përdoruesit
  phoneInput.value = user.phone;

  showStep(1);
}

setupPostForm();
