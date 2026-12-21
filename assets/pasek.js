// Gdy widoczne są główne przyciski kontaktu, nie powtarzaj ich nad treścią.
const pasekKontaktowy = document.querySelector('.pasek');
if (pasekKontaktowy && 'IntersectionObserver' in window) {
  const aktywne = new Set();
  const obserwator = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) aktywne.add(target);
      else aktywne.delete(target);
    }
    pasekKontaktowy.classList.toggle('schowany', aktywne.size > 0);
  }, {rootMargin:'-68px 0px 0px'});
  document.querySelectorAll('.kontakt-akcje,.wycena .cta').forEach(el => obserwator.observe(el));
}
