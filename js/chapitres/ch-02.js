// Chapitre 2 - Scène 2 : préparation des pâtes
async function chargerIngredients() {
  try {
    const reponse = await fetch("https://exactcup.github.io/api/v1/ingredients/all-purpose-flour.json");
    if (!reponse.ok) {
      throw new Error("Erreur de récupération des données");
    }
    const donnees = await reponse.json();
    console.log("Données de l'API ExactCup :", donnees);
    console.log("Farine (g/tasse) :", donnees.grams_per_us_cup);
    console.log("Source : https://exactcup.github.io/ (CC BY 4.0)");
  } catch (erreur) {
    console.error("Erreur API :", erreur);
  }
}

export function obtenirIngredients() {
  const scene = document.querySelector("#la-preparation #p2");
  if (!scene) return;

  const observateur = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) {
      observateur.disconnect();
      chargerIngredients();
    }
  }, { rootMargin: "200px 0px", threshold: 0 });

  observateur.observe(scene);
}
