export function animate() {
    // Anime chaque paragraphe du chapitre 2 ligne par ligne au défilement.
    const chapitre = document.querySelector("#la-preparation");
    if (!chapitre) return;

    const paragraphes = chapitre.querySelectorAll("#p2, #p3, #p4");

    paragraphes.forEach(paragraphe => {
        if (!paragraphe.textContent.trim()) return;

        const split = SplitText.create(paragraphe, {
            type: "lines",
            mask: "lines",
            linesClass: "ligne-chapitre2"
        });

        gsap.from(split.lines, {
            yPercent: 100,
            opacity: 0,
            duration: 0.7,
            stagger: 0.16,
            ease: "power2.out",
            scrollTrigger: {
                // Le texte à droite commence quand on entre dans le chapitre 2.
                trigger: paragraphe.id === "p2" ? chapitre : paragraphe,
                start: paragraphe.id === "p2" ? "top 70%" : "top 85%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true
            }
        });
    });
}
