# Catalogue des audits

Choisir la question à trancher avant de lancer les commandes.

- **Revue de changement** — Suivre les données modifiées jusqu’aux consommateurs, y compris ceux livrés séparément.
- **Vérification d’une livraison** — Repartir du critère de la spécification. Refaire le parcours avec les paramètres livrés et chercher un cas qui contredirait la conclusion.
- **Correction de résultats existants** — Si des sorties persistent, identifier les versions qui ont pu produire le défaut. Examiner les objets encore utilisés et consigner la [décision de reprise](specs/modele.md).

Choisir les lignes pertinentes. Les commandes partent de la racine après [installation](../README.md).

| Déclencheur | Contrôle reproductible | Question de revue |
| --- | --- | --- |
| Ajout, extraction ou déplacement Python | `uv run pytest tests/test_workspace.py -s` puis `uv run python scripts/isolated.py` | Le nom attendu apparaît-il dans les deux inventaires ? L’API publique suffit-elle ? |
| Algorithme, nouvelle donnée ou conversion numérique | `uv run pytest packages/science apps/api` | [Les unités, la précision des entrées et la référence](audits/science.md) permettent-elles de réfuter le résultat ? |
| Changement de modèle ou de point d’entrée | `uv run pytest apps/api tests/test_contract.py` | [Les clients existants](audits/contrats.md) continuent-ils à comprendre les réponses et les erreurs ? |
| État ou interaction web | `npm --prefix apps/web test` puis `npm --prefix apps/web run build` | [La vue](audits/interface.md) montre-t-elle le résultat de la bonne requête, même en cas d’échec ? |
| Documentation, compétence ou organisation | `uv run pytest tests/test_guidance.py` | Les liens et les instructions fonctionnent-ils dans une copie propre, sans contexte de conversation ? |
| Images, proxy ou manifests | `kubectl kustomize infra/k8s` puis [essai K3s](architecture/deploiement.md) | Les services démarrent-ils sans privilège et sans modifier le cluster courant ? |
| Dépendance ou publication | [Revue avant diffusion](audits/publication.md) | Toutes les données et métadonnées sont-elles destinées à l’audience choisie ? |

## Fréquence et preuve

Les contrôles communs de [CI](../.github/workflows/ci.yml) sont rejouables via `uv run --locked python scripts/check.py`. Les vérifications nécessitant un navigateur, un scanner externe ou un cluster sont distinctes. Les rejouer quand la zone change et avant une livraison qui en dépend. Après un déplacement de sources, vérifier le périmètre sur un cas fautif connu.

Établir la cible attendue indépendamment du contrôle. Par exemple, comparer les distributions du verrou uv aux suites effectivement exécutées. Après une extraction, vérifier que l’ancien chemin a disparu des commandes et que le nouveau est couvert.

**Aucun défaut trouvé** a un sens si la cible a été examinée. Si les données attendues manquent, si toute la suite est ignorée ou si l’outil échoue avant l’analyse, indiquer **incomplet** et préciser ce qui manque. Une erreur reproduite sur la cible est un **défaut confirmé**.

Conserver dans la revue la révision, la commande, les cibles attendues et examinées, les omissions et le résultat. Les journaux détaillés restent locaux dans `.local/`. Pour chaque constat confirmé, distinguer son impact de la correction proposée. Vérifier les conséquences de cette correction pour les autres consommateurs avant de la retenir.

- **Bloquant** si la livraison expose un secret, détruit des données ou renvoie silencieusement un résultat erroné. Suspendre la diffusion concernée.
- **Majeur** si un parcours attendu échoue ou une frontière est rompue. Corriger ou consigner le risque et la décision avant livraison.
- **Mineur** pour une amélioration sans effet observable immédiat. Ouvrir une tâche uniquement si elle est actionnable.
