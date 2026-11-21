export function animate() {
  // Chaque paragraphe du chapitre 1 apparaît ligne par ligne dans sa propre zone.
  const paragraphes = document.querySelectorAll(
    "#la-tradition #p1, #la-tradition #p2, #la-tradition #p3"
  );

  paragraphes.forEach((paragraphe, index) => {
    if (!paragraphe.textContent.trim()) return;

    const texte = SplitText.create(paragraphe, {
      type: "lines",
      mask: "lines"
    });

    // Masquer toutes les lignes jusqu'à l'entrée dans leur zone ScrollTrigger.
    gsap.set(texte.lines, { yPercent: 100, x: index === 1 ? 35 : -35, opacity: 0 });

    const animationTexte = gsap.timeline({
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      }
    });

    animationTexte.to(texte.lines, {
      yPercent: 0,
      x: 0,
      opacity: 1,
      stagger: 0.2,
      duration: 0.6,
      ease: "sine.out"
    });
  });

  // Conserver les mouvements des scènes indépendamment des paragraphes.
  [
    { scene: ".scene4", trigger: "#la-tradition #p1", x: 400 },
    { scene: ".scene7", trigger: "#la-tradition #p2", x: -400 },
    { scene: ".scene8", trigger: "#la-tradition #p3", x: 400 }
  ].forEach(({ scene, trigger, x }) => {
    gsap.to(scene, {
      x,
      scrollTrigger: {
        trigger,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true
      }
    });
  });
}
