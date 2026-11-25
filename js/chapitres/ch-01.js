export function animate() {
  // Chaque paragraphe se révèle ligne par ligne et se déplace à l'opposé de son image.
  const scenes = [
    { paragraphe: "#la-tradition #p1", scene: ".scene4", texteX: -400, imageX: 400 },
    { paragraphe: "#la-tradition #p2", scene: ".scene7", texteX: 400, imageX: -400 },
    { paragraphe: "#la-tradition #p3", scene: ".scene8", texteX: -400, imageX: 400 }
  ];

  scenes.forEach(({ paragraphe: selecteur, scene, texteX, imageX }) => {
    const paragraphe = document.querySelector(selecteur);
    if (!paragraphe || !paragraphe.textContent.trim()) return;

    const texte = SplitText.create(paragraphe, {
      type: "lines",
      mask: "lines"
    });

        // Justifier toutes les lignes sauf la dernière sur les grands écrans.
        texte.lines.slice(0, -1).forEach(ligne => ligne.classList.add("ligne-justifiee"));

    // Les lignes restent cachées jusqu'à la zone de déclenchement.
    gsap.set(texte.lines, { yPercent: 100, opacity: 0 });

    const animationTexte = gsap.timeline({
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true,
        invalidateOnRefresh: true
      }
    });

    // Limiter les déplacements sur les grands écrans pour garder chaque élément dans sa colonne.
    const distance = valeur => window.matchMedia("(min-width: 1921px)").matches ? Math.sign(valeur) * 24 : valeur;

    // Déplacer le paragraphe entier dans le sens opposé à son image.
    animationTexte.to(paragraphe, {
      x: () => distance(texteX),
      duration: 1.2,
      ease: "sine.out"
    }, 0);

    animationTexte.to(texte.lines, {
      yPercent: 0,
      opacity: 1,
      stagger: 0.2,
      duration: 0.6,
      ease: "sine.out"
    }, 0);

    // Animation de l'image en face du paragraphe.
    gsap.to(scene, {
      x: () => distance(imageX),
      scrollTrigger: {
        trigger: paragraphe,
        start: "top 50%",
        end: "bottom 35%",
        toggleActions: "play reverse play reverse",
        markers: true,
        invalidateOnRefresh: true
      }
    });
  });
}
