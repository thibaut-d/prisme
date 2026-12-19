# Travailler dans Prisme

Les commandes partent de la racine. Pour installer les dépendances, suivre le [README](README.md#lancer-le-projet).
Le dépôt doit rester utilisable dans une session sans mémoire personnelle.

## Avant de modifier

- Lire le code concerné, son test le plus proche et les règles utiles du [guide de code](docs/CODE_GUIDE.md). Vérifier l’état Git et préserver les changements des autres.
- Pour une décision de structure, suivre [l’architecture](ARCHITECTURE.md) jusqu’au composant et à ses consommateurs. Pour un travail déjà engagé, consulter [TODO](TODO.md) et la seule fiche concernée.
- Si le changement traverse des composants, préciser le résultat attendu, les choix imposés, les risques et les preuves avant de coder. Pour un travail parallèle, vérifier [l’attribution et les ressources partagées](TODO.md). Garder une correction locale proportionnée.

## Procédures à la demande

| Besoin | Compétence |
| --- | --- |
| Spécifier et découper une évolution | [plan-change](.agents/skills/plan-change/SKILL.md) |
| Créer ou extraire une brique uv | [add-uv-package](.agents/skills/add-uv-package/SKILL.md) |
| Faire évoluer un contrat HTTP | [change-api](.agents/skills/change-api/SKILL.md) |
| Auditer un changement, un module ou le dépôt, avec ou sans diff | [audit-change](.agents/skills/audit-change/SKILL.md) |

## Invariants et fin de tâche

- Le calcul reste indépendant du transport. Importer les bibliothèques par leur API publique. Déclarer chaque dépendance directe dans le membre qui l’utilise.
- Modifier le propriétaire des données et régénérer les dérivés. Garder secrets, données réelles et mémoires individuelles hors du dépôt.
- Reproduire le défaut ou formuler un critère falsifiable. Exécuter les contrôles ciblés du [catalogue](docs/AUDITS.md). Pour une livraison de code, exécuter `uv run --locked python scripts/check.py`.
- Pour un audit, choisir les [fiches et personas](docs/AUDITS.md) à la demande. Garder les rapports locaux et suivre les corrections dans le TODO selon le [mode demandé](docs/audits/rapport.md). Une revue seule ne modifie aucun fichier.
- Si la correction peut invalider des résultats conservés, examiner aussi ceux déjà produits. Actualiser les documents affectés et les tâches ouvertes.
- Rendre compte du résultat observé, des cibles réellement contrôlées, des commandes exécutées et des limites. Une commande en erreur ou sans cible ne prouve rien.
