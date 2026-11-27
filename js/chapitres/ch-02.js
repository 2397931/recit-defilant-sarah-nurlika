// Chapitre 2 - Scène 2 : préparation des pâtes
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
  } catch (erreur) {
    console.error("Erreur API :", erreur);
    // Valeurs de secours relevées le 26 novembre 2026.
    console.log("Données hors ligne : relevé du 26 novembre 2026");
    console.log("Farine :", 120, "g/tasse");
    console.log("Huile d'olive :", 13.5, "g/cuillère à soupe");
    console.log("Source : https://exactcup.github.io/ (CC BY 4.0)");
  }
}

export function obtenirIngredients() {
  const scene = document.querySelector("#la-preparation #p2");
  if (!scene) return;

  const observateur = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      observateur.disconnect();
      chargerIngredients();
    }
  }, { rootMargin: "200px 0px", threshold: 0 });

  observateur.observe(scene);
}
