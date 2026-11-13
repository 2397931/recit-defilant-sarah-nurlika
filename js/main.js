import { animate as animateChapitre4 } from "./chapitres/ch-04.js";
import { animate as animateChapitre1 } from "./chapitres/ch-01.js";

// Enregistrer ScrollTrigger une seule fois, même si le test ne l'utilise pas.
gsap.registerPlugin(ScrollTrigger);

// Animation test : joue au chargement, sans scrollTrigger.
animateChapitre4();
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
