import './styles/styles.scss';

let ticking = false;

window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      document.body.style.setProperty('--scrollTop', `${window.scrollY}px`);
      ticking = false;
    });
  },
  { passive: true },
);
