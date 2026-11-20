// Barre de progression verticale avec Vue 3.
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
        this.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

        // Le chapitre qui occupe le centre de la fenêtre détermine la couleur.
        const sections = document.querySelectorAll(".intro-recit, .chapitre");
        const milieu = window.innerHeight / 2;
        let actif = "intro";
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= milieu) {
            actif = section.dataset.chapitre || actif;
          }
        }
        this.chapitre = actif;
        this.$el.dataset.chapitre = actif;
      }
    },
    mounted() {
      this.updateProgress();
      window.addEventListener("scroll", this.updateProgress, { passive: true });
      window.addEventListener("resize", this.updateProgress);
    },
    beforeUnmount() {
      window.removeEventListener("scroll", this.updateProgress);
      window.removeEventListener("resize", this.updateProgress);
    }
  }).mount("#progression");
}

createProgressionBar();
