/* Définition des limites de déclenchement des animations GSAP (texte et spritesheet) */
function limitesScene(paragraphe, illustration) {
  const elements = [paragraphe, illustration].filter(Boolean);
  const rectangles = () => elements.map(element => element.getBoundingClientRect());
  return {
    trigger: paragraphe,
    start: () => window.scrollY + Math.min(...rectangles().map(rect => rect.top)) - window.innerHeight / 2,
    end: () => window.scrollY + Math.max(...rectangles().map(rect => rect.bottom)) - window.innerHeight / 2,
    /* Révéler à chaque entrée et inverser progressivement à chaque sortie */
    toggleActions: "play reverse play reverse",
    invalidateOnRefresh: true
  };
}

export function animate() {
  /* Chaque paragraphe se révèle ligne par ligne et se déplace à l'opposé de son image */
  const scenes = [
    { paragraphe: "#la-tradition #p1", scene: ".scene4", texteX: -400, imageX: 400 },
    { paragraphe: "#la-tradition #p2", scene: ".scene7", texteX: 400, imageX: -400 },
    { paragraphe: "#la-tradition #p3", scene: ".scene8", texteX: -400, imageX: 400 }
  ];

  const responsive = gsap.matchMedia();

  /* Sur mobile, révéler le texte ligne par ligne sans déplacement horizontal. */
  responsive.add("(max-width: 480px)", () => {
      const textes = [];
      scenes.forEach(({ paragraphe: selecteur }) => {
        const paragraphe = document.querySelector(selecteur);
          if (!paragraphe || !paragraphe.textContent.trim()) return;

          const texte = SplitText.create(paragraphe, {
              type: "lines",
              mask: "lines"
          });
          textes.push(texte);

          /* Masquer les lignes avant l'entrée dans la zone. */
          gsap.set(texte.lines, { yPercent: 100, opacity: 0 });

          /* Jouer ou inverser l'animation selon la présence dans la zone. */
          const animationTexte = gsap.timeline({ paused: true });
          animationTexte.to(texte.lines, {
              yPercent: 0,
              opacity: 1,
              stagger: 0.2,
              duration: 0.6,
              ease: "sine.out"
          });

          const actualiser = self => {
              if (self.isActive) animationTexte.play();
              else animationTexte.reverse();
          };

          ScrollTrigger.create({
              trigger: paragraphe,
              start: "top center",
              end: "bottom top",
              onToggle: actualiser,
              onRefresh: actualiser,
              onUpdate: actualiser
          });
      });
      return () => textes.forEach(texte => texte.revert());
  });

  /* Conserver les animations SplitText sur les autres écrans. */
  responsive.add("(min-width: 480.01px)", () => {
    const textes = [];
    scenes.forEach(({ paragraphe: selecteur, scene, texteX, imageX }) => {
      const paragraphe = document.querySelector(selecteur);
      if (!paragraphe || !paragraphe.textContent.trim()) return;
  
      /* Découpage du paragraphe en lignes animées */
      const texte = SplitText.create(paragraphe, {
        type: "lines",
        mask: "lines"
      });
  
      textes.push(texte);

      /* Justifier toutes les lignes sauf la dernière sur les grands écrans */
      texte.lines.slice(0, -1).forEach(ligne => ligne.classList.add("ligne-justifiee"));
  
      /* Les lignes sont cachées jusqu'à la zone de déclenchement */
      gsap.set(texte.lines, { yPercent: 100, opacity: 0 });
  
      /* Synchronisation de la scène avec ScrollTrigger */
      /*const animationTexte = gsap.timeline({
        scrollTrigger: {
          ...limitesScene(paragraphe, document.querySelector("#la-tradition " + scene)),
        }
      });*/
      const illustration = document.querySelector("#la-tradition " + scene);
      const limites = limitesScene(paragraphe, illustration);
      const animationTexte = gsap.timeline({
        scrollTrigger: limites
      });
  
      /* Limitation des déplacements sur les grands écrans pour garder chaque élément dans sa colonne. */
      const distance = valeur => window.matchMedia("(max-width: 800px)").matches ? 0 : window.matchMedia("(min-width: 1920px)").matches ? Math.sign(valeur) * 24 : valeur;
  
      /* Déplacer le paragraphe entier dans le sens opposé à son image. */
      animationTexte.to(paragraphe, {
        x: () => distance(texteX),
        duration: 1.2,
        ease: "sine.out"
      }, 0);
  
      /* Apparition progressive des lignes et disparition en sens inverse. */
      animationTexte.to(texte.lines, {
        yPercent: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.6,
        ease: "sine.out"
      }, 0);
  
      /* ScrollTrigger synchronise le texte et son illustration. */
      animationTexte.to(scene, {
        x: () => distance(imageX),
        duration: 1.2,
        ease: "sine.out"
      }, 0);
    });
    return () => textes.forEach(texte => texte.revert());
  });

}
