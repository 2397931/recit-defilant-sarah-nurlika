export function animate() {
    // Animation SplitText des paragraphes du chapitre 2, chacun dans sa propre zone.
    const paragraphes = document.querySelectorAll("#la-preparation #p2, #la-preparation #p3, #la-preparation #p4, #la-preparation #p5");

    // Défilement contrôlé : les images changent et la scène glisse horizontalement.
    const scene2 = document.querySelector("#la-preparation .preparation-layout--scene2");
    if (scene2) {
        const zoneImages = scene2.querySelector(".scene-parallax-frames");
        const frames = gsap.utils.toArray(scene2.querySelectorAll(".frame-scene2"));
        let frameActive = -1;

        const afficherFrame = index => {
            if (index === frameActive) return;
            frameActive = index;
            frames.forEach((frame, i) => gsap.set(frame, { autoAlpha: i === index ? 1 : 0 }));
        };

        afficherFrame(0);

        ScrollTrigger.create({
            trigger: scene2,
            start: "top 80%",
            end: "bottom 20%",
            scrub: true,
            onUpdate: self => {
                const progression = self.progress;
                afficherFrame(Math.min(frames.length - 1, Math.floor(progression * frames.length)));
                // Translation visible en plus du changement d'image.
                gsap.set(zoneImages, { xPercent: -8 + progression * 16 });
            },
            onLeaveBack: () => {
                afficherFrame(0);
                gsap.set(zoneImages, { xPercent: -8 });
            },
            onLeave: () => {
                afficherFrame(frames.length - 1);
                gsap.set(zoneImages, { xPercent: 8 });
            }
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
