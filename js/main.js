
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

const contenuCharge = chargerContenu();

import { animate as animateChapitre1 } from "./chapitres/ch-01.js";
import { animate as animateChapitre4 } from "./chapitres/ch-04.js";

gsap.registerPlugin(ScrollTrigger, SplitText);
contenuCharge
  .then(() => animateChapitre1())
  .catch(erreur => console.error("Chargement du récit :", erreur));
animateChapitre4();

const progression = document.querySelector("#progression");
const sections = document.querySelectorAll(".intro-recit, .chapitre");
const observateur = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) progression.dataset.chapitre = entry.target.dataset.chapitre;
  });
}, {
  root: null,
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0
});
sections.forEach(section => observateur.observe(section));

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
