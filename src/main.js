
// =========================================
// BOOTSTRAP
// =========================================

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// =========================================
// AOS
// =========================================

import 'aos/dist/aos.css';
import AOS from 'aos';

// =========================================
// GLOBAL CSS
// =========================================

import './css/style.css';
import './css/header.css';
import './css/navbar.css';
import './css/footer.css';
import './css/blog.css';
import './css/cta.css';
import './css/floating-actions.css';

// About CSS
import './css/about/our-history.css';
import './css/about/why-mohiniraj.css';

// Contact CSS
import './css/contact.css';

// =========================================
// COMMON COMPONENTS
// =========================================

import { Header, initHeader } from './components/common/Header.js';
import { Navbar, initNavbar } from './components/common/Navbar.js';
import { Footer } from './components/common/Footer.js';
import { BlogSection } from './components/common/BlogSection.js';
import { CTA, initCTA } from './components/common/CTA.js';

import {
  FloatingActions,
  initFloatingActions
} from './components/common/FloatingActions.js';

// =========================================
// ABOUT PAGES
// =========================================

import {
  OurHistoryPage,
  initOurHistoryPage
} from './pages/about/ourhistory.js';

import {
  WhyMohinirajPage,
  initWhyMohinirajPage
} from './pages/about/whymohiniraj.js';

// =========================================
// CONTACT PAGE
// =========================================

import {
  Contact,
  initContact
} from './pages/contact.js';

// =========================================
// GLOBAL SCRIPTS
// =========================================

import {
  initHeroSlider,
  initAboutCounters,
  initBestsellers,
  initReviewsScroller
} from './js/script.js';

// =========================================
// CURRENT PAGE
// =========================================

const currentPath = window.location.pathname.toLowerCase();

const isHomePage =
  currentPath === '/' ||
  currentPath.endsWith('/index.html');

const isContactPage =
  currentPath.endsWith('/contact.html') ||
  currentPath.endsWith('/contact');

const isWhyPage =
  currentPath.endsWith('/why-mohiniraj.html');

const isHistoryPage =
  currentPath.endsWith('/our-history.html');

// =========================================
// PAGE LOADER
// =========================================

(function initPageLoader() {

  const loader = document.getElementById('site-loader');

  if (!loader) return;

  let hidden = false;

  const hideLoader = () => {

    if (hidden) return;

    hidden = true;

    loader.classList.add('is-hidden');

    window.setTimeout(() => {
      loader.remove();
    }, 600);

  };

  let navigationType = 'navigate';

  try {

    navigationType =
      performance.getEntriesByType('navigation')[0]?.type || 'navigate';

  } catch (error) {
    // Ignore performance API errors
  }

  const isReload = navigationType === 'reload';

  const seenKey = 'mohiniraj:loader-seen';

  let alreadySeen = false;

  try {

    alreadySeen = sessionStorage.getItem(seenKey) === '1';

  } catch (error) {
    // Ignore storage errors
  }

  if (alreadySeen && !isReload) {

    hideLoader();

    return;

  }

  try {

    sessionStorage.setItem(seenKey, '1');

  } catch (error) {
    // Ignore storage errors
  }

  const startedAt = Date.now();

  const minimumVisibleMs = 950;

  const finish = () => {

    const remaining = Math.max(
      0,
      minimumVisibleMs - (Date.now() - startedAt)
    );

    window.setTimeout(hideLoader, remaining);

  };

  if (document.readyState === 'complete') {

    finish();

  } else {

    window.addEventListener('load', finish, { once: true });

  }

  window.setTimeout(hideLoader, 3000);

})();

// =========================================
// SHARED COMPONENT RENDERING
// =========================================

const renderInto = (selector, template) => {

  const root = document.querySelector(selector);

  if (root && typeof template === 'function') {

    root.innerHTML = template();

  }

};

// Header
renderInto('#header-root', Header);

// Navbar
renderInto('#navbar-root', Navbar);

// Footer
renderInto('#footer-root', Footer);

// Homepage Blog Section
renderInto('#blog-root', BlogSection);

// CTA
renderInto('#cta-root', CTA);

// =========================================
// PAGE ROUTING
// =========================================

const pageRoot = document.querySelector('#page-root');

if (pageRoot) {

  if (isContactPage) {

    pageRoot.innerHTML = Contact();

  }

  else if (isWhyPage) {

    pageRoot.innerHTML = WhyMohinirajPage();

  }

  else if (isHistoryPage) {

    pageRoot.innerHTML = OurHistoryPage();

  }

}

// =========================================
// PAGE-SPECIFIC INITIALIZATION
// =========================================

initCTA();

// Our History
if (isHistoryPage) {

  initOurHistoryPage();

}

// Why Mohiniraj
if (isWhyPage) {

  initWhyMohinirajPage();

}

// Contact
if (isContactPage) {

  initContact();

}

// =========================================
// FLOATING ACTIONS
// =========================================

document.body.insertAdjacentHTML(
  'beforeend',
  FloatingActions()
);

initFloatingActions();

// =========================================
// HEADER & NAVBAR INITIALIZATION
// =========================================

initHeader();

initNavbar();

// =========================================
// HOMEPAGE INITIALIZATION
// =========================================

if (isHomePage) {

  initHeroSlider();

  initAboutCounters();

  initBestsellers();

  initReviewsScroller();

}

// =========================================
// AOS ANIMATIONS
// =========================================

AOS.init({

  duration: 900,

  easing: 'ease-in-out',

  once: true,

  offset: 100,

  delay: 0,

  mirror: false,

  anchorPlacement: 'top-bottom',

  disable: window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

});

// =========================================
// REFRESH AOS
// =========================================

window.addEventListener('load', () => {

  AOS.refreshHard();

});
