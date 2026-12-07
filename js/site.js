/* Shared behaviour for sub-pages (/figure-review/, /de/): nav, footer year, Calendly popup. */
(function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.getElementById('nav');
  if (nav) {
    const toggle = nav.querySelector('.nav-toggle');
    const links = document.getElementById('nav-links');
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    const setMenu = (open) => {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    };
    toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  }

  /* Calendly popup; if the script is blocked the link opens Calendly in a new tab. */
  document.querySelectorAll('.js-book').forEach(btn => btn.addEventListener('click', (e) => {
    if (window.Calendly && typeof Calendly.initPopupWidget === 'function') {
      e.preventDefault();
      Calendly.initPopupWidget({ url: 'https://calendly.com/datawithalexandra?primary_color=3d7b5b&hide_gdpr_banner=1' });
    }
  }));
})();
