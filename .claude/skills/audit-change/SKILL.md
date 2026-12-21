---
name: audit-change
description: Auditer une modification, une livraison ou des résultats antérieurs. Examiner aussi un module ou un dépôt sans diff, par contrôle spécialisé, par persona ou en revue transversale.
---

# Conduire un audit

Lire `docs/AUDITS.md` depuis la racine. Respecter le périmètre demandé et n’ouvrir que les fiches pertinentes.

1. Identifier la question. Pour un changement, relever la base commune, le sommet et les consommateurs affectés. Pour une livraison, partir du critère promis. Pour des résultats antérieurs, identifier les versions et les objets concernés.
2. Pour une question précise, sélectionner le contrôle dans `docs/audits/catalogue.md`. Si la demande nomme des personas, se limiter aux regards choisis dans `docs/audits/personas/README.md`. Pour un bilan général, suivre `docs/audits/transversal.md` avec les six personas. Ne pas réduire un audit de module aux fichiers récemment modifiés.
3. Établir la liste des cibles attendues indépendamment de l’outil de contrôle. Pour chercher des appelants indirects, compléter cette liste avec [CodeGraph](../../../docs/agents.md#codegraph) si l’index existe et que `codegraph status --strict` réussit. Sinon, suivre les appels avec `git grep`. Vérifier les liens dans les sources, y compris les usages dynamiques. Un graphe vide ne prouve pas qu’un symbole est inutilisé.
4. Comparer les cibles attendues aux cibles réellement examinées. Chercher un contre-exemple reproductible sans effet externe. Signaler toute couverture incomplète et distinguer un défaut antérieur d’une régression démontrée.
5. Suivre `docs/audits/rapport.md` pour consolider les constats, leur gravité, les preuves expurgées et les suites. Comparer les passes de périmètre comparable. Séparer le diagnostic de la correction proposée, de ses risques et du test à rejouer.

Pour une revue seule, restituer le rapport et les actions dans la réponse sans écrire dans le dépôt. Pour un audit, le suivi est inclus par défaut. Conserver le rapport local et actualiser les tâches ouvertes. Ne pas corriger le code, créer de ticket externe ou publier au seul motif qu’un audit est demandé.
