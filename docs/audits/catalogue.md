# Contrôles spécialisés

Chaque lien ouvre la procédure d’un contrôle. Choisir une question et un périmètre, puis suivre les [règles de preuve](../AUDITS.md) communes. Lire aussi le préambule de la fiche pour connaître les commandes et les prérequis. Un signal trouvé par recherche textuelle demande encore une vérification dans le code ou à l’exécution.

## Comprendre et modifier le code

| Je veux examiner… | Contrôles indépendants |
| --- | --- |
| La lisibilité d’une fonction | [Taille et responsabilités](qualite/lisibilite.md#taille) · [Branches et options](qualite/lisibilite.md#branches) · [Noms](qualite/lisibilite.md#noms) · [Constantes](qualite/lisibilite.md#constantes) · [Commentaires](qualite/lisibilite.md#commentaires) |
| Ce qui reste après une réécriture | [Code mort](qualite/code-inutile.md#mort) · [Travail inachevé](qualite/code-inutile.md#stubs) · [Utilité](qualite/code-inutile.md#utilite) |
| La prise en main d’un module | [Cohérence entre modules](qualite/coherence.md#structure) · [Lecture du traitement](qualite/coherence.md#parcours) · [Prise en main](qualite/coherence.md#accueil) |
| La portée d’une modification | [Effets de bord](qualite/couplage.md#effets) · [Cycles](qualite/couplage.md#cycles) · [Imports de typage](qualite/couplage.md#typage-imports) · [Modification sûre](qualite/couplage.md#modification) |
| Les abstractions accumulées | [Couches](qualite/abstractions.md#couches) · [Adaptateurs](qualite/abstractions.md#adaptateurs) · [Enveloppes](qualite/abstractions.md#enveloppes) · [Fonctions auxiliaires](qualite/abstractions.md#auxiliaires) |

## Détecter les défauts de fiabilité

| Je veux examiner… | Contrôles indépendants |
| --- | --- |
| Un échec difficile à expliquer | [Erreurs silencieuses](fiabilite/erreurs.md#silence) · [Replis](fiabilite/erreurs.md#repli) · [Valeurs par défaut](fiabilite/erreurs.md#defauts) · [Journaux](fiabilite/erreurs.md#journaux) |
| Une transformation de données | [Entrées](fiabilite/donnees.md#entrees) · [Données absentes](fiabilite/donnees.md#absences) · [Normalisation](fiabilite/donnees.md#normalisation) · [Formats](fiabilite/donnees.md#formats) · [Partitions](fiabilite/donnees.md#partitions) · [Sorties](fiabilite/donnees.md#sorties) |
| Une hausse du coût de traitement | [Volume](fiabilite/ressources.md#volume) · [Mémoire](fiabilite/ressources.md#memoire) · [Lectures](fiabilite/ressources.md#lectures) · [Fichiers](fiabilite/ressources.md#fichiers) |
| Les garanties de typage | [Annotations](fiabilite/typage.md#annotations) · [Dérogations](fiabilite/typage.md#derogations) · [Pydantic](fiabilite/typage.md#pydantic) · [Échanges](fiabilite/typage.md#echanges) |
| La valeur de la suite de tests | [Collecte](fiabilite/tests.md#collecte) · [Assertions](fiabilite/tests.md#assertions) · [Isolation](fiabilite/tests.md#isolation) · [Régressions](fiabilite/tests.md#regressions) |

## Vérifier un parcours complet

| Zone | Fiche à ouvrir |
| --- | --- |
| Calcul, unités, arrondis, aléatoire et résultats conservés | [Science](science.md) |
| Échanges entre composants et compatibilité avec les clients déployés | [Contrats](contrats.md) |
| Navigation, composants Material UI, saisie, accessibilité et requêtes concurrentes | [Interface](interface.md) |
| Secrets, dépendances, images et droits de diffusion | [Publication](publication.md) |

Pour explorer un défaut dont on ignore encore la nature, commencer par les [personas](personas/README.md) ou la [revue transversale](transversal.md). Pour ajouter un risque propre au projet, décrire son déclencheur, une manière de le reproduire, un cas légitime à écarter et la preuve attendue. Relier la fiche ici et, si nécessaire, dans la [cadence](../AUDITS.md).
