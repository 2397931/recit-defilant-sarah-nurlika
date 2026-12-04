/* Création et montage de la barre de progression avec Vue. */
export function createProgressionBar() {
    return Vue.createApp({
        data() {
            return {
                progress: 0,
                chapitre: "intro"
            };
        },
        methods: {
            /* Calcul du pourcentage de défilement vertical. */
            updateProgress() {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                this.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

                /* Change la couleur dès que le début d'un chapitre atteint le haut de l'écran. */
                const sections = document.querySelectorAll(".intro-recit[data-chapitre], .chapitre[data-chapitre]");
                let chapitreActif = "intro";
                let dernierDebut = -Infinity;

                sections.forEach(section => {
                    const debut = section.getBoundingClientRect().top;
                    if (debut <= 8 && debut > dernierDebut) {
                        chapitreActif = section.dataset.chapitre;
                        dernierDebut = debut;
                    }
                });

                this.chapitre = chapitreActif;
            }
        },
        /* Actualisation au défilement et au redimensionnement. */
        mounted() {
            window.addEventListener("scroll", this.updateProgress, { passive: true });
            window.addEventListener("resize", this.updateProgress);
            this.updateProgress();
        },
        /* Suppression des écouteurs lors du démontage. */
        beforeUnmount() {
            window.removeEventListener("scroll", this.updateProgress);
            window.removeEventListener("resize", this.updateProgress);
        }
    }).mount("#barre-progression");
}
