
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import 'aos/dist/aos.css';
import AOS from 'aos';

import './css/style.css';
import './css/header.css';
import './css/navbar.css';

import { Header, initHeader } from './components/common/Header.js';
import { Navbar } from './components/common/Navbar.js';

import {
  initHeroSlider,
  initAboutCounters
} from './js/script.js';

// Render Header
document.querySelector('#header-root').innerHTML = Header();

// Render Navbar
document.querySelector('#navbar-root').innerHTML = Navbar();

// Initialize functionality
initHeader();
initHeroSlider();
initAboutCounters();

// Initialize AOS Animations
AOS.init({
  duration: 900,
  easing: 'ease-in-out',
  once: true,
  offset: 100,
  delay: 0,
  mirror: false,
  anchorPlacement: 'top-bottom',
  disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
});

// Refresh AOS after page content is rendered
window.addEventListener('load', () => {
  AOS.refreshHard();
});
