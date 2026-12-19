<p align="center"><img src="apps/web/public/prisme.svg" width="72" alt=""></p>

# Prisme

Un modèle de monorepo pour développer une application scientifique en Python et TypeScript, en équipe ou avec des agents de code.

L’exemple calcule une moyenne. Vous pouvez suivre trois valeurs de la saisie dans React jusqu’au calcul Python, examiner le contrat HTTP et remplacer chaque pièce indépendamment. Le démarrage local fonctionne sans compte, sans base de données et sans cluster.

## Lancer le projet

Utilisez **Use this template** sur GitHub puis clonez votre copie. Installez [uv](https://docs.astral.sh/uv/getting-started/installation/) et [Node.js 24](https://nodejs.org/). Les commandes suivantes s’exécutent à la racine. uv gère Python 3.13.

```sh
uv sync --locked --all-packages
npm --prefix apps/web ci
uv run uvicorn prisme_api.main:app --reload
```

Dans un autre terminal, lancez le site.

```sh
npm --prefix apps/web run dev
```

Ouvrez [l’accueil](http://localhost:5173/) à l’adresse indiquée par Vite, puis **Exemple**. Saisissez `1 2 4,5` et cliquez sur **Calculer**. Le résultat attendu est **2,5 pour 3 valeurs**. Le [guide intégré](http://localhost:5173/documentation) et la [console FastAPI](http://127.0.0.1:8000/api/docs) sont disponibles localement.

Pour une première utilisation de la bibliothèque minimale, exécutez `uv run python -c "from prisme_hello import greet; print(greet())"`.

## Adapter le modèle

| Objectif | Point de départ |
| --- | --- |
| Changer le nom, les textes ou la présentation | [Accueil](apps/web/src/Home.tsx), [thème Material](apps/web/src/theme.tsx), [navigation](apps/web/src/Layout.tsx), [documentation du site](apps/web/src/Documentation.tsx) |
| Remplacer le calcul ou créer un package | [Exemple minimal](packages/hello/), [science](packages/science/), [guide uv](docs/architecture/python.md) |
| Faire évoluer l’API ou passer à Go ou Rust | [Contrat HTTP](docs/architecture/http.md) |
| Comprendre les dépendances et la gestion d’état | [Architecture](ARCHITECTURE.md) |
| Travailler avec Claude Code ou Codex | [Instructions](AGENTS.md), [compétences et mémoire](docs/agents.md) |
| Préparer le premier changement | [Tâches d’adaptation](TODO.md), [guide de code](docs/CODE_GUIDE.md), [audits](docs/AUDITS.md) |

## Vérifier

```sh
uv run --locked python scripts/check.py
```

La commande vérifie le verrou, le style, le typage strict, les tests exécutés par paquet, les imports en environnement isolé, la documentation, les compétences, le schéma OpenAPI, les types du client et la compilation web. La [CI](.github/workflows/ci.yml) rejoue ces contrôles sur Linux.

Pour vérifier la compatibilité d’un serveur déjà lancé sur le port 8000, rejouez les [requêtes du client](docs/architecture/http.md) contre ce serveur.

```sh
uv run --locked pytest apps/api/tests/test_api.py --prisme-url=http://127.0.0.1:8000
```

## Auditer le projet

Le [catalogue](docs/AUDITS.md) distingue les contrôles automatiques, les revues ciblées et les audits de fond, même sans changement récent. La compétence [audit-change](.agents/skills/audit-change/SKILL.md) permet de sélectionner un contrôle précis ou de croiser [six points de vue](docs/audits/personas/README.md).

Pour commencer, demandez à votre agent « Fais une revue en lecture seule de la maintenabilité de ce module avec Sophie » ou « Lance un audit transversal avec suivi sur ce paquet ». Le [rapport et les actions](docs/audits/rapport.md) restent séparés pour que les preuves détaillées restent locales et les corrections faciles à reprendre.

## Essayer Kubernetes

Avec Docker, k3d et kubectl, `uv run python scripts/local.py up` construit et teste les deux images sur K3s. Ouvrez [Prisme sur le port 8080](http://127.0.0.1:8080/). La commande `uv run python scripts/local.py down` supprime le cluster de ce dossier. Consultez le [guide de déploiement](docs/architecture/deploiement.md) pour les prérequis, les ports et les limites.

## Licence

Prisme est distribué sous [licence MIT](LICENSE).
