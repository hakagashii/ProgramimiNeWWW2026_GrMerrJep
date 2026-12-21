/* =========================================================
   MerrJep – llogaritë e përdoruesve (ngarkohet në çdo faqe)
   Llogaritë ruhen në localStorage të shfletuesit, prandaj mbeten
   edhe pas rifreskimit ose mbylljes së faqes.
   ========================================================= */

const USERS_KEY = 'merrjep-users';
const SESSION_KEY = 'merrjep-user';

// Llogaria e gatshme për provë
const DEMO_USER = {
  name: 'Demo Përdorues',
  email: 'demo@merrjep.com',
  phone: '+383 44 000 000',
  password: 'Demo1234',
  createdAt: '2026-01-01',
};

// Kthen listën e llogarive të ruajtura (llogaria demo është gjithmonë aty)
function getUsers() {
  let users = [];
  try {
    users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (error) {
    users = [];
  }
  if (!users.some(function (user) { return user.email === DEMO_USER.email; })) {
    users.unshift(DEMO_USER);
  }
  return users;
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUser(email) {
  const wanted = email.trim().toLowerCase();
  return getUsers().find(function (user) {
    return user.email === wanted;
  });
}

// Përdoruesi i kyçur tani (ose null)
function getCurrentUser() {
  const email = localStorage.getItem(SESSION_KEY);
  return email ? findUser(email) || null : null;
}

function loginUser(email) {
  localStorage.setItem(SESSION_KEY, email.trim().toLowerCase());
  updateHeaderUser();
}

function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  updateHeaderUser();
}

// "Haka Gashi" -> "HG"
function userInitials(name) {
  return name.split(' ').filter(function (word) {
    return word !== '';
  }).map(function (word) {
    return word[0];
  }).join('').slice(0, 2).toUpperCase();
}

// Ikona e përdoruesit në header: inicialet kur je i kyçur
function updateHeaderUser() {
  const link = document.querySelector('.header__user');
  if (!link) return;
  const user = getCurrentUser();
  const icon = link.querySelector('.icon');
  let avatar = link.querySelector('.header__avatar');

  if (user) {
    if (!avatar) {
      avatar = document.createElement('span');
      avatar.className = 'header__avatar';
      link.appendChild(avatar);
    }
    avatar.textContent = userInitials(user.name);
    icon.style.display = 'none';
    link.setAttribute('aria-label', 'Llogaria ime – ' + user.name);
  } else {
    if (avatar) avatar.remove();
    icon.style.display = '';
    link.setAttribute('aria-label', 'Hyr ose regjistrohu');
  }
}

// ---------- Lexim / ruajtje e përgjithshme në localStorage ----------
function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Adresa ku kthehet përdoruesi pas hyrjes, p.sh. hyrja.html?kthehu=posto.html
function loginLink(returnPage) {
  return 'hyrja.html?kthehu=' + encodeURIComponent(returnPage);
}

// ---------- Njoftimet e postuara nga përdoruesit ----------
const LISTINGS_KEY = 'merrjep-listings';

function getUserListings() {
  return readStorage(LISTINGS_KEY, []);
}

function saveUserListings(listings) {
  writeStorage(LISTINGS_KEY, listings);
}

function findUserListing(id) {
  return getUserListings().find(function (listing) {
    return listing.id === id;
  });
}

// Koha nga postimi: "tani", "15 min", "3 orë", "2 ditë"
function timeAgo(dateText) {
  const minutes = Math.floor((Date.now() - new Date(dateText).getTime()) / 60000);
  if (minutes < 1) return 'tani';
  if (minutes < 60) return minutes + ' min';
  if (minutes < 24 * 60) return Math.floor(minutes / 60) + ' orë';
  const days = Math.floor(minutes / (24 * 60));
  return days === 1 ? '1 ditë' : days + ' ditë';
}

// Kopjon një ikonë SVG që ekziston tashmë në faqe
function copyIcon(selector, target) {
  const icon = document.querySelector(selector);
  if (icon) target.appendChild(icon.cloneNode(true));
}

// Krijon kartelën e një njoftimi të postuar (si kartelat e tjera në HTML)
function createListingCard(listing, withDetails) {
  const card = document.createElement('article');
  card.className = 'listing-card';
  card.dataset.id = listing.id;
  card.dataset.category = listing.category;

  const imageBox = document.createElement('div');
  imageBox.className = 'listing-card__image';
  const image = document.createElement('img');
  image.src = listing.images[0];
  image.alt = listing.title;
  image.loading = 'lazy';
  imageBox.appendChild(image);
  if (listing.badge) {
    const badge = document.createElement('span');
    badge.className = 'listing-card__badge badge badge--' + listing.badgeColor;
    badge.textContent = listing.badge;
    imageBox.appendChild(badge);
  }

  const body = document.createElement('div');
  body.className = 'listing-card__body';

  const title = document.createElement('h3');
  title.className = 'listing-card__title';
  const link = document.createElement('a');
  link.className = 'listing-card__link';
  link.href = 'njoftimi.html?id=' + listing.id;
  link.textContent = listing.title;
  title.appendChild(link);

  const priceRow = document.createElement('div');
  priceRow.className = 'listing-card__price-row';
  const price = document.createElement('p');
  price.className = 'listing-card__price';
  price.textContent = listing.price.toLocaleString('en-US') + ' €';
  priceRow.appendChild(price);

  const meta = document.createElement('p');
  meta.className = 'listing-card__meta';
  const city = document.createElement('span');
  city.className = 'listing-card__city';
  copyIcon('.listing-card__city .icon', city); // ikona e vendndodhjes nga kartelat e tjera
  city.append(listing.city);
  const time = document.createElement('span');
  time.className = 'listing-card__time';
  time.textContent = timeAgo(listing.createdAt);
  meta.append(city, time);

  if (withDetails) {
    // Kartela e katalogut: titulli sipër, përshkrimi dhe butoni ♡
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.className = 'favorite-button';
    heart.dataset.id = listing.id;
    heart.setAttribute('aria-pressed', 'false');
    heart.setAttribute('aria-label', 'Ruaj njoftimin');
    copyIcon('.favorite-button .icon', heart);
    imageBox.appendChild(heart);

    const text = document.createElement('p');
    text.className = 'listing-card__text';
    text.textContent = listing.description.length > 110 ? listing.description.slice(0, 110) + '…' : listing.description;
    body.append(title, priceRow, text, meta);
  } else {
    body.append(priceRow, title, meta);
  }

  card.append(imageBox, body);
  return card;
}

// Secili futet në krye, kështu më i riu del i pari.
// Njoftimet e reja shfaqen të parat te katalogu dhe te "Shtuara së fundi" në ballinë
function showUserListings() {
  const listings = getUserListings(); // nga më i vjetri te më i riu
  if (listings.length === 0) return;

  const catalogGrid = document.getElementById('listing-grid');
  if (catalogGrid) {
    listings.forEach(function (listing) {
      catalogGrid.insertBefore(createListingCard(listing, true), catalogGrid.firstChild);
    });
  }

  const recentGrid = document.getElementById('recent-grid');
  if (recentGrid) {
    listings.slice(-5).forEach(function (listing) {
      recentGrid.insertBefore(createListingCard(listing, false), recentGrid.firstChild);
    });
    // Ballina mbetet me 12 kartela
    while (recentGrid.children.length > 12) {
      recentGrid.lastElementChild.remove();
    }
  }
}

updateHeaderUser();
showUserListings();
