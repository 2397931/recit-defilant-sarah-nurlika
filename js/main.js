import { animate as animateChapitre4 } from "./chapitres/ch-04.js";

// Enregistrer ScrollTrigger une seule fois, même si le test ne l'utilise pas.
gsap.registerPlugin(ScrollTrigger);

// Animation test : joue au chargement, sans scrollTrigger.
animateChapitre4();
