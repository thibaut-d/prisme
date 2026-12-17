---
name: add-uv-package
description: Créer ou extraire une bibliothèque Python réutilisable dans le workspace uv de Prisme et vérifier son installation autonome.
---

# Ajouter une bibliothèque

1. Repérer le premier consommateur et la responsabilité isolable. Pour une fonction interne à une seule application, examiner d’abord le module existant. En cas d’extraction, identifier un exemple dont le comportement doit rester inchangé.
2. Lire `docs/architecture/python.md`. Utiliser `packages/hello` comme modèle minimal. Créer uniquement les sources, le marqueur de typage, les métadonnées et les tests utiles sous `packages/<nom>`. Renommer la distribution et le module. Éviter les caches et les fichiers générés du modèle.
3. Déclarer les dépendances directes dans ce membre. Pour le consommateur, employer `uv add --package <consommateur> <distribution>` et contrôler la référence workspace dans son manifeste. Ne créer aucun consommateur fictif.
4. Mettre à jour le verrou avec `uv lock`, puis lancer `uv sync --locked --all-packages`. Vérifier le résultat normal, une limite pertinente et les appelants affectés.
5. Exécuter `uv run pytest packages/<nom> tests/test_workspace.py -s`, `uv run mypy` et `uv run python scripts/isolated.py`. Vérifier que le nouveau nom apparaît dans les deux inventaires. Signaler toute vérification restante.
