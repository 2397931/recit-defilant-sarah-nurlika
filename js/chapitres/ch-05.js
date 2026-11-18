// Chapitre 5 — Sarah : le texte se révèle ligne par ligne au défilement.
export function animate() {
  const paragraphes = gsap.utils.toArray("#la-decouverte p");

  paragraphes.forEach((paragraphe) => {
    const texte = SplitText.create(paragraphe, {
      type: "lines",
      mask: "lines"
    });

    gsap.from(texte.lines, {
      yPercent: 100,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "sine.out",
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });
}
