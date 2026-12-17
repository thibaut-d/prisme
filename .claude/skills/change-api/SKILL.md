---
name: change-api
description: Modifier un contrat HTTP partagé par FastAPI et React, régénérer OpenAPI et les types du client, puis vérifier la compatibilité.
---

# Changer un contrat public

- Partir de la requête JSON et de sa réponse attendue. Identifier les anciens appelants et classer les changements de champs, contraintes, statuts et unités. Pour une rupture, documenter d’abord la migration dans la fiche de changement.
- Lire `docs/architecture/http.md`. Corriger le modèle propriétaire et la fonction. Préserver les identifiants d’opération stables. Couvrir un appel valide et le refus attendu dans les tests HTTP.
- Depuis la racine, lancer `uv run python scripts/openapi.py` puis `npm --prefix apps/web run generate:api`. Examiner les différences de `contracts/openapi.json` et de `apps/web/src/api/schema.d.ts`. Un changement inattendu doit être expliqué avant livraison.
- Adapter l’interface et ses états d’erreur. Exécuter `uv run pytest apps/api tests/test_contract.py`, `npm --prefix apps/web run typecheck` et `npm --prefix apps/web test`. Vérifier un échange réel si le comportement a changé. Indiquer les consommateurs et limites vérifiés.
