// Chapitre 6 — Sarah : les paragraphes arrivent en douceur au défilement.
export function animate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const paragraphes = gsap.utils.toArray("#mmm-pizza p");

  paragraphes.forEach((paragraphe, index) => {
    gsap.from(paragraphe, {
      y: () => window.innerWidth <= 800 ? 18 : 70,
      scale: () => window.innerWidth <= 800 ? 0.99 : 0.96,
      opacity: 0,
      duration: window.innerWidth <= 800 ? 0.55 : 1,
      delay: index * 0.05,
      ease: "back.out(1.3)",
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });

  // Scène 2 : spritesheet en 4 colonnes et 2 rangées, lecture automatique.
  const scene = document.querySelector(".scene-ch06-02");
  const spritesheet = document.querySelector(".scene-ch06-02-spritesheet");

  if (scene && spritesheet) {
    // Spritesheet : 4 colonnes, 2 rangées (la 5e image en bas à gauche).
    // Le cadre reste fixe : seule la portion visible de l'image change.
    const positions = [
      "0% 0%",
      "33.333333% 0%",
      "66.666667% 0%",
      "100% 0%",
      "0% 100%"
    ];
    const lecture = { frame: 0 };
    const nombreImages = positions.length;
    const dureeImage = 0.18;

    const animation = gsap.to(lecture, {
      frame: nombreImages,
      duration: nombreImages * dureeImage,
      ease: "none",
      repeat: -1,
      paused: true,
      onUpdate: () => {
        const index = Math.min(nombreImages - 1, Math.floor(lecture.frame));
        spritesheet.style.backgroundPosition = positions[index];
      }
    });

    ScrollTrigger.create({
      trigger: scene,
      start: "top bottom",
      end: "bottom top",
      onToggle: self => self.isActive ? animation.play() : animation.pause(0)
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
  // Scène 8 : fermeture du livre, une seule image visible selon le défilement.
  const scene8 = document.querySelector(".scene-ch06-08");
  if (scene8) {
    const images = gsap.utils.toArray(scene8.querySelectorAll(".livre-ch06"));
    let active = -1;
    function afficher(index) {
      if (index === active) return;
      active = index;
      images.forEach((image, i) => gsap.set(image, { autoAlpha: i === index ? 1 : 0 }));
    }
    afficher(0);
    ScrollTrigger.create({
      trigger: scene8,
      start: () => window.innerWidth < 768 ? "center center" : "top top",
      end: () => "+=" + (window.innerWidth < 768 ? Math.round(window.innerHeight * 0.65) : 1000),
      pin: true,
      pinSpacing: true,
      invalidateOnRefresh: true,
      onUpdate: self => afficher(Math.min(images.length - 1, Math.floor(self.progress * images.length))),
      onLeave: () => afficher(images.length - 1),
      onLeaveBack: () => afficher(0),
      onRefresh: self => afficher(Math.min(images.length - 1, Math.floor(self.progress * images.length)))
    });
  }
}
