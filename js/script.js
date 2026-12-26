// 1. Afficher l'année automatiquement dans le pied de page

var annee = document.getElementById('annee');

if (annee) {
    annee.textContent = new Date().getFullYear();
}


// 2. Page compétences : boutons de filtre

var boutonsFiltre = document.querySelectorAll('.filtre');
var categories = document.querySelectorAll('.categorie');

for (var i = 0; i < boutonsFiltre.length; i++) {

    boutonsFiltre[i].addEventListener('click', function () {

        var choix = this.getAttribute('data-filtre');

        // Afficher ou cacher les catégories
        for (var j = 0; j < categories.length; j++) {
            var cat = categories[j];

            if (choix === 'tous' || cat.getAttribute('data-categorie') === choix) {
                cat.style.display = '';
            } else {
                cat.style.display = 'none';
            }
        }

        // Activer seulement le bouton sélectionné
        for (var k = 0; k < boutonsFiltre.length; k++) {
            boutonsFiltre[k].classList.remove('actif');
        }
        this.classList.add('actif');
    });
}