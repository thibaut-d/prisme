---
name: change-api
description: Modifier un contrat HTTP partagé par FastAPI et React, régénérer OpenAPI et les types du client, puis vérifier la compatibilité.
---

# Changer un contrat public

- Lire `docs/architecture/http.md` et partir d’un appel déjà livré. Identifier les anciens consommateurs et les champs, unités, contraintes, statuts et identifiants d’opération dont ils dépendent. Si l’échange désigne un fichier, vérifier aussi comment le lecteur le trouve et résout ses références.
- Conserver les attentes du client dans `apps/api/tests/test_api.py` indépendamment des modèles générés. Pour une rupture, décrire d’abord la transition et le retour arrière. Si un consommateur est inaccessible, signaler la limite avant de conclure à la compatibilité.
- Corriger le modèle propriétaire et son traitement. Vérifier un échange valide et un refus à travers le point d’entrée réel, y compris les valeurs par défaut.
- Depuis la racine, lancer `uv run python scripts/openapi.py` puis `npm --prefix apps/web run generate:api`. Examiner les différences de `contracts/openapi.json` et de `apps/web/src/api/schema.d.ts`. Un changement inattendu doit être expliqué avant livraison.
- Adapter l’interface et ses états d’erreur. Exécuter `uv run pytest apps/api tests/test_contract.py`, `npm --prefix apps/web run typecheck` et `npm --prefix apps/web test`. Pour un changement de serveur ou de proxy, suivre le rejeu HTTP local du guide. Indiquer les consommateurs effectivement vérifiés.
