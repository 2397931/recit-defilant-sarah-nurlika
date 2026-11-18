/*
 * Médias du récit — les chemins sont centralisés dans data/data.json.
 * Les images déclarées avec une cible sont injectées dans le HTML existant.
 */
async function chargerMedias() {
  const reponse = await fetch("./data/data.json");
  if (!reponse.ok) throw new Error("Impossible de charger data/data.json");
  const chapitres = await reponse.json();

  chapitres
    .filter(chapitre => chapitre.responsable === "Nurlika")
    .forEach(chapitre => {
      (chapitre.contenu?.medias ?? []).forEach(media => {
        if (!media.cible) return;
        const image = document.querySelector(media.cible);
        if (!image) {
          console.warn(`Cible média introuvable pour ${media.id}: ${media.cible}`);
          return;
        }
        image.src = `./${media.src}`;
        image.alt = media.alt ?? "";
      });
    });
}

chargerMedias().catch(erreur => console.error("Chargement des médias :", erreur));

import { animate as animateChapitre1 } from "./chapitres/ch-01.js";

// Enregistrer les plugins GSAP une seule fois.
gsap.registerPlugin(ScrollTrigger, SplitText);

// Animations du chapitre 1.
animateChapitre1();

// Détection du chapitre actif pour la barre de progression.
const progression = document.querySelector("#progression");
const sections = document.querySelectorAll(".intro-recit, .chapitre");

const observateur = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progression.dataset.chapitre = entry.target.dataset.chapitre;
      }
    });
  },
  {
    root: null,
    rootMargin: "-40% 0px -40% 0px",
    threshold: 0
  }
);

sections.forEach(section => observateur.observe(section));

// Animation des titres de tous les chapitres.
const titresChapitres = document.querySelectorAll(
  "#la-tradition h2, #la-preparation h2, #le-desastre h2, " +
  "#le-grand-repas h2, #la-decouverte h2, #mmm-pizza h2"
);

titresChapitres.forEach(titre => {
  const split = new SplitText(titre, {
    type: "chars",
    charsClass: "titre-lettre"
  });

  gsap.fromTo(
    split.chars,
    { opacity: 0, y: 40, rotationX: -90 },
    {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.6,
      stagger: { each: 0.04, from: "start" },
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
