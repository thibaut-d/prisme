# Guide de code

## À chaque frontière

- Placer la règle dans le composant qui connaît sa raison. Corriger sa source et tester le chemin d’appel réel. Supprimer l’ancienne implémentation quand la compatibilité le permet.
- Décrire les entrées, sorties et erreurs stables avec des modèles Pydantic. Définir les bornes, la politique de champs inconnus et les conversions admises. Utiliser des primitives typées pour les valeurs internes simples.
- Préférer une erreur qui indique l’action possible. Ne jamais substituer une valeur plausible à un calcul impossible. Les messages et journaux doivent rester utiles sans recopier les données reçues.

## Python et science

Annoter les signatures et les retours, y compris les tests. Éviter les contournements globaux de mypy. Une exclusion ponctuelle demande le diagnostic précis et sa justification. Garder les appels réseau, l’horloge et les fichiers hors du cœur de calcul. Préserver une API publique minimale par [membre uv](architecture/python.md).

Pour un résultat numérique, préciser unité, domaine, ordre de grandeur et précision attendue. Comparer à une référence indépendante. Tester les bornes, les valeurs non finies et les cas dégénérés. Pour une méthode aléatoire, injecter le générateur et fixer la graine du test. Pour une optimisation, relever temps et mémoire avant et après sur la même entrée synthétique.

Distinguer la précision des entrées de celle du calcul. Si une conversion peut altérer une mesure, définir les arrondis acceptables dans le contrat et contrôler la valeur là où son écriture originale est encore disponible. Pour la [moyenne HTTP](architecture/http.md), comparer la valeur décimale reçue à celle que restitue le flottant avant de lancer le calcul. Envoyer du JSON brut dans les [tests de régression](audits/science.md) pour éviter un arrondi par le client de test.

## TypeScript et interface

TypeScript strict et accès aux index vérifiés. Dériver les échanges du contrat généré. Valider à l’exécution toute donnée non fiable qui pilote une décision. Utiliser `unknown` et un test de type lors d’une intégration incertaine. Éviter les assertions qui dissimulent une absence possible.

Pour une mesure saisie en texte, vérifier ce que la conversion en `number` conserve avant l’envoi. Signaler la position d’une valeur refusée. Si un résultat peut être repris comme entrée, tester le copier-coller avec les séparateurs et la précision de l’affichage réel.

Rendre visibles le chargement, l’absence de données, l’échec et la reprise. Un formulaire associe erreur et libellé au champ. Vérifier le clavier, les deux palettes et une petite largeur. [Règles de gestion d’état](architecture/web.md).

## Relecture

Une modification doit expliquer la règle métier, avoir une vérification susceptible d’échouer avant la correction et laisser un seul chemin de référence. Une extraction améliore la compréhension si elle nomme une responsabilité ou isole une dépendance. Pour choisir les contrôles utiles, consulter [les audits](AUDITS.md).

Après une refactorisation, revoir aussi les [abstractions](audits/qualite/abstractions.md) et le [code devenu inutile](audits/qualite/code-inutile.md) autour du changement. Si un défaut se répète, ajouter un test de régression quand la règle est automatisable. Pour une décision qui dépend du contexte, compléter la [fiche spécialisée](audits/catalogue.md) avec le signal, le cas légitime à écarter et la preuve à recueillir.
