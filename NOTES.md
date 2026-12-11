# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

`CONTENU.md` dit que les textes sont « exactement » ceux de la maquette, mais ce n'est pas toujours vrai : le menu ouvert de Figma contient Accueil + 3 liens (pas Mentions légales, qui elle n'est que dans le pied de page), alors que le texte du kit laissait penser le contraire. Pareil pour « Au fil des saisons » : c'est une liste à puces avec une icône coche, pas une liste de définitions comme je l'avais fait au premier essai. Dans les deux cas j'ai vérifié directement sur Figma (métadonnées + captures des composants) plutôt que de me fier au texte seul.

La page 404 n'est pas du tout dans `CONTENU.md` : j'ai dû aller chercher l'étiquette, le titre, le texte d'intro et le libellé du champ de recherche directement dans la maquette.

Les mentions légales avaient encore les crochets `[à compléter]` du kit pour les crédits. Je les ai remplacés par le contenu réel (mon nom, les 11 photographes Unsplash, les polices et leur licence) et j'ai reporté ça dans Figma pour que la maquette reste à jour, comme demandé dans le sujet. Pour la vidéo, aucun des résultats Pexels trouvés avec la phrase de recherche du kit ne fait 1 min 15 (les plus proches font 15 à 20 secondes) : j'ai choisi la plus cohérente avec la scène décrite (un maraîcher qui vend ses légumes) plutôt que d'inventer une durée qu'aucune vidéo réelle n'a.

## Le HTML

J'ai écrit les 8 fichiers. Pour le menu rétractable, j'utilise `popover` + `popovertarget`, la même technique que mon TP5 de R111 (pas de JS pour l'ouvrir/fermer, le navigateur gère nativement). Pour le formulaire de recherche de la 404, je reprends l'idée du TD R113 (DuckDuckGo avec `site:`), mais avec un seul champ pré-rempli au lieu des deux champs d'Alpine.js de l'exemple — un formulaire HTML classique ne peut pas combiner deux champs du même nom sans script.

Pour les filtres de `producteurs.html`, je fais un vrai formulaire envoyé en GET vers la page elle-même, sans JS, comme demandé par l'annotation du client.

J'avais oublié le carrousel (boutons Précédent/Suivant) sur l'accueil en commençant le CSS : je l'ai repéré en comparant à Figma, et je l'ai ajouté après coup.

## Le CSS

Je fais passer toutes les valeurs (couleurs, espacements, tailles, rayons) par les variables CSS de la charte, aucune couleur ni taille en dur. J'ai vérifié que `--couleur-accent` n'est jamais utilisée comme couleur de texte sur `surface-alt` (contraste insuffisant) et que `--couleur-bordure-deco` ne sert jamais sur un champ de formulaire.

J'ai trouvé deux bugs en testant à la vraie largeur mobile (375 px), pas en relisant le code :
- la grille CSS des étapes « Comment ça marche » plaçait le texte dans la colonne du numéro, qui l'affichait lettre par lettre ;
- le séparateur « / » du fil d'Ariane collait au mot suivant parce que l'espace de fin de `content` est rogné par le navigateur en fin de ligne (je l'ai corrigé avec une marge).

Difficulté technique annexe : j'ai trouvé plus compliqué que prévu de tester le site en vraie largeur 375 px, parce que Chrome en ligne de commande a un plancher de largeur de fenêtre qui fausse l'affichage si je ne force pas le viewport autrement.

## Le défi de ma charte

Pour la bichromie des photos, j'utilise `filter: grayscale(1) contrast(1.45)` + `mix-blend-mode: multiply` sur l'image, posée sur un fond `--couleur-duotone-clair`, avec un calque `::after` en `--couleur-duotone-sombre` et `mix-blend-mode: lighten` par-dessus. Ce que j'ai retenu : un `::after` ne se génère pas sur une balise `<img>`, il faut que j'ajoute un conteneur (un `<span>`) autour de chaque photo pour que le calque du dessus puisse s'appliquer.

## L’accessibilité

J'ai mis un focus clavier visible partout (`:focus-visible`), des landmarks (`header`/`nav`/`main`/`footer`), un seul `h1` par page, un `alt` descriptif sur les photos de contenu et vide sur les icônes décoratives, un `label` lié à chaque champ de formulaire, des boutons et liens de 44 à 48 px minimum. Le fil d'Ariane reste un cas particulier : ses liens sont sous 44 px dans la maquette, c'est un choix que j'assume, compensé par du padding.

## Le poids des pages

J'ai mesuré la taille de chaque page en additionnant la taille de chaque fichier (HTML + CSS + polices + icônes + photos + vidéo) chargé par chaque page. Le CSS (21 Ko) et les deux polices (73 Ko) sont partagés par les 8 pages, mais ne comptent dans le poids « réel » que sur la première page visitée : une fois en cache, le navigateur ne les retélécharge pas en changeant de page.

| Page | HTML | Photos | Vidéo | Total |
|---|---|---|---|---|
| `l-amap.html` | 7 Ko | 63 Ko | **11,0 Mo** | **11,2 Mo** |
| `producteurs.html` | 9 Ko | 3,3 Mo | — | 3,4 Mo |
| `index.html` | 9 Ko | 2,3 Mo | — | 2,4 Mo |
| `ferme-du-grand-jardin.html` | 7 Ko | 2,1 Mo | — | 2,2 Mo |
| `verger-des-cotes.html` | 7 Ko | 1,8 Mo | — | 2,0 Mo |
| `contact.html` | 7 Ko | 616 Ko | — | 710 Ko |
| `mentions-legales.html` | 8 Ko | 0 | — | 105 Ko |
| `404.html` | 4 Ko | 0 | — | 102 Ko |

(CSS + polices + icônes inclus dans chaque total, mais petits : autour de 100 Ko à eux tous.)

Trois pages posent un vrai problème : `l-amap.html` à cause de la vidéo (11 Mo pour 18 secondes, beaucoup trop lourd), `producteurs.html` parce qu'elle charge les 6 photos de producteurs d'un coup (3,3 Mo), alors que `loading="lazy"` ne les décale que si elles sont hors écran au chargement — ici elles sont toutes proches du haut de la page — et `contact.html`, dont le plan d'accès (une capture d'écran, redimensionnée et compressée pour rester nette même sur un grand écran) pèse à lui seul 616 Ko pour une seule image. Je dois encore redimensionner/compresser les photos (toujours à la taille du kit, jusqu'à 1920 px) et réduire la vidéo avant le rendu.

## Le JavaScript

Deux interactions à coder, deux techniques différentes :
- Le carrousel (`src/js/carrousel.js`) : `scrollBy({left, behavior:"smooth"})` sur clic des boutons Précédent/Suivant, en reprenant le code de mon TP3 R112 presque tel quel (mêmes noms de variables, même garde `if (carousel) {...}`).
- Le défilement du menu, lui, ne prend pas de JS du tout : une seule règle CSS (`html:has(.menu:popover-open) { overflow: hidden; }`), la même technique que mon TP2 R112. Je pensais au départ qu'il faudrait du JS pour ça — faux, vérifié dans mes propres TP avant d'écrire quoi que ce soit.

J'ai trouvé un bug en testant les clics en vrai (pas en relisant le code) : après avoir repositionné les flèches du carrousel sur la photo, la flèche « précédent » est devenue invisible — cachée par la photo. En creusant, j'ai compris pourquoi : la photo (`position: relative`) et le bandeau de boutons (`position: absolute`) étaient tous les deux « positionnés sans z-index », donc empilés dans l'ordre du HTML, où la photo vient après et passe devant. Je l'ai corrigé avec un `z-index` sur le bandeau de boutons.

## L’IA

J'ai utilisé Claude Code en cas de problème que j'arrivais pas à résoudre et je lui demandais donc de m'expliquer comment faire afin que je le retienne et que j'aprenne. Je l'ai aussi parfois utilisé pour des tâches très répétitive, toujours en vérifiant bien que ce qu'il avait fait correspondait à mes attentes et à la manière dont je voulais le faire. Je l'ai également fait intervenir afin de vérifier que je n'avais pas fait d'erreur que je n'aurait pas trouvé seul. Enfin je l'ai aussi utilisé à certain moment dans la mise à jour de ma maquette figma toujours en gardant une utilisation réfléchi.