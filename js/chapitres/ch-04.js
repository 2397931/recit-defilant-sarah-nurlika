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
}
