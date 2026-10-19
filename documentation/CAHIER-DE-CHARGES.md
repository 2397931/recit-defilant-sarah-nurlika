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
| 1 | La tradition | Présentation de la famille et du livre de recettes familial, créé et transmis de génération en génération. Le père prend le livre et cherche une recette qu’il pourra préparer pour sa famille. | On voit le livre de recette passer de main en main (contrôler par une animtion de scroll) | Animation au défilement | Image en calques, 2-3 plans | Nurlika |
| 2 | La préparation | Le père se rend au magasin pour acheter les ingrédients, puis commence à cuisiner à son retour. Le chat saute sur le comptoir et renverse accidentellement un ingrédient dans le bol, sans que le père le remarque. | Les ingrédients tombent dans le panier. L’eau chauffe dans le chaudron, le rond de la cuisinière s’allume et des mains roulent la pâte. On voit aussi des traces de pattes dans la farine sur le comptoir. | Animation CSS avec défilement| 3-5 plans | Nurlika |
| 3 | Le désastre | Le chat joue avec le contenant tombé par terre. Pendant ce temps, le père termine la recette sans remarquer le problème. Il est fier de son repas, mais il ne sait pas encore qu’il a fait une erreur. | Les assiettes sont placées sur la table avec les fourchettes, les verres et les serviettes. | Animation CSS | Illustrations du repas, 1-2 plans | Nurlika |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |



Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres [numéros] | [Prénom] | Contenu, intégration, animations |
| Chapitres [numéros] | [Prénom] | Contenu, intégration, animations |
| Média animable 1 : [format] | [Prénom] | Préparation et intégration |
| Média animable 2 : [format] | [Prénom] | Préparation et intégration |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom] | |
| *Fetch* externe et dataviz | [Prénom] | |
| Chargement des chapitres (JSON) | [Prénom] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble ou Prénom] | |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
