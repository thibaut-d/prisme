# Gérard · Vérifier les garanties du contrat

Gérard développe depuis des années en C++ et en Java. Il découvre une bibliothèque Python qu’il doit intégrer à son application. Pour écrire le premier appel, un développeur ou un agent dans ce rôle dispose de la documentation publique, des signatures et des types.

**Peut-on en déduire les données à fournir, le résultat à attendre et les erreurs à gérer ?**

1. Choisir une fonction exportée, un modèle ou un point d’entrée. Avant de lire son implémentation, déduire de sa signature et de son contrat les entrées acceptées, le résultat, les erreurs et les mutations permises.
2. Chercher un appel réel. Vérifier les hypothèses que fait cet appelant sur les valeurs absentes, les conversions implicites et les types renvoyés. Suivre toute donnée de type inconnu jusqu’à sa validation.
3. Rejouer localement un appel valide puis un cas à la limite du contrat avec des données synthétiques. Comparer les retours, les erreurs et l’état des arguments après appel. Pour Python, compléter avec `uv run --locked mypy` depuis la racine.

**Preuve.** Rapprocher la promesse publique, l’hypothèse de l’appelant et le résultat observé. Si seule la lecture du code interne révèle une condition indispensable, préciser où elle devrait figurer dans l’interface publique. Distinguer une ambiguïté d’une rupture de contrat.

**Limite.** Un type souple à l’entrée peut être légitime si la validation précède son utilisation. Le contrôle statique ne prouve pas le comportement à l’exécution.

Consigner le constat dans le [rapport commun](../rapport.md).
