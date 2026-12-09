/* Mesurer toute la scène (texte et illustration), même sur les petits écrans. */
/* Les deux limites utilisent le même repère au centre de la fenêtre. */
function limitesScene(paragraphe, illustration) {
    const elements = [paragraphe, illustration].filter(Boolean);
    const rectangles = () => elements.map(element => element.getBoundingClientRect());
    return {
        trigger: paragraphe,
        start: () => window.scrollY + Math.min(...rectangles().map(rect => rect.top)) - window.innerHeight / 2,
        end: () => window.scrollY + Math.max(...rectangles().map(rect => rect.bottom)) - window.innerHeight / 2,
        /* Révéler à chaque entrée et inverser progressivement à chaque sortie. */
        toggleActions: "play reverse play reverse",
        invalidateOnRefresh: true
    };
}

/* Assembler les 13 images de chaque scène dans une grille 4 × 4. */
async function chargerSpritesheet(numero) {
    const scene = document.querySelector("#le-desastre .desastre-scene" + numero);
    if (!scene) return;
    try {
        const canvas = document.createElement("canvas");
        /* Résolution adaptée aux spritesheets pour limiter la mémoire utilisée. */
        const mobile = window.matchMedia("(max-width: 800px)").matches;
        const largeur = mobile ? 512 : 960, hauteur = mobile ? 288 : 540;
        canvas.width = largeur * 4;
        canvas.height = hauteur * 4;
        const ctx = canvas.getContext("2d");
        for (let i = 0; i < 13; i++) {
            const image = await new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = "./assets/images/ch-03/sc-0" + numero + "/sc" + numero + "_" + String(i).padStart(4, "0") + ".webp";
            });
            ctx.drawImage(image, (i % 4) * largeur, Math.floor(i / 4) * hauteur, largeur, hauteur);
        }
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/webp"));
        if (!blob) throw new Error("Spritesheet non généré");
        scene.style.backgroundImage = 'url("' + URL.createObjectURL(blob) + '")';
        scene.classList.add("spritesheet-charge");
    } catch (erreur) {
        console.error("Impossible de charger le spritesheet du chapitre 3, scène " + numero, erreur);
    }
}

/* Chargement des trois spritesheets et animation des paragraphes. */
export function animate() {
    [1, 2, 3].forEach(numero => chargerSpritesheet(numero));
    const paragraphes = document.querySelectorAll("#le-desastre p");
    const responsive = gsap.matchMedia();

    /* Sur mobile, révéler le texte ligne par ligne sans déplacement horizontal. */
    responsive.add("(max-width: 480px)", () => {
        const textes = [];
        paragraphes.forEach(paragraphe => {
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
        paragraphes.forEach((paragraphe) => {
            if (!paragraphe.textContent.trim()) return;
            /* Découpage et justification des lignes du paragraphe. */
            const texte = SplitText.create(paragraphe, { type: "lines", mask: "lines" });
            textes.push(texte);
            texte.lines.slice(0, -1).forEach(ligne => ligne.classList.add("ligne-justifiee"));
            texte.lines.at(-1)?.classList.add("ligne-finale");
            /* Masquage initial des lignes avant leur apparition. */
            gsap.set(texte.lines, { yPercent: 100, opacity: 0 });
            /* Création de la timeline liée aux limites de la scène. */
            const animationTexte = gsap.timeline({
                scrollTrigger: {
                    ...limitesScene(paragraphe, document.querySelector("#le-desastre .desastre-scene" + paragraphe.id.slice(1)))
                }
            });
            /* Déplacement opposé du texte et de son illustration sur grand écran. */
            const numero = Number(paragraphe.id.slice(1));
            if (numero >= 1 && numero <= 3) {
                const distance = () => window.matchMedia("(min-width: 1920px)").matches ? (numero === 2 ? -24 : 24) : 0;
                animationTexte.to(paragraphe, { x: () => -distance(), duration: 1.2, ease: "sine.out" }, 0);
                animationTexte.to("#le-desastre .desastre-scene" + numero, { x: distance, duration: 1.2, ease: "sine.out" }, 0);
            }
            /* Révélation progressive et disparition inversée des lignes. */
            animationTexte.to(texte.lines, { yPercent: 0, opacity: 1, stagger: 0.2, duration: 0.6, ease: "sine.out" }, 0);
        });
        return () => textes.forEach(texte => texte.revert());
    });
}
