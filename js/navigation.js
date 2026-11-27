
export function createNavigation(chapters) {

  return Vue.createApp({
    data() {
      return {
        chapters: chapters,
        activeChapterIndex: 0
      };
    },

    methods: {
      goTo(id) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
        });
      },

      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },

    mounted() {
      window.addEventListener("scroll", this.updateActive);
      window.addEventListener("resize", this.updateActive);
      this.updateActive();
    },

    beforeUnmount() {
      window.removeEventListener("scroll", this.updateActive);
      window.removeEventListener("resize", this.updateActive);
    }

  }).mount("#navigation");

}
