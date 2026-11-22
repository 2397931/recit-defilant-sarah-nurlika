export function animate() {
    // Animation SplitText des paragraphes du chapitre 2, chacun dans sa propre zone.
    const paragraphes = document.querySelectorAll("#la-preparation #p2, #la-preparation #p3, #la-preparation #p4");

    // Les quatre images changent selon la position du défilement.
    const scene2 = document.querySelector("#la-preparation .preparation-layout--scene2");
    if (scene2) {
        const frames = gsap.utils.toArray(scene2.querySelectorAll(".frame-scene2"));
        const afficherFrame = index => frames.forEach((frame, i) => {
            gsap.set(frame, { autoAlpha: i === index ? 1 : 0 });
        });
        afficherFrame(0);
        ScrollTrigger.create({
            trigger: scene2,
            start: "top 85%",
            end: "bottom 15%",
            onUpdate: self => {
                const index = Math.min(frames.length - 1, Math.floor(self.progress * frames.length));
                afficherFrame(index);
            },
            onLeaveBack: () => afficherFrame(0),
            onLeave: () => afficherFrame(frames.length - 1)
        });
    }

    paragraphes.forEach(paragraphe => {
        if (!paragraphe.textContent.trim()) return;

        const texte = SplitText.create(paragraphe, {
            type: "lines",
            mask: "lines"
        });

        // Les lignes sont cachées dès la création de l'animation.
        gsap.set(texte.lines, { yPercent: 100, opacity: 0 });

        const animationTexte = gsap.timeline({
            scrollTrigger: {
                trigger: paragraphe,
                start: "top 50%",
                end: "bottom 35%",
                toggleActions: "play reverse play reverse",
                // Décommenter pour voir les limites de chaque zone :
                // markers: true
            }
        });

        animationTexte.to(texte.lines, {
            yPercent: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 0.6,
            ease: "sine.out"
        });
    });
}
