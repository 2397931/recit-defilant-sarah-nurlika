/* Mesure le texte et illustration, même sur les petits écrans. */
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

/* Chapitre 2 - Scène 2 : préparation des pâtes */
async function chargerIngredients() {
    try {
        const reponse = await fetch("https://exactcup.github.io/api/v1/ingredients.json");
        if (!reponse.ok) {
            throw new Error("Erreur API (" + reponse.status + ")");
        }
        const data = await reponse.json();
        console.log(data);

        const farine = data.ingredients[0];
        const huile = data.ingredients[22];

        console.log("Farine :", farine.grams_per_us_cup, "g/tasse");
        console.log("Huile d'olive :", huile.grams_per_us_tablespoon, "g/cuillère à soupe");
        console.log("Source : https://exactcup.github.io/ (CC BY 4.0)");

        // Affichage des données sur le site
        document.querySelector("#quantite-farine").textContent =
            farine.grams_per_us_cup + " g";
        document.querySelector("#quantite-huile").textContent =
            huile.grams_per_us_tablespoon + " g";
    } catch (erreur) {
        console.error("Erreur API :", erreur);
        console.log("Données hors ligne");
        console.log("Farine :", 120, "g/tasse");
        console.log("Huile d'olive :", 13.5, "g/cuillère à soupe");
        console.log("Source : https://exactcup.github.io/ (CC BY 4.0)");

        // Données hors ligne
        document.querySelector("#quantite-farine").textContent = "120 g";
        document.querySelector("#quantite-huile").textContent = "13,5 g";
        document.querySelector("#source-ingredients").textContent =
            "Source : ExactCup — Données hors ligne";
    }
}

/* Déclenchement de la requête API à proximité de la scène 2. */
export function obtenirIngredients() {
    const scene = document.querySelector("#la-preparation .preparation-layout--scene2");
    if (!scene) return;

    const observateur = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            observateur.disconnect();
            chargerIngredients();
        }
    }, { rootMargin: "200px 0px", threshold: 0 });

    observateur.observe(scene);
}

/* Assembler les 13 images originales en spritesheet dans le navigateur. */
async function chargerSpritesheet(selecteur) {
    const scene = document.querySelector(selecteur);
    if (!scene || !scene.dataset.frames) return;
    const frames = scene.dataset.frames.split("|");
    try {
        /* Adaptation de la résolution du spritesheet selon la largeur de l'écran. */
        const mobile = window.matchMedia("(max-width: 800px)").matches;
        const largeur = mobile ? 512 : 1920;
        const hauteur = mobile ? 288 : 1080;
        const canvas = document.createElement("canvas");
        canvas.width = largeur * 4;
        canvas.height = hauteur * 4;
        const ctx = canvas.getContext("2d");
        for (let i = 0; i < frames.length; i++) {
            const image = await new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = frames[i];
            });
            ctx.drawImage(image, (i % 4) * largeur, Math.floor(i / 4) * hauteur, largeur, hauteur);
        }
        /* Conversion du canvas en image et activation de l'animation CSS. */
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/webp"));
        if (!blob) throw new Error("Spritesheet non généré");
        scene.style.backgroundImage = 'url("' + URL.createObjectURL(blob) + '")';
        scene.classList.add("spritesheet-charge");
    } catch (erreur) {
        console.error("Impossible de charger le spritesheet " + selecteur, erreur);
    }
}

export function animate() {
    chargerSpritesheet("#la-preparation .scene3-cuisson");
    chargerSpritesheet("#la-preparation .scene4-chat");
    chargerSpritesheet("#la-preparation .scene5-traces");
    /* Animation SplitText des paragraphes du chapitre 2, chacun dans sa propre zone. */
    const paragraphes = document.querySelectorAll("#la-preparation #p2, #la-preparation #p3, #la-preparation #p4, #la-preparation #p5, #la-preparation #p6");

    /* Scène 2 : images synchronisées au défilement et mouvement amplifié. */
    const scene2 = document.querySelector("#la-preparation .preparation-layout--scene2");
    if (scene2) {
        const zoneImages = scene2.querySelector(".scene-parallax-frames");
        const frames = gsap.utils.toArray(scene2.querySelectorAll(".frame-scene2"));

        if (zoneImages && frames.length) {

            /* chaque étape visible même avec seulement deux poses différentes. */
            const poses = [
                { x: -65, y: 45, rotation: -7, scale: 0.88 },
                { x: -20, y: 12, rotation: -2, scale: 0.97 },
                { x: 25, y: -15, rotation: 3, scale: 1.06 },
                { x: 70, y: -42, rotation: 8, scale: 1.14 }
            ];
            /* Limiter les déplacements sur mobile pour garder les images dans l'écran. */
            if (window.matchMedia("(max-width: 800px)").matches) {
                poses.forEach(pose => { pose.x *= 0.12; pose.y *= 0.15; pose.rotation *= 0.25; pose.scale = Math.min(pose.scale, 0.94); });
            }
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


            /* La deuxième image apparaît vers le milieu de la section. */
            const ordreFrames = [0, 1, 3, 2];
            const actualiser = progression => {
                const p = gsap.utils.clamp(0, 1, progression);
                const etape = p < 0.5 ? 0 : p < 0.7 ? 1 : p < 0.85 ? 2 : 3;
                afficherFrame(ordreFrames[etape]);
                mouvement.progress(p);
            };
            actualiser(0);

            /* Synchronisation des images avec la progression du défilement. */
            ScrollTrigger.create({
                trigger: scene2,
                start: "top center",
                end: "bottom center",
                invalidateOnRefresh: true,
                onUpdate: self => actualiser(self.progress),
                onLeaveBack: () => actualiser(0),
                onLeave: () => actualiser(1)
            });
        }
    }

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
        paragraphes.forEach(paragraphe => {
            if (!paragraphe.textContent.trim()) return;

            /* Découpage du texte en lignes avec masque. */
            const texte = SplitText.create(paragraphe, {
                type: "lines",
                mask: "lines"
            });

            textes.push(texte);

            /* Justifier toutes les lignes sauf la dernière, quelle que soit la largeur. */
            texte.lines.slice(0, -1).forEach(ligne => ligne.classList.add("ligne-justifiee"));
            texte.lines.at(-1)?.classList.add("ligne-finale");

            /* Les lignes sont cachées dès la création de l'animation. */
            gsap.set(texte.lines, { yPercent: 100, opacity: 0 });

            const illustrations = { p4: ".scene3-cuisson", p5: ".scene4-chat", p6: ".scene5-traces" };
            const zone = paragraphe.closest(".preparation-layout");
            const illustration = document.querySelector("#la-preparation " + (illustrations[paragraphe.id] || ".illustration-inexistante"));
            /* Définition des limites de la scène et de sa timeline. */
            const animationTexte = gsap.timeline({
                scrollTrigger: {
                    ...limitesScene(zone || paragraphe, illustration),
                }
            });

            /* Déplacement opposé du texte et du spritesheet, comme au chapitre 1. */
            if (["p4", "p5", "p6"].includes(paragraphe.id)) {
                const scenes = { p4: ".scene3-cuisson", p5: ".scene4-chat", p6: ".scene5-traces" };
                const scene = scenes[paragraphe.id];
                const distance = () => window.matchMedia("(min-width: 1920px)").matches ? (paragraphe.id === "p5" ? -24 : 24) : 0;
                animationTexte.to(paragraphe, { x: () => -distance(), duration: 1.2, ease: "sine.out" }, 0);
                animationTexte.to("#la-preparation " + scene, { x: distance, duration: 1.2, ease: "sine.out" }, 0);
            }

            animationTexte.to(texte.lines, {
                yPercent: 0,
                opacity: 1,
                stagger: 0.2,
                duration: 0.6,
                ease: "sine.out"
            }, 0);
        });
        return () => textes.forEach(texte => texte.revert());
    });
};
