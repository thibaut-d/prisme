# Bibliothèques Python

Le workspace uv utilise un verrou commun et des distributions indépendantes. Toutes les commandes partent de la racine.

| Dossier | Distribution | Import public | Rôle |
| --- | --- | --- | --- |
| `packages/hello` | `prisme-hello` | `prisme_hello` | Exemple sans dépendance, supprimable |
| `packages/science` | `prisme-science` | `prisme_science` | Requête, résultat et fonction de calcul |
| `apps/api` | `prisme-api` | `prisme_api` | Adaptation HTTP et composition |

## Ajouter une brique

1. Choisir un contrat stable et nommer son propriétaire. Par exemple, pour une conversion d’unités, créer `packages/units/pyproject.toml`, nommer le projet `prisme-units` et conserver le système de construction de [hello](../../packages/hello/pyproject.toml).
2. Créer `src/prisme_units/__init__.py`, `src/prisme_units/py.typed` vide et `tests/test_units.py` dans le membre. Exporter le minimum dans le premier fichier. Les consommateurs importent uniquement depuis la racine du module. Garder les détails privés dans des modules préfixés par un souligné.
3. Déclarer les dépendances utilisées à l’exécution dans le membre. Exemple pour des types validés, `uv add --package prisme-units pydantic`. Pour le relier à l’API, `uv add --package prisme-api prisme-units`. Vérifier la source `workspace = true`. La section dev de la racine est réservée aux outils.
4. Le motif `packages/*` assure la découverte. Lancer `uv lock`, `uv sync --locked --all-packages`, puis `uv run pytest tests/test_workspace.py -s`. Vérifier que le nom est présent. Exécuter `uv run python scripts/isolated.py` et la suite de contrôles commune.
5. Pour retirer l’exemple, supprimer le dossier `packages/hello` après vérification des consommateurs, actualiser la présente page, le guide de prise en main et la compétence de création, puis régénérer le verrou et vérifier.

## Limites d’import

Une application peut dépendre de bibliothèques. Aucune distribution ne dépend d’une application. Les bibliothèques peuvent composer leurs API publiques sans cycle. FastAPI et Uvicorn restent dans l’application. Un nouveau client externe appartient à un adaptateur distinct du calcul.

[Le test du graphe](../../tests/test_workspace.py) inspecte les déclarations, les imports statiques absolus et les distributions installées. L’import dynamique, les plugins optionnels et les effets d’exécution demandent des tests propres. L’[installation isolée](../../scripts/isolated.py) construit chaque distribution sans mode éditable et importe son API publique. Prévoir un test consommateur pour les imports différés.
