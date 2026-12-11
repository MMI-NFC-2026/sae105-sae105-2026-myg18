# Portfolio — point d'étape SAÉ 105

## Les quatre apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | Comme je l'explique dans [NOTES.md, section « L'IA »](NOTES.md), j'ai utilisé Claude Code en cas de blocage, pour qu'il m'explique comment faire et que je le retienne, et pour certaines tâches répétitives — toujours en vérifiant que le résultat correspondait à ce que je voulais. Le `git push`, les commits de validation (ex. `close #2`, `close #3`), je les ai faits moi-même. |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | La bichromie des photos ([css/style.css:351](css/style.css#L351)) et le choix du `<figure>`/`<figcaption>` pour les légendes, je les ai faits avec l'aide de Claude Code sur les parties les plus répétitives, en vérifiant à chaque fois le résultat à 375 px par rapport à la maquette. J'ai aussi fait corriger deux erreurs de validité W3C restées sur la lightbox (commit `995f16a`). |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | Le carrousel et la lightbox ([src/js/lightbox.js](src/js/lightbox.js)) reprennent les techniques vues en TP/TD R112. Le bug du commit `bbe01ea` (la lightbox fermée bloquait quand même les clics) a été trouvé en testant un vrai clic, pas en relisant le code — Claude Code m'a aidé à corriger la partie répétitive, et j'ai vérifié que le comportement correspondait à ce que je voulais avant de valider. |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait seul | J'ai créé le site Netlify, relié mon nom de domaine (`sae-105.martingabriel.fr`) et configuré moi-même l'enregistrement DNS chez mon hébergeur. Quand la vérification Netlify a échoué, j'ai montré l'erreur et on a vérifié ensemble que le DNS avait propagé — mais la configuration elle-même, je l'ai faite seul. |

## Ma trace de la semaine

**Quoi, quand, où** : vendredi après-midi, sur `contact.html`, le choix du plan d'accès. Le client (dans le brief du kit) demandait juste « une image à fournir ». J'ai d'abord voulu une vraie carte Google Maps interactive, intégrée directement dans la page.

En la mettant en place, j'ai réalisé deux choses : d'abord que ça contredisait la consigne écrite dans `CONTENU.md` (« une image à fournir », pas une carte en direct) ; ensuite qu'une carte Google Maps intégrée charge des données chez Google dès l'ouverture de la page, sans consentement — alors que mon propre formulaire de contact dit aux visiteurs que leurs données ne sont « jamais transmises ». Les deux arguments allaient dans le même sens, donc j'ai choisi de revenir à une image statique : une capture de cette même carte Google Maps, mais figée, pleine largeur d'écran, et recapturée à haute résolution pour qu'elle reste nette même sur un grand écran. Si c'était à refaire, je testerais la netteté de l'image directement à la largeur d'un vrai écran d'ordinateur avant de la livrer, au lieu de m'arrêter à un test sur mobile.

**Composante essentielle illustrée** : AC14.02 — ce n'est pas la technique la plus compliquée de la semaine, mais c'est la fois où j'ai le mieux vu que « produire une page web efficace » veut aussi dire respecter une consigne et ne pas sacrifier la protection des données pour un effet plus impressionnant.
