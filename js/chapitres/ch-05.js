// Chapitre 5 — Sarah : le texte se révèle ligne par ligne au défilement.
export function animate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const paragraphes = gsap.utils.toArray("#la-decouverte p");

  paragraphes.forEach((paragraphe) => {
    SplitText.create(paragraphe, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(texte) {
        return gsap.from(texte.lines, {
          yPercent: () => window.innerWidth <= 800 ? 50 : 100, opacity: 0,
          duration: window.innerWidth <= 800 ? 0.45 : 0.7,
          stagger: window.innerWidth <= 800 ? 0.06 : 0.15,
          ease: "sine.out",
          scrollTrigger: {
            trigger: paragraphe, start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      }
    });
  });

  // Scène 1 : les pieds partent de la droite et retrouvent leur position initiale.
  const pieds = document.querySelector(".scene-ch05-01-pieds");
  const scene = document.querySelector(".scene-ch05-01");

  if (pieds && scene) {
    gsap.fromTo(pieds,
      { xPercent: 35 },
      {
        xPercent: 0,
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
