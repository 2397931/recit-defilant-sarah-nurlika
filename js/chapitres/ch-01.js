export function animate() {
  gsap.from("#la-tradition h2", {
    x: 70,
    opacity: 0,
    yoyo: true,
    duration: 3.5,
    ease: "elastic.out"
  });
}