# Cahier de charges : Chatastrophe!

**Équipe** : Nurlika Richard et Sarah Muller François

**Thème** : Une fiction

**Brainstorm FigJam** : https://www.figma.com/board/cJAMEDvSo7xadUE9yLDO0g/Brainstorm-r%C3%A9cit-d%C3%A9filant?node-id=0-1&t=qq7Q7xQi75ZTjdjI-1

**Storyboard Figma** : https://www.figma.com/design/jh65LfTc3fts7s3ivYxo7I/Storyboard?node-id=2-280&t=r6ona9R7wDjEOn24-1

## 1. Le concept

Le récit raconte l’histoire d’un père qui souhaite préparer le souper pour sa famille en suivant une recette transmise de génération en génération. L’objectif est de faire ressentir au public des émotions comiques et chaleureuses. Le récit s’adresse à un public qui apprécie les histoires à l’esthétique fantastique, à l’humour espiègle et à l’ambiance familiale.

**En une phrase** : Un homme essaye de recréer une recette familiale pour sa famille avec précision, mais les déçoit.

## 2. Le storyboard
**Storyboard Figma** : https://www.figma.com/design/jh65LfTc3fts7s3ivYxo7I/Storyboard?node-id=2-280&t=r6ona9R7wDjEOn24-1

L’histoire raconte celle d’un père qui prépare un repas traditionnel pour sa famille en suivant une vieille recette familiale, mais son chat espiègle renverse accidentellement un ingrédient qui gâche le plat. Après avoir découvert la cause du désastre, la famille décide de commander une pizza.

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | La tradition | Présentation de la famille et du livre de recettes familial, créé et transmis de génération en génération. Le père prend le livre et cherche une recette qu’il pourra préparer pour sa famille. | On voit le livre de recette passer de main en main (contrôler par une animation de scroll) | Animation au défilement | Image en calques, 2-3 plans | Nurlika |
| 2 | La préparation | Le père se rend au magasin pour acheter les ingrédients, puis commence à cuisiner à son retour. Le chat saute sur le comptoir et renverse accidentellement un ingrédient dans le bol, sans que le père le remarque. | Les ingrédients tombent dans le panier. L’eau chauffe dans le chaudron, le rond de la cuisinière s’allume et des mains roulent la pâte. On voit aussi des traces de pattes dans la farine sur le comptoir. | Animation CSS avec défilement| 3-5 plans | Nurlika |
| 3 | Le désastre | Le chat joue avec le contenant tombé par terre. Pendant ce temps, le père termine la recette sans remarquer le problème. Il est fier de son repas, mais il ne sait pas encore qu’il a fait une erreur. | Les assiettes sont placées sur la table avec les fourchettes, les verres et les serviettes. | Animation CSS et transitions | Illustrations du repas, 1-2 plans | Nurlika |
| 4 | Le grand repas | Le père annonce que le souper est prêt. Toute la famille s’assoit à table et attend avec impatience. Mais dès la première bouchée, tout le monde est déçu par le goût du repas. | Toute la famille goûte au plat en même temps et fait une grimace de dégoût. | Animation au défilement et CSS | 3 à 4 plans | Sarah |
| 5 | La découverte | Le père retourne voir le livre de recettes pour comprendre ce qui s’est passé. Il découvre une note cachée qui dit : « Attention : ne jamais mélanger ces deux ingrédients ! » Il voit ensuite le contenant par terre et comprend l’erreur du chat. | La page cachée apparaît progressivement. Le père regarde la note, puis le contenant au sol et comprend ce qui s’est passé. | Animation au défilement et zoom CSS | 3 à 4 plans | Sarah |
| 6 | Mmm, PIZZA ! | Le père décide de commander une pizza pour toute la famille. Tout le monde est heureux de pouvoir manger autre chose. Le chat noir s’assoit fièrement devant le livre de recettes. Le livre se referme tout seul et l’écran devient noir. | Le mot « PIZZA ! » apparaît à l’écran. À la fin, le livre se referme et l’écran devient noir. | Animations CSS et transition | 3-4 plans | Sarah |


Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 1, 2, 3 | Nurlika | Contenu, intégration, animations |
| Chapitres 4, 5, 6 | Sarah | Contenu, intégration, animations |
| Média animable 1 : livre de recettes | Nurlika | Préparation et intégration |
| Média animable 2 : ingrédients et cuisine | Nurlika | Préparation et intégration |
| Composant Vue : Navigateur de chapitres avec barre de progression | Sarah | Afficher la progression du lecteur dans l’histoire |
| *Fetch* externe et dataviz | Sarah | Récupération de données (sons/visuels) |
| Chargement des chapitres (JSON) | Ensemble | Charger les données des chapitres dans un fichier JSON |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | Créer la structure des pages de façon cohérente |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": "chapitre-1",
  "titre": "La tradition",
  "sous-titre": "01",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/livre.webp", "alt": "..." }
  ]
}
```

Nous avons choisi ces propriétés pour bien organiser le contenu de chaque chapitre. Le sous-titre permettra d'afficher le numéro de chaque chapitre et les médias seront pour les images.

## 6. La dataviz

- **Chapitre** : 2 – La préparation, scène 2.
- **API choisie** : ExactCup – Ingredient Density API.
- **URL** : https://exactcup.github.io/api/
- **Genre de données souhaitées** : Les mesures de la farine et de l'huile d'olive en grammes. Les œufs ne figurent pas dans le jeu de données.
- **Ce qu'elles racontent dans le récit** : Les quantités d'ingrédients que le père utilise pour préparer ses pâtes maison.
- **Format des données** : JSON.
- **Méthode de récupération** : Fetch en JavaScript.
- **Endpoint** : https://exactcup.github.io/api/v1/ingredients.json
- **Chemin des données** : `data.ingredients[0].grams_per_us_cup` (farine) et `data.ingredients[22].grams_per_us_tablespoon` (huile d'olive).
- **Vérification** : Test CORS réussi dans le navigateur le 26 novembre 2026. Données affichées dans la console avec `console.log()`.
- **Plan B** : Valeurs de secours réelles relevées le 26 novembre 2026 : farine 120 g/tasse, huile d'olive 13,5 g/cuillère à soupe. La console indique si les données sont hors ligne.
- **Clé API** : Aucune.
- **Source des données** : [ExactCup](https://exactcup.github.io/) – CC BY 4.0.

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| Livre | 1 | Krita | png | Nurlika |
| Génération | 1 | Krita | png | Nurlika |
| Étoiles | 1 | Krita | png | Nurlika |
| Titre | 1 | Krita | png | Nurlika |
| Légumes + fruit | 2 | Krita | png | Nurlika |
| Cuisine | 2 | Krita | png | Nurlika |
| Patte de chat | 2 | Krita | png | Nurlika |
| Chat | 3 | Krita | png | Nurlika |
| Père | 3 | Krita | png | Nurlika |
| Table | 3 | Krita | png | Nurlika |
| Nourriture | 4 | Krita | png | Sarah |
| Fils | 4 | Krita | png | Sarah |
| Famille (reste) | 4 | Krita | png | Sarah |
| Père | 4 | Krita | png | Sarah |
| Père | 5 | Krita | png | Sarah |
| Livre | 5 | Krita | png | Sarah |
| Cuisine + épices | 5 | Krita | png | Sarah |
| Pantalon | 6 | Krita | png | Sarah |
| Téléphone | 6 | Krita | png | Sarah |
| Porte | 6 | Krita | png | Sarah |
| Pizza | 6 | Krita | png | Sarah |
| Famille | 6 | Krita | png | Sarah |
| Chat x2 | 6 | Krita | png | Sarah |
| Livre fermer | 6 | Krita | png | Sarah |


Médias animables choisis :

- Nurlika : image en calques , pour le chapitre 1 à 3
- Sarah : image en calques, pour le chapitre 4 à 6

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : Faire notre projet avoir l'air plus professionnel et quand même facile à utiliser.
- **Vue.js (CDN)** : [...]
- **Hébergement** : Json puisque c'est plus facile à utiliser et nous sommes habitués.
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : Anime.js puisque qu'on la déjà appris!

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | Nurlika | Sarah |
|---|---|---|
| 23 oct. |Arborescence + Média | Média + recherche de média|
| 28 oct. |Commencer site web + Média| Continuer site web + Média |
| 4 nov. | Faire animations dans le code + Javascript | Création de plus de médias au besoin |
| 11 nov. | Vérification du code et correction de bogues au besoin | Faire dataviz|

## 10. Les risques et le plan B

Si on manque de temps, on simplifiera les animations en réduisant le nombre d'images et en priorisant les images d'animations essentielles
Si l’API ne fonctionne pas, on va mettre les données directement dans notre fichier JSON.
