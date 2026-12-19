# Gérard · Vérifier les garanties du contrat

**Un développeur peut-il utiliser le composant correctement en se fiant à son interface publique ?**

1. Choisir une fonction exportée, un modèle ou un point d’entrée. Avant de lire son implémentation, déduire de sa signature et de son contrat les entrées acceptées, le résultat, les erreurs et les mutations permises.
2. Chercher un appel réel. Vérifier les hypothèses que fait cet appelant sur les valeurs absentes, les conversions implicites et les types renvoyés. Suivre toute donnée de type inconnu jusqu’à sa validation.
3. Rejouer localement un appel valide puis un cas à la limite du contrat avec des données synthétiques. Comparer les retours, les erreurs et l’état des arguments après appel. Pour Python, compléter avec `uv run --locked mypy` depuis la racine.

**Preuve.** Rapprocher la promesse publique, l’hypothèse de l’appelant et le résultat observé. Si la promesse manque, documenter l’ambiguïté et ses conséquences avant de conclure à une rupture.

**Limite.** Un type souple à l’entrée peut être légitime si la validation précède son utilisation. Le contrôle statique ne prouve pas le comportement à l’exécution.

Consigner le constat dans le [rapport commun](../rapport.md).
