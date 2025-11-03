// ===== Gestion des onglets =====
document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.tab-content');

  // Fonction pour changer d'onglet
  function switchTab(targetTab) {
    // Désactiver tous les boutons et contenus
    tabButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });

    tabContents.forEach(content => {
      content.classList.remove('active');
    });

    // Activer le bouton et le contenu ciblés
    const activeButton = document.querySelector(`[data-tab="${targetTab}"]`);
    const activeContent = document.getElementById(targetTab);

    if (activeButton && activeContent) {
      activeButton.classList.add('active');
      activeButton.setAttribute('aria-selected', 'true');
      activeContent.classList.add('active');

      // Re-render MathJax pour le nouveau contenu
      if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([activeContent]).catch((err) => {
          console.error('Erreur MathJax:', err);
        });
      }

      // Sauvegarder l'onglet actif dans localStorage
      localStorage.setItem('activeTab', targetTab);

      // Scroll smooth vers le haut du contenu
      activeContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // Ajouter les écouteurs d'événements aux boutons
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tab = button.dataset.tab;
      switchTab(tab);
    });

    // Support du clavier (Enter et Space)
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const tab = button.dataset.tab;
        switchTab(tab);
      }
    });
  });

  // Navigation au clavier entre les onglets (flèches gauche/droite)
  document.addEventListener('keydown', (e) => {
    const activeButton = document.querySelector('.tab-button.active');
    if (!activeButton) return;

    const buttons = Array.from(tabButtons);
    const currentIndex = buttons.indexOf(activeButton);

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % buttons.length;
      buttons[nextIndex].focus();
      switchTab(buttons[nextIndex].dataset.tab);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + buttons.length) % buttons.length;
      buttons[prevIndex].focus();
      switchTab(buttons[prevIndex].dataset.tab);
    }
  });

  // Restaurer l'onglet actif depuis localStorage
  const savedTab = localStorage.getItem('activeTab');
  if (savedTab && document.getElementById(savedTab)) {
    switchTab(savedTab);
  }

  // Initialiser MathJax après le chargement
  if (window.MathJax) {
    window.MathJax.startup = window.MathJax.startup || {};
    window.MathJax.startup.promise = window.MathJax.startup.promise || Promise.resolve();
    
    window.MathJax.startup.promise.then(() => {
      console.log('MathJax chargé avec succès');
    }).catch((err) => {
      console.error('Erreur lors du chargement de MathJax:', err);
    });
  }
});

// ===== Gestion du mode sombre (optionnel) =====
// Décommenter pour activer le mode sombre
/*
const darkModeToggle = document.createElement('button');
darkModeToggle.textContent = '🌙';
darkModeToggle.style.cssText = 'position: fixed; top: 20px; right: 20px; padding: 10px; border-radius: 50%; border: none; cursor: pointer; font-size: 1.5rem; background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.2);';
document.body.appendChild(darkModeToggle);

darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  darkModeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});
*/

// ===== Amélioration de l'accessibilité =====
// Annoncer les changements d'onglet aux lecteurs d'écran
const announcer = document.createElement('div');
announcer.setAttribute('role', 'status');
announcer.setAttribute('aria-live', 'polite');
announcer.setAttribute('aria-atomic', 'true');
announcer.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
document.body.appendChild(announcer);

document.querySelectorAll('.tab-button').forEach(button => {
  button.addEventListener('click', () => {
    const tabName = button.textContent.trim();
    announcer.textContent = `Onglet ${tabName} activé`;
  });
});
