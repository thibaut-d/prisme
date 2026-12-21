---
name: plan-change
description: Préparer ou reprendre une évolution transverse ou ambiguë, vérifier les décisions antérieures et définir les critères d’acceptation avant de coder.
---

# Préparer une évolution

Lire `ARCHITECTURE.md` et suivre le lien pertinent dans `TODO.md`. Rechercher une fiche existante et le responsable actuel. Suivre le flux jusqu’au consommateur et au test le plus proche.

À la reprise, ouvrir la preuve citée et rechercher les changements postérieurs dans le code ou les données. Vérifier que les interfaces supposées par l’étape existent dans la révision courante. Si une étape antérieure doit encore les créer, la signaler comme prérequis. Si l’objectif est déjà démontré, signaler la tâche périmée. Avant de refaire une mesure, nommer l’hypothèse qui justifie de la rejouer.

Si les appelants indirects restent difficiles à identifier, consulter le [guide CodeGraph](../../../docs/agents.md#codegraph) uniquement si un index local existe. Après `codegraph status --strict` réussi, utiliser `codegraph impact` sur le symbole concerné. Sans index fiable, suivre les appels avec `git grep`. Confirmer les dépendances dans les sources et les tests avant de fixer le périmètre.

Pour une évolution durable, partir de `docs/specs/modele.md`. Séparer demande confirmée, hypothèses datées et décisions proposées. Relier chaque critère à une observation qui pourrait le réfuter. Préciser les états d’interface et la transition des résultats existants si nécessaire.

Proposer les étapes dans l’ordre des dépendances. Pour une demande de plan, s’arrêter à ce plan. Pour une correction locale, la reproduction et le test dans la revue peuvent suffire.
