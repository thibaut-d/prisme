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
5. Pour retirer l’exemple, repérer ses références avec `git grep -n -E 'packages/hello|prisme[-_]hello'`. Vérifier les consommateurs puis supprimer le dossier. Actualiser cette page, le README, le [diagramme](../../ARCHITECTURE.md), le [guide du site](../../apps/web/src/Documentation.tsx) et la compétence de création. Resynchroniser les [compétences](../agents.md), régénérer le verrou et vérifier les références restantes.

## Portée des contrôles

La [vérification commune](../../scripts/check.py) lance une seule suite Python. Pour la rejouer seule, utiliser `uv run --locked python -m pytest -p scripts.member_tests`. Le [contrôle de collecte](../../scripts/member_tests.py) indique pour chaque distribution du verrou combien de tests de son dossier `tests/` ont été retenus après sélection et combien ont été exécutés. Une suite absente, entièrement ignorée ou composée uniquement d’échecs attendus fait échouer la vérification. Les tests transversaux de la racine restent distincts. Pour un travail ciblé, utiliser simplement `uv run pytest packages/science` ou le dossier concerné.

La suite transversale `tests/` doit aussi exécuter des tests. L’installation isolée du serveur vérifie l’import du point d’entrée utilisé par l’image. En cas de renommage, adapter ensemble la sonde de [vérification](../../scripts/isolated.py) et [l’image](../../infra/api.Dockerfile).

Après un déplacement, vérifier les chemins `testpaths` de pytest et `files` de mypy dans [la configuration](../../pyproject.toml). Le test du workspace vérifie que chaque membre se trouve sous une racine d’analyse de mypy. Examiner séparément toute exclusion de fichiers et toute dérogation au typage strict.

## Limites d’import

Une application peut dépendre de bibliothèques. Aucune distribution ne dépend d’une application. Les bibliothèques peuvent composer leurs API publiques sans cycle. FastAPI et Uvicorn restent dans l’application. Un nouveau client externe appartient à un adaptateur distinct du calcul.

[Le test du graphe](../../tests/test_workspace.py) inspecte les déclarations, les imports statiques absolus et les distributions installées. L’import dynamique, les plugins optionnels et les effets d’exécution demandent des tests propres. L’[installation isolée](../../scripts/isolated.py) construit chaque distribution sans mode éditable et importe son API publique. Prévoir un test consommateur pour les imports différés.
