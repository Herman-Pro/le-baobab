/* ============================================================
   MENU FILTER — Filtrage par catégorie
   Fichier : assets/js/menu-filter.js
   ============================================================ */

function initMenuFilter() {
  const filterBtns = document.querySelectorAll('.menu-filter__btn');
  const platCards  = document.querySelectorAll('.plat-card');

  if (!filterBtns.length || !platCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;

      /* Mettre à jour les boutons actifs */
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      /* Afficher / masquer les cards */
      platCards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initMenuFilter);
