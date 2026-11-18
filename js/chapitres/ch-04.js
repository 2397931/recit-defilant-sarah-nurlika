// Chapitre 4 — Sarah : les paragraphes apparaissent au défilement.
export function animate() {
  const paragraphes = gsap.utils.toArray("#le-grand-repas p");

  paragraphes.forEach((paragraphe, index) => {
    gsap.from(paragraphe, {
      x: index % 2 === 0 ? -80 : 80,
      y: 25,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });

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
}
