# Architecture de Prisme

Une bibliothèque possède le calcul et ses données. Une application HTTP traduit les requêtes. Le navigateur consomme le contrat publié. Les trois rôles peuvent évoluer à des rythmes différents.

```mermaid
flowchart LR
  UI["React · apps/web"] -->|POST /api/mean| API["FastAPI · apps/api"]
  API -->|appel Python| S["packages/science"]
  API -. export .-> O["contracts/openapi.json"]
  O -. types générés .-> UI
  H["packages/hello · autonome"]
```

Les flèches pleines représentent les appels à l’exécution. Les pointillés correspondent à la génération au développement. Les modèles de la bibliothèque scientifique sont directement exposés pour cette démonstration. La [décision initiale](docs/decisions/001-contrat.md) indique quand les séparer.

| Sujet | Référence | Ce qui y est défini |
| --- | --- | --- |
| Python | [Workspace](docs/architecture/python.md) | Membres, imports, dépendances, ajout de bibliothèque |
| HTTP | [Contrat](docs/architecture/http.md) | Schéma, validation, compatibilité, variante Go ou Rust |
| Navigateur | [Application web](docs/architecture/web.md) | Navigation, état, composants, accessibilité |
| Intégration | [Déploiement](docs/architecture/deploiement.md) | Images, services Kubernetes et développement sur K3s |

## Faire grandir le dépôt

Garder un seul propriétaire par contrat. Une nouvelle dépendance externe justifie un adaptateur lorsque ses erreurs ou son cycle de vie diffèrent du calcul. Extraire une orchestration quand plusieurs étapes ont besoin de reprises ou de ressources propres. Avant de créer une couche, décrire la dépendance qu’elle rend impossible et ajouter le test qui le démontre.

Le [comportement attendu](docs/specs/moyenne.md) et les [contrôles](docs/AUDITS.md) permettent de modifier l’implémentation sans perdre le résultat utilisateur.
