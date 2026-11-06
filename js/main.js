import { animate as animateChapitre4 } from "./chapitres/ch-04.js";
import { animate as animateChapitre1 } from "./chapitres/ch-01.js";

// Enregistrer ScrollTrigger une seule fois, même si le test ne l'utilise pas.
gsap.registerPlugin(ScrollTrigger);

// Animation test : joue au chargement, sans scrollTrigger.
animateChapitre4();
animateChapitre1();