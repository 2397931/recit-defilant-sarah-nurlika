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
import { createNavigation } from "./navigation.js";
import { animate as animateChapitre6 } from "./chapitres/ch-06.js";
import { createProgressionBar } from "./progression.js";
import { animate as animateChapitre1 } from "./chapitres/ch-01.js";
import { animate as animateChapitre2 } from "./chapitres/ch-02.js";
import { animate as animateChapitre3 } from "./chapitres/ch-03.js";

gsap.registerPlugin(ScrollTrigger, SplitText);
window.bar = createProgressionBar();

// Navigation Vue : même liste de chapitres que la barre de progression.
const chapitresNavigation = Array.from(document.querySelectorAll("#recit .chapitre")).map(section => ({
  id: section.id,
  titre: section.querySelector("h2").textContent
}));
window.nav = createNavigation(chapitresNavigation);

// Charge les textes et les images des chapitres 1-3 du data.json et les affiche dans le HTML.
async function chargerContenu() {
  const reponse = await fetch("./data/data.json");
  if (!reponse.ok) throw new Error("Impossible de charger data/data.json");
  const chapitres = await reponse.json();

  chapitres.filter(c => c.responsable === "Nurlika").forEach(chapitre => {
    (chapitre.texte ?? []).forEach((texte, index) => {
      const paragraphe = document.querySelector("#" + chapitre.id + " #p" + (index + 1));
      if (paragraphe) paragraphe.textContent = texte;
    });

    (chapitre.contenu?.medias ?? []).forEach(media => {
      if (media.cible) {
        const image = document.querySelector(media.cible);
        if (!image) {
          console.warn("Cible média introuvable :", media.id, media.cible);
          return;
        }
        image.src = "./" + media.src;
        image.alt = media.alt ?? "";
        return;
      }

      if (media.insertion) {
        const separator = media.insertion.indexOf(":");
        const position = media.insertion.slice(0, separator);
        const selector = media.insertion.slice(separator + 1);
        const reference = document.querySelector(selector);
        if (!reference) {
          console.warn("Point d'insertion introuvable :", media.id, selector);
          return;
        }
        const figure = document.createElement("figure");
        figure.className = "media-nurlika media-" + media.id;
        if (media.groupe) figure.classList.add("media-" + media.groupe);
        const image = document.createElement("img");
        image.src = "./" + media.src;
        image.alt = media.alt ?? "";
        image.loading = "lazy";
        figure.append(image);
        if (position === "after") reference.after(figure);
        else reference.before(figure);
      }
    });
  });
}

obtenirIngredients();

const contenuCharge = chargerContenu();

contenuCharge
  .then(() => {
    animateChapitre1();
    animateChapitre2();
    animateChapitre3();
    ScrollTrigger.refresh();
  })
  .catch(erreur => console.error("Chargement du récit :", erreur));
animateChapitre4();
animateChapitre5();
animateChapitre6();

const titresChapitres = document.querySelectorAll(
  "#la-tradition h2, #la-preparation h2, #le-desastre h2, " +
  "#le-grand-repas h2, #la-decouverte h2, #mmm-pizza h2"
);
titresChapitres.forEach(titre => {
  const split = new SplitText(titre, { type: "chars", charsClass: "titre-lettre" });
  gsap.fromTo(split.chars,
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




