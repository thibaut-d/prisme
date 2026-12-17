# Catalogue des audits

Commencer par le changement, les données qui le traversent et ses consommateurs. Choisir les lignes pertinentes. Les commandes partent de la racine après [installation](../README.md).

| Déclencheur | Contrôle reproductible | Question de revue |
| --- | --- | --- |
| Ajout, extraction ou déplacement Python | `uv run pytest tests/test_workspace.py -s` puis `uv run python scripts/isolated.py` | Le nom attendu apparaît-il dans les deux inventaires ? L’API publique suffit-elle ? |
| Algorithme ou nouvelle donnée | `uv run pytest packages/science` | [Les unités, la précision et la référence](audits/science.md) permettent-elles de réfuter le résultat ? |
| Changement de modèle ou de point d’entrée | `uv run pytest apps/api tests/test_contract.py` | [Les clients existants](audits/contrats.md) continuent-ils à comprendre les réponses et les erreurs ? |
| État ou interaction web | `npm --prefix apps/web test` puis `npm --prefix apps/web run build` | [La vue](audits/interface.md) montre-t-elle le résultat de la bonne requête, même en cas d’échec ? |
| Documentation, compétence ou organisation | `uv run pytest tests/test_guidance.py` | Les liens et les instructions fonctionnent-ils dans une copie propre, sans contexte de conversation ? |
| Images, proxy ou manifests | `kubectl kustomize infra/k8s` puis [essai K3s](architecture/deploiement.md) | Les services démarrent-ils sans privilège et sans modifier le cluster courant ? |
| Dépendance ou publication | [Revue avant diffusion](audits/publication.md) | Toutes les données et métadonnées sont-elles destinées à l’audience choisie ? |

## Fréquence et preuve

Les contrôles communs de [CI](../.github/workflows/ci.yml) sont rejouables via `uv run --locked python scripts/check.py`. Les vérifications nécessitant un navigateur, un scanner externe ou un cluster sont distinctes. Les rejouer quand la zone change et avant une livraison qui en dépend. Après un déplacement de sources, vérifier le périmètre sur un cas fautif connu.

Un inventaire vide, un prérequis absent ou une commande en échec donne un contrôle **incomplet**. Distinguer cette situation d’un défaut prouvé et d’un contrôle réussi.

Conserver dans la revue un résumé expurgé avec révision, périmètre, commande, résultat, limites et constat reproductible. Les journaux détaillés restent locaux dans `.local/`. Pour chaque constat, préciser impact, correction minimale et futur test. Comparer avec la dernière révision vérifiée sur le même périmètre.

- **Bloquant** si la livraison expose un secret, détruit des données ou renvoie silencieusement un résultat erroné. Suspendre la diffusion concernée.
- **Majeur** si un parcours attendu échoue ou une frontière est rompue. Corriger ou consigner le risque et la décision avant livraison.
- **Mineur** pour une amélioration sans effet observable immédiat. Ouvrir une tâche uniquement si elle est actionnable.
