var questions = [
    { question: "Quel langage permet de structurer une page web ?", choix: ["HTML", "Python", "SQL", "C"], bonneReponse: [0] },
    { question: "Quel langage permet de mettre en forme une page web ?", choix: ["Java", "CSS", "SQL", "HTML"], bonneReponse: [1] },
    { question: "Quel langage permet de rendre une page web interactive ?", choix: ["JavaScript", "HTML", "CSS", "SQL"], bonneReponse: [0] },
    { question: "Quelle fonction permet d'afficher un message en Python ?", choix: ["echo()", "print()", "display()", "write()"], bonneReponse: [1] },
    { question: "Quels sont des types de données en Python ?", choix: ["int", "float", "str", "bool"], bonneReponse: [0, 1, 2, 3] },
    { question: "Quel symbole termine une instruction en langage C ?", choix: [";", ":", ".", ","], bonneReponse: [0] },
    { question: "Quelles structures permettent de répéter des instructions ?", choix: ["if", "for", "while", "switch"], bonneReponse: [1, 2] },
    { question: "Que signifie SQL ?", choix: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Standard Quick Language"], bonneReponse: [0] },
    { question: "Quelle commande SQL permet de récupérer des données ?", choix: ["INSERT", "SELECT", "DELETE", "UPDATE"], bonneReponse: [1] },
    { question: "Quel est le rôle d'une clé primaire ?", choix: ["Identifier chaque ligne de manière unique", "Supprimer une table", "Créer une page web", "Modifier une colonne"], bonneReponse: [0] },
    { question: "Que représente un algorithme ?", choix: ["Une suite d'étapes pour résoudre un problème", "Un langage de programmation", "Un logiciel", "Une base de données"], bonneReponse: [0] },
    { question: "Que signifie CSS ?", choix: ["Computer Style System", "Cascading Style Sheets", "Creative Style Software", "Colorful Sheet System"], bonneReponse: [1] },
    { question: "Qu'est-ce qu'une variable ?", choix: ["Un espace mémoire qui contient une valeur", "Une instruction de répétition", "Une valeur qui peut changer", "Une fonction obligatoire"], bonneReponse: [0, 2] },
    { question: "Quel est le rôle d'une fonction ?", choix: ["Regrouper des instructions", "Réutiliser du code", "Supprimer toutes les variables", "Organiser un programme"], bonneReponse: [0, 1, 3] },
    { question: "Que signifie Big Data ?", choix: ["Le traitement de grandes quantités de données", "La création de pages HTML", "L'analyse de données volumineuses", "Un langage de programmation"], bonneReponse: [0, 2] }
];

var formulaire = document.getElementById("quizForm");
var message = document.getElementById("message-erreur");
var resultat = document.getElementById("resultat");

// Afficher les questions dans la page
function afficherQuestions() {
    var contenu = "";

    for (var i = 0; i < questions.length; i++) {
        var q = questions[i];

        var consigne = "Une seule réponse est correcte.";
        if (q.bonneReponse.length > 1) {
            consigne = "Plusieurs réponses sont correctes.";
        }

        contenu += "<section class='question-card' id='question" + i + "'>";
        contenu += "<h3>" + (i + 1) + ". " + q.question + "</h3>";
        contenu += "<p class='consigne'>" + consigne + "</p>";
        contenu += "<div class='choix'>";

        for (var j = 0; j < q.choix.length; j++) {
            contenu += "<label class='choix-item'>";
            contenu += "<input type='checkbox' name='q" + i + "'>";
            contenu += "<span>" + q.choix[j] + "</span>";
            contenu += "</label>";
        }

        contenu += "</div>";
        contenu += "<div class='correction' id='correction" + i + "'></div>";
        contenu += "</section>";
    }

    document.getElementById("questions").innerHTML = contenu;
}

// Vérifier si au moins une case est cochée
function aRepondu(i) {
    var cases = document.getElementsByName("q" + i);

    for (var j = 0; j < cases.length; j++) {
        if (cases[j].checked) {
            return true;
        }
    }
    return false;
}

// Compter les questions répondues
function majCompteur() {
    var total = 0;

    for (var i = 0; i < questions.length; i++) {
        if (aRepondu(i)) {
            total++;
        }
    }
    document.getElementById("compteur").textContent = total;
}

formulaire.addEventListener("change", majCompteur);

// Corriger le quiz
formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    var oubliees = 0;
    for (var i = 0; i < questions.length; i++) {
        var carte = document.getElementById("question" + i);

        if (aRepondu(i)) {
            carte.classList.remove("oubliee");
        } else {
            carte.classList.add("oubliee");
            oubliees++;
        }
    }

    if (oubliees > 0) {
        message.textContent = "Il te reste " + oubliees + " question(s) sans réponse.";
        message.hidden = false;
        return;
    }
    message.hidden = true;

    var score = 0;
    for (var i = 0; i < questions.length; i++) {
        var q = questions[i];
        var cases = document.getElementsByName("q" + i);
        var juste = true;
        var bonnes = "";

        for (var j = 0; j < cases.length; j++) {
            var estBonne = q.bonneReponse.indexOf(j) !== -1;

            if (cases[j].checked !== estBonne) {
                juste = false;
            }
            if (estBonne) {
                bonnes += q.choix[j] + " ; ";
            }
            cases[j].disabled = true;
        }

        var zone = document.getElementById("correction" + i);
        if (juste) {
            score++;
            zone.className = "correction correcte";
            zone.textContent = "Bien joué !";
        } else {
            zone.className = "correction incorrecte";
            zone.textContent = "Pas tout à fait. Il fallait cocher : " + bonnes;
        }
    }

    var commentaire = "Pas facile, hein ? Lis les corrections et réessaie.";
    if (score === questions.length) {
        commentaire = "Sans faute, bravo !";
    } else if (score >= 11) {
        commentaire = "Très beau score, il ne manquait pas grand-chose.";
    } else if (score >= 7) {
        commentaire = "Pas mal ! Regarde les corrections et retente ta chance.";
    }

    document.getElementById("note").textContent = score + " / " + questions.length;
    document.getElementById("message-resultat").textContent = commentaire;
    resultat.hidden = false;
    resultat.scrollIntoView();
});

// Recommencer
document.getElementById("btnRecommencer").addEventListener("click", function () {
    afficherQuestions();
    majCompteur();
    message.hidden = true;
    resultat.hidden = true;
    window.scrollTo(0, 0);
});

afficherQuestions();