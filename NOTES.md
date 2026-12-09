# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

`CONTENU.md` dit que les textes sont « exactement » ceux de la maquette, mais ce n'est pas toujours vrai : le menu ouvert de Figma contient Accueil + 3 liens (pas Mentions légales, qui elle n'est que dans le pied de page), alors que le texte du kit laissait penser le contraire. Pareil pour « Au fil des saisons » : c'est une liste à puces avec une icône coche, pas une liste de définitions comme je l'avais fait au premier essai. Dans les deux cas j'ai vérifié directement sur Figma (métadonnées + captures des composants) plutôt que de me fier au texte seul.

La page 404 n'est pas du tout dans `CONTENU.md` : j'ai dû aller chercher l'étiquette, le titre, le texte d'intro et le libellé du champ de recherche directement dans la maquette.

Les mentions légales avaient encore les crochets `[à compléter]` du kit pour les crédits. Je les ai remplacés par le contenu réel (mon nom, les 11 photographes Unsplash, les polices et leur licence) et j'ai reporté ça dans Figma pour que la maquette reste à jour, comme demandé dans le sujet. La vidéo reste entre crochets, je ne l'ai pas encore choisie sur Pexels.

## Le HTML

Les 8 fichiers sont écrits. Le menu rétractable utilise `popover` + `popovertarget`, la même technique que mon TP5 de R111 (pas de JS pour l'ouvrir/fermer, le navigateur gère nativement). Le formulaire de recherche de la 404 reprend l'idée du TD R113 (DuckDuckGo avec `site:`), mais avec un seul champ pré-rempli au lieu des deux champs d'Alpine.js de l'exemple — un formulaire HTML classique ne peut pas combiner deux champs du même nom sans script.

Les filtres de `producteurs.html` sont un vrai formulaire envoyé en GET vers la page elle-même, sans JS, comme demandé par l'annotation du client.

J'avais oublié le carrousel (boutons Précédent/Suivant) sur l'accueil en commençant le CSS : repéré en comparant à Figma, ajouté après coup.

## Le CSS

Toutes les valeurs (couleurs, espacements, tailles, rayons) passent par les variables CSS de la charte, aucune couleur ni taille en dur. Vérifié que `--couleur-accent` n'est jamais utilisée comme couleur de texte sur `surface-alt` (contraste insuffisant) et que `--couleur-bordure-deco` ne sert jamais sur un champ de formulaire.

Deux bugs trouvés en testant à la vraie largeur mobile (375 px), pas en relisant le code :
- la grille CSS des étapes « Comment ça marche » plaçait le texte dans la colonne du numéro, qui l'affichait lettre par lettre ;
- le séparateur « / » du fil d'Ariane collait au mot suivant parce que l'espace de fin de `content` est rogné par le navigateur en fin de ligne (corrigé avec une marge).

Difficulté technique annexe : tester le site en vraie largeur 375 px a été plus compliqué que prévu, Chrome en ligne de commande a un plancher de largeur de fenêtre qui fausse l'affichage si on ne force pas le viewport autrement.

## Le défi de ma charte

Bichromie des photos : `filter: grayscale(1) contrast(1.45)` + `mix-blend-mode: multiply` sur l'image, posée sur un fond `--couleur-duotone-clair`, avec un calque `::after` en `--couleur-duotone-sombre` et `mix-blend-mode: lighten` par-dessus. Point à retenir : un `::after` ne se génère pas sur une balise `<img>`, il faut un conteneur (un `<span>`) autour de chaque photo pour que le calque du dessus puisse s'appliquer.

## L’accessibilité

Focus clavier visible partout (`:focus-visible`), landmarks (`header`/`nav`/`main`/`footer`), un seul `h1` par page, `alt` descriptif sur les photos de contenu et vide sur les icônes décoratives, `label` lié à chaque champ de formulaire, boutons et liens de 44 à 48 px minimum. Le fil d'Ariane reste un cas particulier : ses liens sont sous 44 px dans la maquette, choix assumé, compensé par du padding.

## Le poids des pages



## Le JavaScript



## L’IA

