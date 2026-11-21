export function animate() {
    // Animation SplitText des paragraphes du chapitre 2, chacun dans sa propre zone.
    const paragraphes = document.querySelectorAll("#la-preparation #p2, #la-preparation #p3, #la-preparation #p4");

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
