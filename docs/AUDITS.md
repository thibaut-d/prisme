# Catalogue des audits

Définir la question et le périmètre avant d’ouvrir les fiches. Les commandes partent de la racine après [installation](../README.md#lancer-le-projet).

| Besoin | Par où commencer |
| --- | --- |
| Livrer du code | Rejouer les contrôles communs de la [CI](../.github/workflows/ci.yml) avec `uv run --locked python scripts/check.py`. |
| Vérifier une modification, une livraison ou des résultats existants | Sélectionner les lignes utiles du tableau ci-dessous. |
| Chercher un problème précis dans un module, même sans changement récent | Ouvrir le [répertoire des contrôles spécialisés](audits/catalogue.md) et choisir le contrôle par son nom. |
| Examiner la santé du projet ou d’un sous-ensemble | Suivre la [revue transversale](audits/transversal.md), qui combine les contrôles spécialisés et les [six personas](audits/personas/README.md). |

La compétence [audit-change](../.agents/skills/audit-change/SKILL.md) guide une revue. Une demande d’audit définit la zone à examiner et le résultat à rendre. Une correction locale n’exige pas de passer toutes les fiches en revue.

## Vérifications ciblées

- **Revue de changement** — Suivre les données modifiées jusqu’aux consommateurs, y compris ceux livrés séparément.
- **Vérification d’une livraison** — Repartir du critère de la spécification. Refaire le parcours avec les paramètres livrés et chercher un cas qui contredirait la conclusion.
- **Correction de résultats existants** — Si des sorties persistent, identifier les versions qui ont pu produire le défaut. Examiner les objets encore utilisés et consigner la [décision de reprise](specs/modele.md).

| Déclencheur | Contrôle reproductible | Question de revue |
| --- | --- | --- |
| Ajout, extraction ou déplacement Python | `uv run pytest tests/test_workspace.py -s` puis `uv run python scripts/isolated.py` | Le nom attendu apparaît-il dans les deux inventaires ? L’API publique suffit-elle ? |
| Algorithme, nouvelle donnée ou conversion numérique | `uv run pytest packages/science apps/api` | [Les unités, la précision des entrées et la référence](audits/science.md) permettent-elles de réfuter le résultat ? |
| Changement de modèle ou de point d’entrée | `uv run pytest apps/api tests/test_contract.py` | [Les clients existants](audits/contrats.md) continuent-ils à comprendre les réponses et les erreurs ? |
| État ou interaction web | `npm --prefix apps/web test` puis `npm --prefix apps/web run build` | [La vue](audits/interface.md) montre-t-elle le résultat de la bonne requête, même en cas d’échec ? |
| Documentation, compétence ou organisation | `uv run pytest tests/test_guidance.py` | Les liens et les instructions fonctionnent-ils dans une copie propre, sans contexte de conversation ? |
| Images, proxy ou manifests | `kubectl kustomize infra/k8s` puis [essai K3s](architecture/deploiement.md) | Les services démarrent-ils sans privilège et sans modifier le cluster courant ? |
| Dépendance ou publication | [Revue avant diffusion](audits/publication.md) | Toutes les données et métadonnées sont-elles destinées à l’audience choisie ? |

Les vérifications nécessitant un navigateur, un scanner externe ou un cluster sont distinctes de la CI. Les rejouer quand la zone change et avant une livraison qui en dépend. Après un déplacement de sources, vérifier le périmètre sur un cas fautif connu.

## Quand élargir la revue

| Moment | Sélection de départ |
| --- | --- |
| Avant une modification importante du cœur du projet | [Erreurs silencieuses](audits/fiabilite/erreurs.md#silence), [typage](audits/fiabilite/typage.md), [modification sûre](audits/qualite/couplage.md#modification) et personas sur la zone. |
| Après un refactoring | [Couches et adaptateurs](audits/qualite/abstractions.md), [code inutile](audits/qualite/code-inutile.md), [couplage](audits/qualite/couplage.md) et [cohérence](audits/qualite/coherence.md). Pour une restructuration importante, ajouter les six personas. |
| Après un incident | [Erreurs et configuration](audits/fiabilite/erreurs.md) et [Patrick](audits/personas/patrick.md). Pour une saturation, ajouter les [ressources](audits/fiabilite/ressources.md) et [Alain](audits/personas/alain.md). Examiner les sorties déjà produites. |
| Chaque semaine | [Travail inachevé](audits/qualite/code-inutile.md#stubs), [erreurs silencieuses](audits/fiabilite/erreurs.md#silence) et [journaux](audits/fiabilite/erreurs.md#journaux). |
| Chaque mois | [Santé des tests](audits/fiabilite/tests.md), [mémoire](audits/fiabilite/ressources.md#memoire) et six personas. Alterner les zones si le dépôt est vaste. |
| Avant une version publique | Revue transversale complète de la version, six personas, contrôles ciblés applicables et [revue avant diffusion](audits/publication.md). |

Cette cadence est un point de départ pour l’équipe. Les revues périodiques se demandent explicitement. Aucun agent n’est lancé par minuterie.

## Preuves et suivi

Établir la cible attendue indépendamment du contrôle. Par exemple, comparer les distributions du verrou uv aux suites effectivement exécutées. Après une extraction, vérifier que l’ancien chemin a disparu des commandes et que le nouveau est couvert.

**Aucun défaut trouvé** a un sens si la cible a été examinée. Si les données attendues manquent, si toute la suite est ignorée ou si l’outil échoue avant l’analyse, indiquer **incomplet** et préciser ce qui manque. Une erreur reproduite sur la cible est un **défaut confirmé**.

Pour un contrôle quotidien, indiquer les commandes, les cibles, le résultat et les limites dans le compte rendu. Pour un audit, suivre le [modèle de rapport et de suivi](audits/rapport.md). Un seul rapport regroupe les constats et les compare à la passe précédente. Conserver les preuves détaillées hors de Git et rendre chaque correction à suivre compréhensible depuis le [TODO](../TODO.md). En lecture seule, remettre les constats sans modifier le dépôt.
