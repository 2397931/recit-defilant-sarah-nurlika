// Chapitre 4 — Sarah : les paragraphes apparaissent au défilement.
export function animate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const paragraphes = gsap.utils.toArray("#le-grand-repas p");

  paragraphes.forEach((paragraphe, index) => {
    gsap.from(paragraphe, {
      x: () => (index % 2 === 0 ? -1 : 1) * (window.innerWidth <= 800 ? 16 : 80),
      y: () => window.innerWidth <= 800 ? 12 : 25,
      opacity: 0,
      duration: window.innerWidth <= 800 ? 0.55 : 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });

  // Scène 1 : chaque plat et ses lignes apparaissent ensemble.
  const repas = document.querySelector(".scene-ch04-01");
  if (repas) {
    const assiettes = repas.querySelectorAll(".assiette-ch04");
    
    const apparition = gsap.timeline({
      scrollTrigger: {
        trigger: repas,
        start: () => window.innerWidth <= 800 ? "center center" : "top top",
        end: () => "+=" + (window.innerWidth <= 800 ? Math.round(window.innerHeight * 1.25) : 1200),
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        scrub: true
      }
    });
    assiettes.forEach((assiette, index) => {
      apparition.fromTo(assiette, { scale: 0.65, autoAlpha: 0 }, {
        scale: 1,
        autoAlpha: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, index);
    });
    apparition.to({}, { duration: 0.6 });
  }

  // Scène 2 : la fourchette part en retrait et revient à sa position d'origine.
  // La position finale (x: 0, y: 0) correspond à l'alignement du PNG exporté.
  const fourchette = document.querySelector(".scene-ch04-02-fourchette");
  const scene = document.querySelector(".scene-ch04-02");

  if (fourchette && scene) {
    gsap.fromTo(fourchette,
      { xPercent: -18, yPercent: 12 },
      {
        xPercent: 0,
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top 85%",
          end: "center 45%",
          scrub: true
        }
      }
    );
  }
  // Scène 4 : les sourcils se lèvent sous l'effet de la surprise.
  const scene4 = document.querySelector(".scene-ch04-04");
  const sourcils = scene4?.querySelector('img[src$="sc-04-sourcils.png"]');

  if (sourcils) {
    gsap.fromTo(sourcils,
      { y: 0 },
      {
        y: -25,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: {
          trigger: scene4,
          start: "top 55%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }
  // Scène 5 : les réactions glissent de gauche à droite, une après l'autre.
  const scene5 = document.querySelector(".scene-ch04-05");
  if (scene5) {
    // Secousse unique des lignes de choc à l'entrée de la scène.
    const lignes = scene5.querySelector('img[src$="sc-05-shock-lines.png"]');
    if (lignes) {
      gsap.timeline({
        scrollTrigger: {
          trigger: scene5,
          start: "top 60%",
          toggleActions: "restart none none reset"
        }
      })
      .set(lignes, { scale: 1.04 })
      .to(lignes, { x: -12, duration: 0.06 })
      .to(lignes, { x: 12, duration: 0.09 })
      .to(lignes, { x: -7, duration: 0.08 })
      .to(lignes, { x: 0, scale: 1, duration: 0.12, ease: "power2.out" });
    }
    const reactions = scene5.querySelectorAll(".ew-ch04");
    gsap.set(reactions, { xPercent: -8, autoAlpha: 0 });
    const glissement = gsap.timeline({
      scrollTrigger: {
        trigger: scene5,
        start: () => window.innerWidth <= 800 ? "center center" : "top top",
        end: () => "+=" + (window.innerWidth <= 800 ? Math.round(window.innerHeight * 0.85) : 1000),
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        scrub: true
      }
    });
    reactions.forEach((reaction, index) => {
      glissement.to(reaction, {
        xPercent: 0,
        autoAlpha: 1,
        duration: 0.65,
        ease: "power2.out"
      }, index);
    });
    glissement.to({}, { duration: 0.5 });
  }
}
