export function animate() {
  gsap.from("#chapitre-1 h2", {
    x: 70,
    opacity: 0,
    yoyo: true,
    duration: 3.5,
    ease: "elastic.out"
  });
}