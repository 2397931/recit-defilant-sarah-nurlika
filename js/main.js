/*
import * as ch01 from "./js/chapitres/ch-01.js";
import * as ch02 from "./js/chapitres/ch-02.js";
import * as ch03 from "./js/chapitres/ch-03.js";
import * as ch04 from "./js/chapitres/ch-04.js";
import * as ch05 from "./js/chapitres/ch-05.js";
import * as ch06 from "./js/chapitres/ch-06.js";

import * as chap1 from "./css/chapitres/ch-01.css";
import * as chap2 from "./css/chapitres/ch-02.css";
import * as chap3 from "./css/chapitres/ch-03.css";
import * as chap4 from "./css/chapitres/ch-04.css";
import * as chap5 from "./css/chapitres/ch-05.css";
import * as chap6 from "./css/chapitres/ch-06.css";
*/



import { obtenirIngredients } from "./chapitres/ch-02.js";
import { animate as animateChapitre4 } from "./chapitres/ch-04.js";
import { animate as animateChapitre5 } from "./chapitres/ch-05.js";
import { animate as animateChapitre6 } from "./chapitres/ch-06.js";
import { animate as animateChapitre1 } from "./chapitres/ch-01.js";

// Enregistrer ScrollTrigger une seule fois, même si le test ne l'utilise pas.
gsap.registerPlugin(ScrollTrigger, SplitText);

// Animations des paragraphes déclenchées au défilement.
obtenirIngredients();
animateChapitre4();
animateChapitre5();
animateChapitre6();
animateChapitre1();




// DÉTECTION DU CHAPITRE ACTIF POUR LA BARRE DE PROGRESSION

const progression = document.querySelector("#progression");

const sections = document.querySelectorAll(
    ".intro-recit, .chapitre"
);

const observateur = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const chapitre = entry.target.dataset.chapitre;

                progression.dataset.chapitre = chapitre;

            }

        });

    },
    {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0
    }
);

// Observer chaque section

sections.forEach((section) => {
    observateur.observe(section);
});






// ANIMATION DES TITRES DES CHAPITRES
// Sélectionner tous les titres des chapitres
const titresChapitres = document.querySelectorAll(
    "#la-tradition h2, " +
    "#la-preparation h2, " +
    "#le-desastre h2, " +
    "#le-grand-repas h2, " +
    "#la-decouverte h2, " +
    "#mmm-pizza h2"
);

// Parcourir chaque titre
titresChapitres.forEach((titre) => {

    // Séparer le titre en lettres
    const split = new SplitText(titre, {
        type: "chars",
        charsClass: "titre-lettre"
    });

    // Animation avec ScrollTrigger
    gsap.fromTo(split.chars,

        // ÉTAT INITIAL
        {
            opacity: 0,
            y: 40,
            rotationX: -90
        },

        // ÉTAT FINAL
        {
            opacity: 1,
            y: 0,
            rotationX: 0,

            duration: 0.6,
            stagger: {
                each: 0.04,
                from: "start"
            },

            ease: "elastic.out",

            scrollTrigger: {
                trigger: titre,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play reverse play reverse"
            }
        }
    );

});