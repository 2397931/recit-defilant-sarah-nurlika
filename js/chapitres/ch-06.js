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

  // Scène 2 : spritesheet en 5 colonnes, lecture automatique.
  const scene = document.querySelector(".scene-ch06-02");
  const spritesheet = document.querySelector(".scene-ch06-02-spritesheet");

  if (scene && spritesheet) {
    const nombreImages = 5;
    const dureeImage = 0.18;
    const positions = Array.from(
      { length: nombreImages },
      (_, i) => `${(i / (nombreImages - 1)) * 100}% 0%`
    );

    // Les frames changent à intervalles fixes, sans être liées au scroll.
    const lecture = { frame: 0 };
    gsap.to(lecture, {
      frame: nombreImages,
      duration: nombreImages * dureeImage,
      ease: "none",
      repeat: -1,
      onUpdate: () => {
        const index = Math.min(nombreImages - 1, Math.floor(lecture.frame));
        spritesheet.style.backgroundPosition = positions[index];
      }
    });

    // Seule l'opacité de la scène dépend de l'entrée dans l'écran.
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
