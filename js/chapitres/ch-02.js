// Chapitre 2 - Scène 2 : préparation des pâtes
export async function obtenirIngredients() {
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
