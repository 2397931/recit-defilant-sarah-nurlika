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

  // Scène 2 : les images s'enchaînent automatiquement, indépendamment du scroll.
  const scene = document.querySelector(".scene-ch06-02");
  const images = gsap.utils.toArray(".scene-ch06-02-frame");

  if (scene && images.length) {
    gsap.set(images, { opacity: 0 });
    gsap.set(images[0], { opacity: 1 });

    const animation = gsap.timeline({ repeat: -1 });
    images.forEach((image, index) => {
      animation.set(images, { opacity: 0 }, index * 0.18);
      animation.set(image, { opacity: 1 }, index * 0.18);
    });
    animation.set({}, {}, images.length * 0.18);

    // Le défilement ne contrôle que l'apparition du bloc complet.
    gsap.fromTo(scene,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: scene,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }
}
