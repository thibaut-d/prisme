# Volume, mémoire et entrées-sorties

Définir le volume cible, les limites du déploiement et le budget de temps. Localiser les accumulations et accès répétés dans les sources suivies par Git.

```sh
git grep -nE 'list\(|\.append\(|\.extend\(|cache|pool|read_|write_|fetch\(' -- packages apps scripts
```

## VOLUME

Chronométrer plusieurs passages sur un lot synthétique puis sur un lot deux fois plus grand, dans les limites admises. Fixer la machine, le nombre de tâches parallèles et les paramètres. Comparer les médianes et compter les opérations dominantes. Si le coût quadruple, chercher un parcours complet répété pour chaque élément. Vérifier la borne réelle avant de qualifier le risque.

## MEMOIRE

Mesurer le pic de mémoire du processus et de ses enfants sur des lots successifs. Comparer un seul traitement et le parallélisme prévu à la limite du conteneur. Vérifier où un flux devient une liste, combien de copies coexistent et quand les caches libèrent leurs entrées. Distinguer une montée initiale suivie d’un plateau d’une croissance à chaque lot.

## LECTURES

Compter les appels, les octets lus et les requêtes par lot avec un lecteur instrumenté ou un serveur local simulé. Comparer un premier passage et une répétition à cache chaud. Repérer les relectures complètes pour un sous-ensemble de colonnes ou de lignes. Vérifier que la réduction proposée conserve les résultats et leur fraîcheur.

## FICHIERS

Inventorier dans un dossier temporaire les fichiers créés, leur taille, leur nombre de lignes et leurs lecteurs. Rejouer le même lot et interrompre un essai. Relever les doublons, les fichiers abandonnés et le coût de réouverture. Avant de proposer un regroupement, vérifier les besoins de reprise, d’accès indépendant et de conservation.
