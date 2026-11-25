export function animate() {
    // Animation SplitText des paragraphes du chapitre 2, chacun dans sa propre zone.
    const paragraphes = document.querySelectorAll("#la-preparation #p2, #la-preparation #p3, #la-preparation #p4, #la-preparation #p5");

    // Scène 2 : images synchronisées au défilement et mouvement amplifié.
    const scene2 = document.querySelector("#la-preparation .preparation-layout--scene2");
    if (scene2) {
        const zoneImages = scene2.querySelector(".scene-parallax-frames");
        const frames = gsap.utils.toArray(scene2.querySelectorAll(".frame-scene2"));

        if (zoneImages && frames.length) {
            // Les fichiers 1/4 et 2/3 sont identiques : les positions rendent
            // chaque étape visible même avec seulement deux poses différentes.
            const poses = [
                { x: -65, y: 45, rotation: -7, scale: 0.88 },
                { x: -20, y: 12, rotation: -2, scale: 0.97 },
                { x: 25, y: -15, rotation: 3, scale: 1.06 },
                { x: 70, y: -42, rotation: 8, scale: 1.14 }
            ];
            let frameActive = -1;
            const afficherFrame = index => {
                if (frameActive === index) return;
                frameActive = index;
                frames.forEach((frame, i) => gsap.set(frame, {
                    autoAlpha: i === index ? 1 : 0
                }));
            };

            const mouvement = gsap.timeline({ paused: true });
            poses.forEach((pose, index) => {
                if (index === 0) {
                    mouvement.set(zoneImages, pose, 0);
                } else {
                    mouvement.to(zoneImages, {
                        ...pose,
                        duration: 1,
                        ease: "none"
                    }, index - 1);
                }
            });

            // Ordre demandé : 0001, 0002, 0004, 0003.
            // La deuxième image apparaît vers le milieu de la section.
            const ordreFrames = [0, 1, 3, 2];
            const actualiser = progression => {
                const p = gsap.utils.clamp(0, 1, progression);
                const etape = p < 0.5 ? 0 : p < 0.7 ? 1 : p < 0.85 ? 2 : 3;
                afficherFrame(ordreFrames[etape]);
                mouvement.progress(p);
            };
            actualiser(0);

            ScrollTrigger.create({
                trigger: scene2,
                start: "top bottom",
                end: "bottom top",
                markers: true,
                onUpdate: self => actualiser(self.progress),
                onLeaveBack: () => actualiser(0),
                onLeave: () => actualiser(1)
            });
        }
    }

    paragraphes.forEach(paragraphe => {
        if (!paragraphe.textContent.trim()) return;

        const texte = SplitText.create(paragraphe, {
            type: "lines",
            mask: "lines"
        });

        // Justifier toutes les lignes sauf la dernière, quelle que soit la largeur.
        texte.lines.slice(0, -1).forEach(ligne => ligne.classList.add("ligne-justifiee"));
        texte.lines.at(-1)?.classList.add("ligne-finale");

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
