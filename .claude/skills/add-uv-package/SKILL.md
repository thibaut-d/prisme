---
name: add-uv-package
description: Créer ou extraire une bibliothèque Python réutilisable dans le workspace uv de Prisme et vérifier son installation autonome.
---

# Ajouter une bibliothèque

1. Repérer le premier consommateur et préciser ce que le paquet permet d’isoler, par exemple une dépendance lourde ou une livraison distincte. Si un module suffit, expliquer pourquoi avant tout découpage. Pour une extraction, choisir un exemple du consommateur dont le comportement doit rester inchangé.
2. Lire `docs/architecture/python.md`. Utiliser `packages/hello` comme modèle minimal. Créer uniquement les sources, le marqueur de typage, les métadonnées et les tests utiles sous `packages/<nom>`. Renommer la distribution et le module. Éviter les caches et les fichiers générés du modèle.
3. Déclarer les dépendances directes dans ce membre. Pour le consommateur, employer `uv add --package <consommateur> <distribution>` et contrôler la référence workspace dans son manifeste. Ne créer aucun consommateur fictif.
4. Mettre à jour le verrou avec `uv lock`, puis lancer `uv sync --locked --all-packages`. Vérifier le résultat normal, une limite pertinente et les appelants affectés.
5. Pour une extraction, rechercher l’ancien chemin et le nom de l’opération dans les sources, les fiches d’audit, les tests et le guide intégré `apps/web/src/Documentation.tsx`. Corriger les références qui attribuent encore l’opération à l’ancien propriétaire. Vérifier les exemples de la documentation auprès du nouveau consommateur.
6. Exécuter `uv run pytest packages/<nom> tests/test_workspace.py -s` puis `uv run --locked python scripts/check.py`. Repérer la distribution dans le graphe, les tests exécutés et les installations isolées. Vérifier les dépendances installées. L’import seul laisse de côté les chargements différés. Dans ce cas, appeler l’opération depuis une installation minimale du paquet et signaler toute limite.
