# Revue transversale

Examiner un module, une application ou le dépôt entier, même quand aucun fichier n’a changé. Si la demande précise les points de vue, appliquer uniquement les [contrôles spécialisés](catalogue.md) ou les [personas](personas/README.md) demandés.

## Délimiter la passe

Relever la révision avec `git rev-parse HEAD`, les changements locaux avec `git status --short` et les sources suivies avec `git ls-files` sur la zone. Inclure les nouveaux fichiers pertinents signalés par Git. Repérer les composants attendus dans [l’architecture](../../ARCHITECTURE.md), les manifests et les contrats. Rechercher aussi les fichiers sans propriétaire et les consommateurs situés hors de la zone.

Nommer les zones incluses, les exclusions justifiées et les zones impossibles à contrôler. Si le volume impose un échantillon, indiquer sa composition et les zones à examiner lors de la prochaine passe. Les conclusions restent limitées à l’échantillon.

## Croiser les points de vue

Pour une passe générale, suivre un parcours représentatif de bout en bout, y compris un échec. Confronter les constats aux six [personas](personas/README.md) et ouvrir les contrôles utiles à mesure que le risque se précise. Une même lecture du code ou une même exécution peut servir à plusieurs questions.

| Question | Où approfondir |
| --- | --- |
| Les producteurs et les consommateurs partagent-ils les mêmes attentes, y compris en cas de rejet ? | [Contrats](contrats.md), [typage](fiabilite/typage.md) et [données](fiabilite/donnees.md) |
| Peut-on détecter et expliquer un échec avec les réglages livrés ? | [Erreurs et journaux](fiabilite/erreurs.md), [publication](publication.md) |
| Le résultat reste-t-il juste aux bornes, après conversion et à la relecture ? | [Science](science.md), [interface](interface.md) |
| Que se passe-t-il quand le volume ou le nombre de fichiers augmente ? | [Ressources](fiabilite/ressources.md) |
| Peut-on comprendre et modifier le traitement sans multiplier les dépendances ? | [Lisibilité](qualite/lisibilite.md), [cohérence](qualite/coherence.md), [couplage](qualite/couplage.md) |
| Les évolutions ont-elles laissé des couches ou des chemins concurrents ? Les tests couvrent-ils encore le chemin utilisé ? | [Abstractions](qualite/abstractions.md), [code inutile](qualite/code-inutile.md), [tests](fiabilite/tests.md) |

Pour une **revue complète**, inventorier chaque contrôle du [catalogue](catalogue.md) et les six personas. Consigner ce qui a été fait, ce qui ne s’applique pas et pourquoi, ainsi que tout contrôle restant. Inclure les vérifications de [livraison](../AUDITS.md) si c’est l’objectif. Un contrôle applicable laissé de côté rend la passe incomplète.

## Conclure ensemble

Regrouper les observations issues d’une même cause dans un [rapport unique](rapport.md). Préciser les chemins touchés, les effets pour les utilisateurs et l’ordre des corrections. Une difficulté de lecture se justifie par les étapes précises nécessaires pour comprendre la règle. Une préférence de style sans effet démontré reste une suggestion.
