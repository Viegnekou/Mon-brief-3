// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====

// On récupère le bouton ☰ et le menu de navigation.
const html = document.documentElement;
html.classList.add("script_actif");
const boutonMenu = document.querySelector("#bouton-menu");
const menu = document.querySelector("#menu_principal");

// On vérifie que les deux éléments existent sur la page.
if (boutonMenu && menu) {

  // Au clic sur le bouton, on ouvre ou ferme le menu.
  boutonMenu.addEventListener("click", () => {

    // classList.toggle("ouvert") ajoute la classe si elle n'est pas là,
    // et l'enlève si elle est déjà là. Ça renvoie true/false.
    const estOuvert = menu.classList.toggle("ouvert");

    // On met à jour l'attribut aria-expanded pour l'accessibilité.
    boutonMenu.setAttribute("aria-expanded", String(estOuvert));
  });
}
// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
