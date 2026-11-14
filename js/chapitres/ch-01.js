/*export function animate() {
  gsap.from("chapitre h2", {
    x: 70,
    opacity: 0,
    yoyo: true,
    duration: 3.5,
    ease: "elastic.out"
  });
}*/


export function animate() {


  // ANIMATION DU PARAGRAPHE - CHAPITRE 1

  const paragraphe = document.querySelector("#la-tradition p");

  const texte = SplitText.create("p", {
    type: "lines",
    mask: "lines",
  });

  const animationTexte = gsap.timeline({

    scrollTrigger: {
      trigger: paragraphe,
      start: "top 66%",
      end: "bottom 33%",
      toggleActions: "play none none reverse",
      markers: true
    }

  });

  animationTexte.from(texte.lines, {

    yPercent: 100,
    opacity: 0,
    stagger: 0.2,
    duration: 0.6,
    ease: "sine.out"

  });

}