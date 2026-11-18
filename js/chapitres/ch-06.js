// Chapitre 6 — Sarah : les paragraphes arrivent en douceur au défilement.
export function animate() {
  const paragraphes = gsap.utils.toArray("#mmm-pizza p");

  paragraphes.forEach((paragraphe, index) => {
    gsap.from(paragraphe, {
      y: 70,
      scale: 0.96,
      opacity: 0,
      duration: 1,
      delay: index * 0.05,
      ease: "back.out(1.3)",
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });
}
