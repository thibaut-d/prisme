# Cohérence des modules et prise en main

Recenser les sources suivies avec `git ls-files 'apps/*/src/*' 'packages/*/src/*'`. Comparer à [l’architecture](../../../ARCHITECTURE.md) et compléter pour les autres racines du projet et les nouveaux fichiers. Choisir les modules par responsabilité et préciser ceux qui restent hors de la revue.

## STRUCTURE

**Deux modules ayant le même rôle se comportent-ils de la même façon ?** Comparer leurs points d’entrée, la validation, les types de sortie et les erreurs. Rejouer un cas valide puis un rejet équivalent par les deux chemins. Citer la différence qui impose une exception à l’appelant. Vérifier si les contrats ou les contraintes d’exécution justifient cet écart.

## PARCOURS

Lire le point d’entrée puis l’enchaînement des étapes sans ouvrir leurs fonctions auxiliaires. Noter les entrées, les transformations attendues, les sorties et les écritures. Suivre ensuite un paramètre depuis sa configuration jusqu’au résultat. Faire varier ce seul paramètre dans un test local et comparer à la prédiction.

Localiser la première étape où une décision importante reste invisible. Une fonction auxiliaire peut masquer un détail technique si elle expose ses effets et ses conditions d’échec.

## ACCUEIL

Repartir du [README](../../../README.md) dans une copie propre, sans historique de conversation. Retrouver la commande de démarrage, le propriétaire d’une règle, son interface publique et le test qui la protège. Exécuter le test et vérifier que le bon cas a été collecté.

Noter le premier lien rompu, le prérequis implicite ou la recherche nécessaire pour retrouver la bonne cible. Refaire le parcours par le guide du composant pour distinguer une erreur de documentation d’un environnement local incomplet.
