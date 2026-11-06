// Chapitre 4 — Sarah
// Animation test GSAP : le titre apparaît au chargement de la page.
export function animate() {
  const titre = document.querySelector("#le-grand-repas h2");
  if (!titre) return;

  gsap.from(titre, {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });
}
