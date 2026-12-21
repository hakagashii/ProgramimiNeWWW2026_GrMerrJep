/* =========================================================
   MerrJep – profili.html (profili publik i shitësit)
   Faqe shtesë, e marrë nga versioni React. Shitësi zgjidhet me
   ?id= në adresë, p.sh. profili.html?id=auto-dardania
   ========================================================= */

// Të dhënat e shitësve (marrë nga public/api/sellers.json i versionit React)
const SELLERS = {
  "mobileria-prizren": {
    "name": "Mobileria Prizren",
    "type": "biznes",
    "verified": true,
    "city": "Prizren",
    "area": "Qendër",
    "memberSince": "2020-09-14",
    "bio": "Mobilje të reja dhe të përdorura me çmime të arsyeshme. Bëjmë edhe transport.",
    "sales": 180,
    "followers": 410,
    "ratingBreakdown": {
      "5": 48,
      "4": 10,
      "3": 4,
      "2": 1,
      "1": 1
    },
    "reviews": [
      {
        "author": "Arbnora Thaçi",
        "date": "2026-07-03",
        "rating": 4,
        "text": "Divani ishte i rehatshëm dhe transporti falas. Rekomandoj."
      }
    ]
  },
  "istore-shkoder": {
    "name": "iStore Shkodër",
    "type": "biznes",
    "verified": true,
    "city": "Shkodër",
    "area": "Qendër",
    "memberSince": "2019-11-22",
    "bio": "Specialistë për produktet Apple. Riparime dhe shitje me garanci.",
    "sales": 310,
    "followers": 640,
    "ratingBreakdown": {
      "5": 70,
      "4": 13,
      "3": 3,
      "2": 1,
      "1": 1
    },
    "reviews": [
      {
        "author": "Marsela Gjoka",
        "date": "2026-06-27",
        "rating": 5,
        "text": "Shumë të shpejtë dhe të sinqertë. Bateria e telefonit ishte 98% siç thanë."
      }
    ]
  },
  "prona-plus": {
    "name": "Prona Plus",
    "type": "biznes",
    "verified": true,
    "city": "Tiranë",
    "area": "Blloku",
    "memberSince": "2018-04-10",
    "bio": "Agjenci imobiliare me mbi 10 vite përvojë në Tiranë dhe Durrës.",
    "sales": 415,
    "followers": 1890,
    "ratingBreakdown": {
      "5": 150,
      "4": 18,
      "3": 3,
      "2": 1,
      "1": 0
    },
    "reviews": []
  },
  "teknomarket-prishtina": {
    "name": "TeknoMarket Prishtina",
    "type": "biznes",
    "verified": true,
    "city": "Prishtinë",
    "area": "Rruga B",
    "memberSince": "2019-05-14",
    "bio": "Dyqan elektronike me telefona, tableta, televizorë dhe pajisje shtëpiake. Faturë dhe garanci për çdo produkt.",
    "sales": 980,
    "followers": 1630,
    "ratingBreakdown": {
      "5": 212,
      "4": 31,
      "3": 6,
      "2": 2,
      "1": 3
    },
    "reviews": [
      {
        "author": "Lirim Bytyqi",
        "date": "2026-11-02",
        "rating": 5,
        "text": "Telefoni erdhi të nesërmen, i mbyllur në kuti. Shërbim shumë i shpejtë."
      },
      {
        "author": "Mimoza Gashi",
        "date": "2026-10-18",
        "rating": 4,
        "text": "Çmim i mirë për televizorin, vetëm montimi u vonua një ditë."
      }
    ]
  },
  "auto-dardania": {
    "name": "Auto Dardania",
    "type": "biznes",
    "verified": true,
    "city": "Ferizaj",
    "area": "Rruga e Prishtinës",
    "memberSince": "2017-08-21",
    "bio": "Vetura të përdorura të kontrolluara në servis, me dokumente të rregullta. Pranojmë edhe ndërrime.",
    "sales": 145,
    "followers": 870,
    "ratingBreakdown": {
      "5": 58,
      "4": 9,
      "3": 3,
      "2": 1,
      "1": 1
    },
    "reviews": [
      {
        "author": "Driton Shala",
        "date": "2026-09-27",
        "rating": 5,
        "text": "Golfi ishte saktësisht si në përshkrim, kilometrazh real."
      }
    ]
  },
  "fatlinda-rexhepi": {
    "name": "Fatlinda Rexhepi",
    "type": "privat",
    "verified": false,
    "city": "Mitrovicë",
    "area": "Qendër",
    "memberSince": "2023-09-11",
    "bio": "Shes gjëra të shtëpisë që nuk na duhen më.",
    "sales": 9,
    "followers": 12,
    "ratingBreakdown": {
      "5": 6,
      "4": 1,
      "3": 0,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "sport-zone-shkup": {
    "name": "Sport Zone Shkup",
    "type": "biznes",
    "verified": true,
    "city": "Shkup",
    "area": "Qendër",
    "memberSince": "2019-06-08",
    "bio": "Veshje dhe pajisje sportive origjinale, biçikleta dhe kamera aksioni.",
    "sales": 388,
    "followers": 940,
    "ratingBreakdown": {
      "5": 101,
      "4": 17,
      "3": 3,
      "2": 1,
      "1": 1
    },
    "reviews": [
      {
        "author": "Arben Ziba",
        "date": "2026-08-14",
        "rating": 5,
        "text": "Atletet origjinale, me kuti dhe faturë."
      }
    ]
  },
  "drita-leka": {
    "name": "Drita Leka",
    "type": "privat",
    "verified": true,
    "city": "Tetovë",
    "area": "Qendër",
    "memberSince": "2021-11-23",
    "bio": "Shes gjëra në gjendje shumë të mirë, gjithçka e ruajtur.",
    "sales": 28,
    "followers": 35,
    "ratingBreakdown": {
      "5": 19,
      "4": 2,
      "3": 0,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "techstore-tirana": {
    "name": "TechStore Tirana",
    "type": "biznes",
    "verified": true,
    "city": "Tiranë",
    "area": "Rruga e Durrësit",
    "memberSince": "2020-03-02",
    "bio": "Dyqan elektronike me garanci për çdo produkt. Pranojmë edhe pagesë me këste.",
    "sales": 1240,
    "followers": 2150,
    "ratingBreakdown": {
      "5": 290,
      "4": 38,
      "3": 8,
      "2": 4,
      "1": 2
    },
    "reviews": [
      {
        "author": "Erion Hoxha",
        "date": "2026-11-02",
        "rating": 5,
        "text": "Bleva një MacBook, erdhi i paketuar dhe me faturë. Shërbim shumë profesional."
      },
      {
        "author": "Sara Leka",
        "date": "2026-09-18",
        "rating": 4,
        "text": "Telefoni ishte siç u përshkrua. Dorëzimi vonoi një ditë, por komunikimi ishte i mirë."
      }
    ]
  },
  "valon-berisha": {
    "name": "Valon Berisha",
    "type": "privat",
    "verified": false,
    "city": "Pejë",
    "area": "Qendër",
    "memberSince": "2023-05-19",
    "bio": "",
    "sales": 11,
    "followers": 14,
    "ratingBreakdown": {
      "5": 7,
      "4": 1,
      "3": 0,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "klea-dervishi": {
    "name": "Klea Dervishi",
    "type": "privat",
    "verified": true,
    "city": "Vlorë",
    "area": "Lungomare",
    "memberSince": "2021-07-17",
    "bio": "Gjithmonë i përgjigjem mesazheve brenda ditës.",
    "sales": 34,
    "followers": 58,
    "ratingBreakdown": {
      "5": 20,
      "4": 2,
      "3": 0,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "besnik-hoti": {
    "name": "Besnik Hoti",
    "type": "privat",
    "verified": true,
    "city": "Gjakovë",
    "area": "Çarshia e Madhe",
    "memberSince": "2020-10-02",
    "bio": "Pasionant i teknologjisë dhe fotografisë.",
    "sales": 41,
    "followers": 66,
    "ratingBreakdown": {
      "5": 27,
      "4": 3,
      "3": 1,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "elira-hoxha": {
    "name": "Elira Hoxha",
    "type": "privat",
    "verified": false,
    "city": "Durrës",
    "area": "Plazh",
    "memberSince": "2022-06-20",
    "bio": "Shes gjërat që nuk i përdor më. Gjithçka e ruajtur me kujdes.",
    "sales": 23,
    "followers": 41,
    "ratingBreakdown": {
      "5": 14,
      "4": 3,
      "3": 1,
      "2": 0,
      "1": 0
    },
    "reviews": [
      {
        "author": "Klajdi Musta",
        "date": "2026-08-30",
        "rating": 5,
        "text": "Telefon në gjendje perfekte, shitëse shumë korrekte."
      }
    ]
  },
  "dren-morina": {
    "name": "Dren Morina",
    "type": "privat",
    "verified": true,
    "city": "Prishtinë",
    "area": "Dardania",
    "memberSince": "2021-04-05",
    "bio": "Entuziast i teknologjisë. Shes vetëm produkte origjinale.",
    "sales": 56,
    "followers": 120,
    "ratingBreakdown": {
      "5": 33,
      "4": 6,
      "3": 2,
      "2": 0,
      "1": 0
    },
    "reviews": [
      {
        "author": "Besart Krasniqi",
        "date": "2026-10-11",
        "rating": 5,
        "text": "iPhone-i ishte i ri, i paketuar. U takuam në qendër të Prishtinës, gjithçka në rregull."
      }
    ]
  },
  "arta-berisha": {
    "name": "Arta Berisha",
    "type": "privat",
    "verified": false,
    "city": "Gjilan",
    "area": "Qendër",
    "memberSince": "2023-02-01",
    "bio": "Shes pajisje sportive dhe elektronike që i kam përdorur pak.",
    "sales": 15,
    "followers": 27,
    "ratingBreakdown": {
      "5": 11,
      "4": 1,
      "3": 0,
      "2": 0,
      "1": 0
    },
    "reviews": [
      {
        "author": "Driton Ademi",
        "date": "2026-09-01",
        "rating": 5,
        "text": "Biçikleta ishte siç në foto. Shitëse e sjellshme."
      }
    ]
  },
  "ana-lika": {
    "name": "Ana Lika",
    "type": "privat",
    "verified": true,
    "city": "Tiranë",
    "area": "Astir",
    "memberSince": "2020-12-01",
    "bio": "Po zbraz shtëpinë – mobilje dhe veshje në gjendje shumë të mirë.",
    "sales": 64,
    "followers": 73,
    "ratingBreakdown": {
      "5": 39,
      "4": 4,
      "3": 1,
      "2": 0,
      "1": 0
    },
    "reviews": [
      {
        "author": "Gentiana Rama",
        "date": "2026-11-20",
        "rating": 5,
        "text": "Çanta ishte origjinale me faturë, siç u tha. Shumë e kënaqur!"
      }
    ]
  },
  "gent-marku": {
    "name": "Gent Marku",
    "type": "privat",
    "verified": false,
    "city": "Fier",
    "area": "Qendër",
    "memberSince": "2022-03-15",
    "bio": "Shes teknologji dhe gjëra personale.",
    "sales": 17,
    "followers": 21,
    "ratingBreakdown": {
      "5": 10,
      "4": 3,
      "3": 1,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "blerim-krasniqi": {
    "name": "Blerim Krasniqi",
    "type": "privat",
    "verified": false,
    "city": "Elbasan",
    "area": "Qendër",
    "memberSince": "2024-01-09",
    "bio": "",
    "sales": 6,
    "followers": 9,
    "ratingBreakdown": {
      "5": 4,
      "4": 1,
      "3": 1,
      "2": 0,
      "1": 0
    },
    "reviews": []
  },
  "libraria-shkronja": {
    "name": "Libraria Shkronja",
    "type": "biznes",
    "verified": true,
    "city": "Tiranë",
    "area": "Rruga e Kavajës",
    "memberSince": "2021-02-17",
    "bio": "Libra shqip dhe në gjuhë të huaja, tekste shkollore dhe lodra edukative.",
    "sales": 530,
    "followers": 760,
    "ratingBreakdown": {
      "5": 140,
      "4": 12,
      "3": 1,
      "2": 0,
      "1": 0
    },
    "reviews": [
      {
        "author": "Sara Muça",
        "date": "2026-11-20",
        "rating": 5,
        "text": "Librat erdhën të mbështjella mirë, si të rinj."
      }
    ]
  },
  "agro-dukagjini": {
    "name": "Agro Dukagjini",
    "type": "biznes",
    "verified": true,
    "city": "Pejë",
    "area": "Rruga e Deçanit",
    "memberSince": "2018-03-30",
    "bio": "Makineri bujqësore, fidanë, fara dhe ushqim për kafshë. Dërgesa në gjithë Dukagjinin.",
    "sales": 260,
    "followers": 515,
    "ratingBreakdown": {
      "5": 74,
      "4": 14,
      "3": 4,
      "2": 2,
      "1": 1
    },
    "reviews": [
      {
        "author": "Bekim Krasniqi",
        "date": "2026-10-05",
        "rating": 5,
        "text": "Fidanët zunë të gjithë, cilësi shumë e mirë."
      }
    ]
  },
  "servis-express": {
    "name": "Servis Express",
    "type": "biznes",
    "verified": true,
    "city": "Prishtinë",
    "area": "Ulpianë",
    "memberSince": "2020-01-20",
    "bio": "Riparime telefonash, transport mobiljesh dhe pastrim profesional.",
    "sales": 1120,
    "followers": 1210,
    "ratingBreakdown": {
      "5": 260,
      "4": 38,
      "3": 9,
      "2": 3,
      "1": 4
    },
    "reviews": [
      {
        "author": "Jeta Hasani",
        "date": "2026-12-01",
        "rating": 5,
        "text": "Ma ndërruan ekranin brenda një ore. Shumë korrektë."
      }
    ]
  }
};

const MONTHS = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];

// "2019-01-12" -> "janar 2019"
function formatMonthYear(dateText) {
  const date = new Date(dateText);
  return MONTHS[date.getMonth()] + ' ' + date.getFullYear();
}

// "2026-05-14" -> "14 maj 2026"
function formatDate(dateText) {
  const date = new Date(dateText);
  return date.getDate() + ' ' + MONTHS[date.getMonth()] + ' ' + date.getFullYear();
}

// "Auto Dardania" -> "AD"
function getInitials(name) {
  return name.split(' ').map(function (word) {
    return word[0];
  }).join('').slice(0, 2).toUpperCase();
}

// 4.6 -> "★★★★★" me aq yje të plota sa vlerësimi i rrumbullakuar
function starsText(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function setupSellerProfile() {
  const profile = document.getElementById('seller-profile');
  if (!profile) return;

  const sellerId = new URLSearchParams(window.location.search).get('id');
  const seller = SELLERS[sellerId];

  if (!seller) {
    profile.hidden = true;
    document.getElementById('seller-not-found').hidden = false;
    document.title = 'Shitësi nuk u gjet – MerrJep';
    return;
  }

  // Vlerësimet e shkruara nga përdoruesit ruhen në localStorage, sipas shitësit
  const REVIEWS_KEY = 'merrjep-reviews';
  const savedReviews = readStorage(REVIEWS_KEY, {});
  const myReviews = savedReviews[sellerId] || [];

  // Vlerësimet: numrat sipas yjeve (5, 4, 3, 2, 1) dhe mesatarja
  const reviews = myReviews.slice().reverse().concat(seller.reviews);
  const breakdown = Object.assign({}, seller.ratingBreakdown);
  myReviews.forEach(function (review) {
    breakdown[review.rating]++;
  });
  let total = 0;
  let sum = 0;
  for (let stars = 1; stars <= 5; stars++) {
    total += breakdown[stars];
    sum += stars * breakdown[stars];
  }

  function average() {
    return total > 0 ? sum / total : 0;
  }

  // ---------- Koka e profilit ----------
  const place = seller.area ? seller.city + ', ' + seller.area : seller.city;
  document.title = seller.name + ' – MerrJep';
  document.getElementById('seller-avatar').textContent = getInitials(seller.name);
  document.getElementById('seller-name').textContent = seller.name;
  document.getElementById('seller-verified').hidden = !seller.verified;
  document.getElementById('seller-subtitle').textContent =
    (seller.type === 'biznes' ? 'Biznes' : 'Shitës privat') + ' · ' + place + ' · Anëtar që nga ' + formatMonthYear(seller.memberSince);
  document.getElementById('seller-bio').textContent = seller.bio || '';
  document.getElementById('stat-sales').textContent = seller.sales.toLocaleString('en-US');

  // ---------- Njoftimet e shitësit ----------
  let listingCount = 0;
  document.querySelectorAll('#seller-listings .listing-card').forEach(function (card) {
    const mine = card.dataset.seller === sellerId;
    card.hidden = !mine;
    if (mine) listingCount++;
  });
  document.getElementById('stat-listings').textContent = listingCount;
  document.getElementById('count-listings').textContent = listingCount;

  // ---------- Butoni "Ndiq" ----------
  const followButton = document.getElementById('follow-button');
  // Shitësit që ndiqen ruhen në localStorage
  let followed = readStorage('merrjep-following', []);
  let following = followed.includes(sellerId);

  function renderFollow() {
    followButton.querySelector('span').textContent = following ? 'Duke ndjekur' : 'Ndiq';
    followButton.classList.toggle('btn--primary', !following);
    followButton.classList.toggle('btn--secondary', following);
    followButton.setAttribute('aria-pressed', following);
    document.getElementById('stat-followers').textContent = (seller.followers + (following ? 1 : 0)).toLocaleString('en-US');
  }

  followButton.addEventListener('click', function () {
    following = !following;
    followed = following ? followed.concat(sellerId) : followed.filter(function (id) {
      return id !== sellerId;
    });
    writeStorage('merrjep-following', followed);
    renderFollow();
  });

  // ---------- Skedat ----------
  const tabs = document.querySelectorAll('.tabs__tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) {
        const active = other === tab;
        other.classList.toggle('tabs__tab--active', active);
        other.setAttribute('aria-selected', active);
        document.getElementById(other.getAttribute('aria-controls')).hidden = !active;
      });
    });
  });

  // ---------- Rishikimet ----------
  function renderReviews() {
    document.getElementById('reviews-average').textContent = average().toFixed(1);
    document.getElementById('reviews-stars').textContent = starsText(average());
    document.getElementById('reviews-total').textContent = total + ' vlerësime';
    document.getElementById('stat-rating').textContent = average().toFixed(1) + ' ★';
    document.getElementById('count-reviews').textContent = total;

    // Shiriti i çdo niveli: gjerësia = përqindja e vlerësimeve me aq yje
    const bars = document.getElementById('reviews-bars');
    bars.innerHTML = '';
    for (let stars = 5; stars >= 1; stars--) {
      const count = breakdown[stars];
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = stars + ' ★';
      const bar = document.createElement('span');
      bar.className = 'reviews__bar';
      const fill = document.createElement('span');
      fill.style.width = (total > 0 ? (count / total) * 100 : 0) + '%';
      bar.appendChild(fill);
      const number = document.createElement('span');
      number.className = 'reviews__count';
      number.textContent = count;
      item.append(label, bar, number);
      bars.appendChild(item);
    }

    const list = document.getElementById('reviews-list');
    list.innerHTML = '';
    reviews.forEach(function (review) {
      const item = document.createElement('li');
      item.className = 'card review';

      const header = document.createElement('div');
      header.className = 'review__header';
      const avatar = document.createElement('span');
      avatar.className = 'avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = getInitials(review.author);
      const who = document.createElement('div');
      const author = document.createElement('p');
      author.className = 'review__author';
      author.textContent = review.author;
      const date = document.createElement('p');
      date.className = 'review__date';
      date.textContent = formatDate(review.date);
      who.append(author, date);
      const stars = document.createElement('span');
      stars.className = 'review__stars';
      stars.setAttribute('aria-label', review.rating + ' nga 5 yje');
      stars.textContent = starsText(review.rating);
      header.append(avatar, who, stars);

      const text = document.createElement('p');
      text.className = 'review__text';
      text.textContent = review.text;

      item.append(header, text);
      list.appendChild(item);
    });

    if (reviews.length === 0) {
      const item = document.createElement('li');
      item.className = 'card review';
      item.textContent = 'Ende nuk ka komente me shkrim për këtë shitës.';
      list.appendChild(item);
    }
  }

  // Formulari "Lini një vlerësim" – vetëm për përdoruesit e kyçur
  const reviewForm = document.getElementById('review-form');
  const ratingSelect = document.getElementById('review-rating');
  const reviewText = document.getElementById('review-text');
  const reviewError = document.getElementById('review-error');
  const reviewSuccess = document.getElementById('review-success');
  const user = getCurrentUser();

  if (!user) {
    reviewForm.hidden = true;
    document.getElementById('review-login').hidden = false;
    document.getElementById('review-login-link').href = loginLink('profili.html?id=' + sellerId);
  }

  reviewForm.addEventListener('submit', function (event) {
    event.preventDefault();
    reviewSuccess.hidden = true;

    let message = '';
    if (ratingSelect.value === '') {
      message = 'Zgjidhni numrin e yjeve.';
    } else if (reviewText.value.trim().length < 10) {
      message = 'Shkruani të paktën 10 shkronja.';
    }
    reviewError.textContent = message;
    reviewError.hidden = message === '';
    if (message !== '') {
      (ratingSelect.value === '' ? ratingSelect : reviewText).focus();
      return;
    }

    const review = { author: user.name, date: new Date().toISOString(), rating: Number(ratingSelect.value), text: reviewText.value.trim() };
    myReviews.push(review);
    savedReviews[sellerId] = myReviews;
    writeStorage(REVIEWS_KEY, savedReviews);

    reviews.unshift(review);
    breakdown[review.rating]++;
    total++;
    sum += review.rating;
    renderReviews();

    reviewSuccess.textContent = 'Faleminderit! Vlerësimi juaj u publikua.';
    reviewSuccess.hidden = false;
    reviewForm.reset();
  });

  renderFollow();
  renderReviews();
}

setupSellerProfile();
