# Couplage et sécurité des modifications

Choisir un composant, son interface publique et les composants qui l’utilisent. Comparer les relations observées aux [limites d’import](../../architecture/python.md). Pour chaque dépendance inattendue, citer les deux extrémités.

## EFFETS

Relever les mutations d’arguments, les caches partagés, les accès à l’horloge et les écritures implicites. Dans un test isolé, jouer deux appels dans les deux ordres, puis dans des processus séparés. Comparer les entrées avant et après, les sorties et les effets observables. Vérifier si le contrat prévoit cette mutation ou ce partage.

## CYCLES

Lancer `uv run --locked pytest tests/test_workspace.py -s` et rapprocher les membres affichés du verrou uv. Ce test contrôle le graphe des distributions. Chercher aussi les cycles internes, les imports relatifs et les chargements dynamiques. Décrire le trajet complet de retour au module initial. Importer les deux points d’entrée dans chaque ordre depuis deux processus neufs pour vérifier l’incidence à l’exécution.

## TYPAGE-IMPORTS

Repérer les imports conditionnels avec `git grep -n -w TYPE_CHECKING -- '*.py'`. Suivre chaque nom jusqu’à ses usages. Lancer `uv run --locked mypy` puis exercer le consommateur réel, notamment la génération du schéma si le modèle résout ses annotations à l’exécution. Conserver les imports réservés au typage quand aucune résolution dynamique n’est requise. Citer le symbole introuvable ou le cycle masqué.

## MODIFICATION

**Une modification locale peut-elle casser un usage distant ?** Sur un changement réel ou envisagé, lister les consommateurs prévisibles depuis l’API publique. Chercher ensuite le nom dans les configurations, les registres et les scripts. Vérifier également l’héritage et les fichiers générés. Relever les dépendances cachées par une convention de nommage ou une logique dispersée.

Pour remonter une chaîne d’appels, suivre les symboles avec `git grep` ou consulter [CodeGraph](../../agents.md#codegraph) si un index à jour est disponible. Recouper les chemins obtenus avec la liste initiale. Vérifier les écarts dans les sources avant de conclure.

Pour chaque usage oublié, retrouver le test qui le protège ou décrire l’appel qui échouerait. Distinguer une convention documentée et contrôlée d’un lien que l’agent ne peut découvrir qu’en explorant les sources.
