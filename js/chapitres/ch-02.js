// Chapitre 2 - Scène 2 : préparation des pâtes
async function chargerIngredients() {
  try {
    const reponse = await fetch("https://exactcup.github.io/api/v1/ingredients.json");
    if (!reponse.ok) {
      throw new Error("Erreur API (" + reponse.status + ")");
    }
    const donnees = await reponse.json();
    const ingredients = donnees.ingredients.filter(ingredient =>
      ["all-purpose-flour", "olive-oil"].includes(ingredient.slug)
    );
    console.log("Ingrédients de la pâte - ExactCup :", ingredients);
    console.table(ingredients.map(ingredient => ({
      ingredient: ingredient.name,
      grammesParTasse: ingredient.grams_per_us_cup,
      grammesParCuillere: ingredient.grams_per_us_tablespoon
    })));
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
