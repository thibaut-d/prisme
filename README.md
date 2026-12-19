<p align="center"><img src="apps/web/public/prisme.svg" width="72" alt=""></p>

# Prisme

**Un modèle de dépôt pour garder un gros projet cohérent avec Claude Code et Codex.**

Vous commencez une tâche avec Claude Code. Le lendemain, vous la reprenez avec Codex dans une conversation vide. Où en était le travail ? Quelles décisions faut-il respecter ? Quels tests ont déjà été lancés ?

Prisme conserve les réponses dans Git, à côté du code. Les fichiers Markdown orientent les recherches de l’agent, les *skills* décrivent les procédures du projet et les audits l’aident à repérer ce qui lui a échappé.

[Lire l’article illustré](#comment-je-garde-un-gros-projet-cohérent-avec-plusieurs-agents-de-code) · [Lancer le projet](#lancer-le-projet) · [Adapter le modèle](#adapter-le-modèle) · [Vérifier](#vérifier)

## Première session avec un agent

Créez un dépôt avec **Use this template**, clonez votre copie et ouvrez sa racine dans Claude Code ou Codex. Décrivez qui utilisera votre projet, ce que cette personne doit pouvoir faire et comment vous saurez que le résultat lui convient.

Pour préparer le premier changement, vous pouvez terminer votre demande ainsi.

> Lis les consignes du dépôt et la fiche [Adapter le modèle](todo/adapter.md). Repère ce qu’on peut réutiliser. Distingue mes demandes de tes hypothèses, puis propose un plan et un moyen de vérifier chaque étape. Attends mon retour avant de coder.

## Comment orienter l’agent

Codex lit [AGENTS.md](AGENTS.md). Claude Code retrouve les mêmes consignes via [CLAUDE.md](CLAUDE.md). Ces deux points d’entrée restent courts. L’agent peut aller directement au code concerné, au test le plus proche et aux règles utiles du [guide de code](docs/CODE_GUIDE.md), sans lire tout le README à chaque session.

| Tâche | Où chercher | Ce que l’agent doit pouvoir expliquer |
| --- | --- | --- |
| Reprendre le travail | [TODO.md](TODO.md) et la fiche du sujet | Ce qui a été vérifié, ce qui bloque et la prochaine action. |
| Préparer une évolution | [Architecture](ARCHITECTURE.md), [spécification](docs/specs/modele.md) et [plan-change](.agents/skills/plan-change/SKILL.md) | Quels composants modifier et comment valider le résultat. |
| Extraire une bibliothèque | [Modules Python](docs/architecture/python.md) et [add-uv-package](.agents/skills/add-uv-package/SKILL.md) | Ce qui existe déjà et quelle interface partager. |
| Modifier une API | [Contrat HTTP](docs/architecture/http.md) et [change-api](.agents/skills/change-api/SKILL.md) | Quels clients dépendent du contrat et comment vérifier leur compatibilité. |
| Faire évoluer un écran | [Règles de l’interface](docs/architecture/web.md) et maquette éventuelle | Quels composants réutiliser et quels parcours tester. |
| Corriger un défaut | Code concerné, tests associés et [contrôles ciblés](docs/AUDITS.md) | Comment reproduire le défaut et montrer que la correction fonctionne. |
| Relire un changement ou auditer un module | [Catalogue des audits](docs/AUDITS.md) et [audit-change](.agents/skills/audit-change/SKILL.md) | Quels risques ont été examinés, avec quelles preuves et quelles limites. |

**Pour demander une relecture**, utilisez `$audit-change` dans Codex ou `/audit-change` dans Claude Code. Indiquez la zone à examiner et, si vous le souhaitez, un [point de vue](docs/audits/personas/README.md) comme celui de Nora qui découvre le projet. Précisez « revue seule » pour laisser les fichiers intacts. Par défaut, l’agent inscrit les corrections à prévoir dans les fiches du [TODO](TODO.md).

**Avant de changer de session**, demandez à l’agent de noter dans la fiche du sujet le résultat des vérifications, les blocages et la prochaine action. Quand le critère de réussite est atteint, retirez le sujet du TODO. Les décisions durables restent dans l’architecture et les comportements attendus dans les tests.

Le [guide des agents](docs/agents.md) explique comment adapter les consignes, synchroniser les skills et choisir ce qui relève de la mémoire personnelle. Vous pouvez conserver cette organisation si vous remplacez l’application de démonstration ou changez de langage.

## Comment je garde un gros projet cohérent avec plusieurs agents de code

![Deux agents de code travaillent sur le même schéma d’architecture dans un classeur partagé.](docs/illustrations/architecture-commune.webp)

Un agent peut réussir chacune des tâches que je lui confie et laisser derrière lui un projet de plus en plus difficile à maintenir. D’une session à l’autre, on développe plusieurs fois les mêmes fonctions, les conventions divergent et les décisions prises au début du projet se perdent.

**Comment un agent peut-il reprendre le travail d’un autre sans avoir accès à nos conversations précédentes ?**

C’est la question qui m’a conduit à créer [Prisme](https://github.com/thibaut-d/template), un modèle de dépôt GitHub pour démarrer un projet avec Claude Code ou Codex. J’y conserve, à côté du code, des fichiers Markdown qui expliquent comment le projet est organisé, pourquoi on a fait certains choix et où en est le travail.

### Pourquoi je consacre des tokens à la documentation

Au début de chaque session, je demande à l’agent de lire les fichiers Markdown utiles à sa tâche. Je lui demande aussi de les tenir à jour au fil de ses modifications. La lecture et la mise à jour de ces fichiers consomment des *tokens*, les unités de texte que traite le modèle. À l’usage, j’y gagne sur deux plans.

**La première économie se fait avant même d’écrire une ligne de code.** Sans ces repères, l’agent doit reconstituer l’organisation du dépôt à chaque session. Il enchaîne les recherches avec `grep`, ouvre des fichiers et lit parfois de grandes quantités de code pour comprendre le rôle de chaque module.

Avec une documentation à jour, l’agent sait déjà où chercher et comment les modules s’articulent. Il fait moins de recherches et les cible mieux. Il peut ainsi concentrer sa lecture sur le code qu’il va modifier et sur les composants qui en dépendent.

**La seconde économie se voit dans la durée.** Quand l’agent comprend les choix d’architecture, il sait où intégrer son travail et ce qu’il peut réutiliser. On limite ainsi les doublons et les incohérences qui, à force de s’accumuler, obligent parfois à réécrire des pans entiers du projet.

### Comment l’agent sait-il quels fichiers lire ?

Quand j’ouvre le projet à la racine du dépôt, Codex y trouve [AGENTS.md](AGENTS.md). Claude Code lit [CLAUDE.md](CLAUDE.md), qui importe `AGENTS.md`. Je n’ai donc qu’un fichier à mettre à jour quand les consignes communes évoluent.

Avant de coder, l’agent vérifie dans Git si des modifications sont en cours pour éviter d’écraser le travail de quelqu’un d’autre. Il lit le code concerné, le test le plus proche et les règles utiles du guide de code.

La suite dépend de la tâche. Dans `AGENTS.md`, j’indique où trouver les documents utiles et les *skills*, des procédures écrites en Markdown pour les tâches récurrentes. Le fichier d’entrée peut ainsi rester court, même quand le dépôt grandit.

Le schéma se lit de haut en bas. Après les premières vérifications, l’agent peut suivre plusieurs branches pour une même tâche.

![Claude Code et Codex suivent les mêmes consignes. Le schéma relie chaque tâche aux fichiers et aux skills utiles. Il distingue les contrôles automatiques, la vérification d’un changement et les audits de fond, avec leur rapport et le suivi dans le TODO.](docs/illustrations/parcours-agent.png)

[Version interactive du schéma](docs/illustrations/parcours-agent.svg) · Pour suivre les liens vers les fichiers de votre projet, ouvrez le SVG dans un navigateur depuis votre copie locale du dépôt.

### Garder le fil entre deux sessions

[TODO.md](TODO.md) recense les travaux en cours ou à venir. Chaque ligne indique où en est le travail, précise à quelle condition on pourra clore le sujet et renvoie à sa fiche de suivi.

**Quel résultat veut-on obtenir ?** La [spécification](docs/specs/modele.md) décrit le besoin et les critères de réussite. J’y distingue ce que j’ai demandé, les hypothèses à vérifier et les choix proposés par l’agent. J’évite ainsi qu’une simple suggestion passe pour une exigence quelques sessions plus tard.

**Comment y parvenir ?** Quand une évolution touche plusieurs composants, je demande à l’agent de préparer un plan avant de coder. Il retrouve les décisions déjà prises, repère les dépendances et précise comment vérifier chaque étape. Je garde ce plan dans la fiche de suivi.

Pour une correction locale, il suffit souvent de reproduire le défaut et de montrer que le test associé échoue avant la correction et réussit après.

![Deux agents se transmettent une fiche qui indique ce qui est déjà vérifié, le blocage et la prochaine action.](docs/illustrations/passage-de-relais.webp)

Si la session s’interrompt, la fiche indique **ce qui a été vérifié, les blocages éventuels et la prochaine étape**. À la reprise, l’agent consulte les résultats de la dernière vérification et regarde ce qui a changé depuis. Il peut alors décider si un test coûteux mérite d’être relancé.

Quand plusieurs agents travaillent en parallèle, chacun doit aussi savoir qui s’occupe de quoi. On consigne cette information à un seul endroit, visible de tous. On isole les modifications et les ressources de test pour éviter qu’une session perturbe les autres.

### Éviter que chaque agent redéfinisse l’architecture

[ARCHITECTURE.md](ARCHITECTURE.md) donne une vue d’ensemble du projet et renvoie à des documents plus détaillés. On y décrit le rôle de chaque composant, les données qu’il gère et les autres composants dont il dépend. J’y consigne aussi les raisons des décisions importantes.

Avant d’ajouter une fonctionnalité, l’agent cherche où elle s’intègre et ce qu’il peut réutiliser. S’il propose une nouvelle couche, je lui demande quelle dépendance elle permettra d’éviter et comment le vérifier par un test. On peut alors discuter de son intérêt avant de modifier l’architecture.

Prisme fournit aussi un squelette d’application fonctionnel. Dès la première session, l’agent peut réutiliser les bibliothèques Python du monorepo géré avec uv et les composants React communs aux pages du site. On peut adapter ces choix techniques à chaque projet. L’important, c’est que la structure décrite dans la documentation existe déjà dans le code.

Pour l’interface, une [page dédiée](docs/architecture/web.md) décrit les règles de navigation, de présentation et de gestion de l’état. Quand le parcours de l’utilisateur change, je peux joindre un croquis ou une maquette à la spécification. L’agent sait ainsi ce qui doit changer à l’écran et ce qui doit rester cohérent d’une page à l’autre.

### Du guide de code aux skills

Le [guide de code](docs/CODE_GUIDE.md) fixe les pratiques de programmation communes à tout le dépôt. Dès que possible, j’automatise les vérifications. Je peux ainsi contrôler en local le typage strict en Python et les dépendances entre bibliothèques. [GitHub exécute](.github/workflows/ci.yml) les mêmes contrôles à chaque envoi de code.

Pour les tâches qui reviennent souvent, je décris la démarche dans une *skill*. Son fichier `SKILL.md` indique quand l’utiliser, quels documents consulter, quelles questions trancher et comment vérifier le résultat. L’agent retrouve ainsi la méthode de travail du projet au moment où il en a besoin.

Prisme contient [quatre skills](.agents/skills) pour préparer une évolution, créer une bibliothèque, modifier l’API et mener un audit. Je ne modifie que la fiche de référence dans `.agents/skills`. Je lance ensuite le [script de synchronisation](scripts/sync_skills.py) qui la recopie pour Claude Code. Un test vérifie que les deux versions restent identiques.

### À quoi servent les audits ?

Quand je relis le travail d’un agent, je me pose deux questions. A-t-il bien résolu le problème que je lui ai soumis ? Le projet reste-t-il cohérent et facile à faire évoluer au fil des modifications ?

![Une loupe révèle un lien rompu entre deux composants malgré les vérifications déjà cochées.](docs/illustrations/audit-des-dependances.webp)

Les tests automatiques apportent une partie de la réponse. Pour le reste, je m’appuie sur un [catalogue d’audits](docs/AUDITS.md) qui indique aux agents quels problèmes rechercher et comment les mettre en évidence.

**Après une modification**, je demande une vérification ciblée. Un agent qui a mal compris le besoin peut reproduire la même erreur dans le code et dans les tests. Je lui demande donc de repartir du besoin initial et d’établir le résultat attendu sans s’appuyer sur le code qu’il vient d’écrire. Il vérifie aussi les conséquences sur les composants qui en dépendent et, si nécessaire, sur les résultats déjà produits.

**À intervalles réguliers**, je demande un [audit de fond](docs/audits/transversal.md). L’agent examine un module ou le dépôt entier, y compris les fichiers qui n’ont pas changé récemment. En comparant les modules, on voit mieux les règles réécrites à plusieurs endroits, les couches devenues inutiles et les conventions qui ont divergé.

Si je sais ce que je cherche, je choisis un [contrôle spécialisé](docs/audits/catalogue.md). La fiche indique où regarder, comment vérifier le problème et dans quels cas ce qui paraît suspect est en fait justifié.

Une seule skill, [audit-change](.agents/skills/audit-change/SKILL.md), explique comment mener ces revues. L’agent ouvre les fiches dont il a besoin. Je peux ainsi enrichir la bibliothèque d’audits sans imposer sa lecture à chaque session.

### Se mettre à la place des utilisateurs et des contributeurs

Quand je ne sais pas quel défaut chercher, je me demande qui va devoir se servir de ce qu’on a développé et dans quelles conditions.

J’ai décrit [six personas](docs/audits/personas/README.md) dans des fiches Markdown. Chaque fiche présente un rôle, un problème à résoudre et les moyens disponibles. Je demande à l’agent de se mettre à la place du personnage, en tenant compte de ce qu’il sait déjà, du temps qu’il a et des informations auxquelles il a accès.

Selon la question, je choisis un ou plusieurs de ces rôles. Pour un bilan général, je demande à l’agent de les endosser tous les six, l’un après l’autre.

**Nora** vient de rejoindre l’équipe de développement. Elle maîtrise le langage et découvre le projet. Pour sa première revue de code, peut-elle suivre les grandes étapes du traitement et expliquer l’effet de la modification sans lire le détail de chaque fonction ?

**Gérard** développe depuis des années en C++ et en Java. Il doit utiliser une bibliothèque Python qu’il découvre. En lisant les signatures des fonctions et les types, peut-il savoir quelles données fournir, ce qu’il va recevoir et quelles erreurs prévoir ?

**Sophie** reprend un module six mois après son écriture. Elle doit modifier une règle sans pouvoir interroger l’auteur du code. Peut-elle trouver où intervenir et quels tests lancer pour s’assurer qu’elle n’a rien cassé ailleurs ?

**Patrick** est d’astreinte. À trois heures du matin, un traitement s’interrompt. Les journaux d’exécution lui permettent-ils de savoir ce qui a échoué, ce qui a déjà été enregistré et s’il peut relancer le traitement sans créer de doublons ?

**Paul** est architecte logiciel. Il examine une proposition de refonte et cherche l’architecture la plus lisible qui réponde au besoin. Le rôle de chaque composant est-il clair ? Peut-on suivre facilement le cheminement des données d’un composant à l’autre ?

**Alain** prépare la mise en production. Les premiers essais ont réussi, mais ils ne portaient que sur un petit échantillon de données. Les serveurs disponibles pourront-ils traiter la totalité des données dans le délai prévu sans manquer de mémoire ?

Ce qui m’intéresse, c’est de savoir où chacun risque de se retrouver bloqué. L’agent peut très bien découvrir en lisant le code qu’une relance est sans danger. Mais à trois heures du matin, quelle ligne du journal permet à Patrick de le savoir ?

Chacun de ces rôles peut être tenu par un humain ou par un agent. Un agent qui démarre une nouvelle session sans historique se retrouve d’ailleurs dans une situation très proche de celle de Nora.

C’est aussi pour ça que je tiens à garder le code lisible et bien organisé. Les humains qui le lisent encore y gagnent du temps. Les agents trouvent plus vite où intervenir et consomment moins de tokens pour comprendre le projet.

### Comment les constats rejoignent le TODO

Je veux savoir ce que l’agent a réellement vérifié. Si un contrôle ne trouve aucune des données attendues, la vérification reste incomplète. Pour chaque problème confirmé, l’agent précise où il se trouve, comment le reproduire et quelles en sont les conséquences. Il classe ensuite les constats par gravité.

Pour une vérification courante, un compte rendu suffit. Si je demande une **revue seule**, l’agent me remet ses conclusions sans modifier les fichiers du dépôt. Par défaut, un audit comprend aussi le suivi des corrections.

Je conserve alors le [rapport détaillé](docs/audits/rapport.md) en local pour comparer les résultats d’une passe à l’autre. Un défaut qu’on vient de découvrir peut être ancien. Pour parler de régression, je vérifie que le même contrôle réussissait auparavant dans des conditions comparables.

L’agent inscrit les corrections à faire dans les fiches de suivi reliées à `TODO.md`. Si plusieurs personas signalent le même problème, une seule tâche suffit. Elle indique où intervenir, quelle correction envisager et comment vérifier le résultat. Un autre agent peut la reprendre sans avoir accès au rapport local.

Une fois la correction vérifiée, je retire la tâche de la fiche. Quand toutes les tâches sont terminées, je retire la ligne correspondante de `TODO.md`. Les tests et les décisions d’architecture restent dans le dépôt. **La taille du TODO dépend ainsi du travail en cours, quelle que soit l’ancienneté du projet.**

### Ce que je garde d’une session à l’autre

Quand un problème revient, je me demande ce qui a manqué à l’agent pour l’éviter. Si je peux écrire un test, l’intégration continue le rejouera à chaque envoi de code. Si le diagnostic demande de comprendre le contexte, j’enrichis la fiche d’audit. Ce qu’un agent a appris au cours d’une session profite ainsi aux agents qui prennent la suite.

Je réserve la [mémoire personnelle de Claude Code et de Codex](docs/agents.md) à mes préférences de travail. Les décisions dont dépend le reste de l’équipe ont leur place dans le dépôt.

C’est à la session suivante que je juge si cette organisation fonctionne. Est-ce que je peux changer d’agent et reprendre le travail là où on s’était arrêté, sans avoir à raconter toute l’histoire du projet ?

[Prisme est disponible sur GitHub](https://github.com/thibaut-d/template) sous licence MIT. On peut en créer une copie avec **Use this template** et adapter le squelette de l’application aux besoins du projet.

## Lancer le projet

L’application de démonstration calcule une moyenne. Elle relie une interface React à une API FastAPI et à une bibliothèque Python. Le démarrage local fonctionne sans compte, sans base de données et sans cluster.

Installez [uv](https://docs.astral.sh/uv/getting-started/installation/) et [Node.js 24](https://nodejs.org/). Les commandes suivantes s’exécutent à la racine. uv gère Python 3.13.

```sh
uv sync --locked --all-packages
npm --prefix apps/web ci
uv run uvicorn prisme_api.main:app --reload
```

Dans un autre terminal, lancez le site.

```sh
npm --prefix apps/web run dev
```

Ouvrez [l’accueil](http://localhost:5173/) à l’adresse indiquée par Vite, puis **Exemple**. Saisissez `1 2 4,5` et cliquez sur **Calculer**. Le résultat attendu est **2,5 pour 3 valeurs**. La [spécification de la moyenne](docs/specs/moyenne.md) relie chaque comportement attendu à son test. Le [guide intégré](http://localhost:5173/documentation) et la [console FastAPI](http://127.0.0.1:8000/api/docs) sont disponibles localement.

Pour une première utilisation de la bibliothèque minimale, exécutez `uv run python -c "from prisme_hello import greet; print(greet())"`.

## Adapter le modèle

Commencez par la [fiche d’adaptation](todo/adapter.md). Dans votre copie, remplacez la présentation et l’article par le mode d’emploi de votre projet. Conservez les liens utiles aux agents et ajustez les consignes aux outils que vous utilisez.

| Objectif | Point de départ |
| --- | --- |
| Changer le nom, les textes ou la présentation | [Accueil](apps/web/src/Home.tsx), [thème Material](apps/web/src/theme.tsx), [navigation](apps/web/src/Layout.tsx), [documentation du site](apps/web/src/Documentation.tsx) |
| Remplacer le calcul ou créer un package | [Exemple minimal](packages/hello/), [science](packages/science/), [guide uv](docs/architecture/python.md) |
| Faire évoluer l’API ou passer à Go ou Rust | [Contrat HTTP](docs/architecture/http.md) |
| Comprendre les dépendances et la gestion d’état | [Architecture](ARCHITECTURE.md) |
| Adapter les méthodes de travail | [Consignes communes](AGENTS.md), [maintenance des skills](docs/agents.md), [guide de code](docs/CODE_GUIDE.md), [audits](docs/AUDITS.md) |

## Vérifier

Choisissez les [contrôles ciblés](docs/AUDITS.md) en fonction du changement. Pour une livraison de code, exécutez la suite complète à la racine du dépôt.

```sh
uv run --locked python scripts/check.py
```

La commande vérifie le verrou, le style, le typage strict, les tests exécutés par paquet, les imports en environnement isolé, la documentation, les compétences, le schéma OpenAPI, les types du client et la compilation web. La [CI](.github/workflows/ci.yml) rejoue ces contrôles sur Linux.

Pour vérifier la compatibilité d’un serveur déjà lancé sur le port 8000, rejouez les [requêtes du client](docs/architecture/http.md) contre ce serveur.

```sh
uv run --locked pytest apps/api/tests/test_api.py --prisme-url=http://127.0.0.1:8000
```

## Essayer Kubernetes

Avec Docker, k3d et kubectl, `uv run python scripts/local.py up` construit et teste les deux images sur K3s. Ouvrez [Prisme sur le port 8080](http://127.0.0.1:8080/). La commande `uv run python scripts/local.py down` supprime le cluster de ce dossier. Consultez le [guide de déploiement](docs/architecture/deploiement.md) pour les prérequis, les ports et les limites.

## Licence

Prisme est distribué sous [licence MIT](LICENSE).
