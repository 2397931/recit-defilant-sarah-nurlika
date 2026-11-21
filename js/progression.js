export function createProgressionBar() {
    return Vue.createApp({
        data() {
            return {
                progress: 0,
                chapitre: "intro"
            };
        },
        methods: {
            updateProgress() {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                this.progress = max > 0 ? window.scrollY / max : 0;

                // Changer de couleur dès qu'un nouveau chapitre entre dans l'écran.
                const sections = document.querySelectorAll(".intro-recit, .chapitre");
                let chapitreActif = "intro";

                sections.forEach(section => {
                    if (section.getBoundingClientRect().top <= window.innerHeight / 2) {
                        chapitreActif = section.dataset.chapitre || chapitreActif;
                    }
                });

                this.chapitre = chapitreActif;
            }
        },
        mounted() {
            window.addEventListener("scroll", this.updateProgress, { passive: true });
            window.addEventListener("resize", this.updateProgress);
            this.updateProgress();
        },
        beforeUnmount() {
            window.removeEventListener("scroll", this.updateProgress);
            window.removeEventListener("resize", this.updateProgress);
        }
    }).mount("#barre-progression");
}
