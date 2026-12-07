import { obtenirIngredients } from "./chapitres/ch-02.js";
import { animate as animateChapitre4 } from "./chapitres/ch-04.js";
import { animate as animateChapitre5 } from "./chapitres/ch-05.js";
import { createNavigation } from "./navigation.js";
import { animate as animateChapitre6 } from "./chapitres/ch-06.js";
import { createProgressionBar } from "./progression.js";
import { animate as animateChapitre1 } from "./chapitres/ch-01.js";
import { animate as animateChapitre2 } from "./chapitres/ch-02.js";
import { animate as animateChapitre3 } from "./chapitres/ch-03.js";

/* Initialisation des extensions GSAP et de la barre de progression. */
gsap.registerPlugin(ScrollTrigger, SplitText);
window.bar = createProgressionBar();

/* Navigation Vue : même liste de chapitres que la barre de progression. */
const chapitresNavigation = Array.from(document.querySelectorAll("#recit .chapitre")).map(section => ({
  id: section.id,
  titre: section.querySelector("h2").textContent
}));
window.nav = createNavigation(chapitresNavigation);

/* Charge les textes et les images des chapitres 1-3 du data.json et les affiche dans le HTML. */
async function chargerContenu() {
  const reponse = await fetch("./data/data.json");
  if (!reponse.ok) throw new Error("Impossible de charger data/data.json");
  const chapitres = await reponse.json();

  chapitres.filter(c => c.responsable === "Nurlika").forEach(chapitre => {
    /* Insertion des paragraphes selon leur identifiant dans le HTML. */
  chapitres.forEach(chapitre => {
    (chapitre.texte ?? []).forEach((texte, index) => {
      const paragraphe = document.querySelector("#" + chapitre.id + " #p" + (index + 1));
      if (paragraphe) paragraphe.textContent = texte;
    });

    /* Chargement des médias et insertion des figures depuis data.json. */
    (chapitre.contenu?.medias ?? []).forEach(media => {
      if (media.cible) {
        const image = document.querySelector(media.cible);
        if (!image) {
          console.warn("Cible média introuvable :", media.id, media.cible);
          return;
        }
        if (media.type === "spritesheet") {
          image.style.backgroundImage = 'url("./' + media.src + '")';
          return;
        }
        image.src = "./" + media.src;
        image.alt = media.alt ?? "";
        if (media.frames) image.dataset.frames = media.frames.join("|");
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

// Précharger les images d'une scène avant de lancer sa lecture.
function animerCalquesSarah() {
  document.querySelectorAll(".scene-sarah").forEach(scene => {
    const calques = Array.from(scene.querySelectorAll("img[data-frames]"));
    if (!calques.length) return;
    let animation;
    let chargement;
    let visible = false;

    async function preparer() {
      const sequences = await Promise.all(calques.map(async image => {
        const frames = image.dataset.frames.split("|");
        const images = await Promise.all(frames.map(async src => {
          const frame = new Image();
          frame.src = "./" + src;
          await frame.decode();
          return frame;
        }));
        return { image, images };
      }));
      const lecture = { index: 0 };
      const longueur = Math.max(...sequences.map(s => s.images.length));
      animation = gsap.to(lecture, {
        index: longueur,
        duration: longueur * 0.15,
        ease: "none",
        repeat: -1,
        paused: true,
        onUpdate() {
          sequences.forEach(({ image, images }) => {
            const index = Math.min(longueur - 1, Math.floor(lecture.index)) % images.length;
            const src = images[index].src;
            if (image.src !== src) image.src = src;
          });
        }
      });
      if (visible) animation.play();
    }

    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) {
        if (!chargement) {
          chargement = preparer().catch(erreur => {
            console.error("Animation de la scène :", scene.dataset.scene, erreur);
            chargement = null;
          });
        }
        if (animation) animation.play();
      } else if (animation) {
        animation.pause();
      }
    }, { rootMargin: "200px 0px" });
    observer.observe(scene);
  });
}

obtenirIngredients();

const contenuCharge = chargerContenu();

/* Lancement des animations des chapitres 1 à 3 après le chargement du contenu. */
contenuCharge
  .then(async () => {
    await document.fonts.ready;
    animateChapitre1();
    animateChapitre2();
    animateChapitre3();
    animateChapitre4();
    animateChapitre5();
    animateChapitre6();
    animerCalquesSarah();
    animerTitres();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  })
  .catch(erreur => console.error("Chargement du récit :", erreur));
animateChapitre4();
animateChapitre5();
animateChapitre6();

/* Animation des titres lettre par lettre au défilement. */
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




function animerTitres() {
  const titresChapitres = document.querySelectorAll(
    "#la-tradition h2, #la-preparation h2, #le-desastre h2, " +
    "#le-grand-repas h2, #la-decouverte h2, #mmm-pizza h2"
  );
  titresChapitres.forEach(titre => {
    const titreFinal = titre.closest("#la-decouverte, #mmm-pizza");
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
          toggleActions: titreFinal ? "play none none none" : "play reverse play reverse",
          invalidateOnRefresh: true
        }
      }
    );
  });
}
