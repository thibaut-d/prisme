# Revue scientifique

**Périmètre** · Modèle d’entrée, calcul, unités et voie de restitution. Repérer le propriétaire avec `uv run pytest tests/test_workspace.py -s`. Utiliser des données synthétiques.

1. Refaire un cas à la main ou avec une référence indépendante. Pour la [moyenne](../../packages/science/tests/test_mean.py), le calcul de référence passe par des fractions exactes des flottants saisis. Une tolérance relative de 10⁻¹⁴ laisse une marge à l’arrondi. Le zéro attendu doit rester nul dans ces tests.
2. Essayer une valeur seule, des signes opposés, des amplitudes très différentes, la borne de taille et son dépassement. Une moyenne de `2e-24` et `4e-24` doit rester proche de `3e-24`. Un arrondi absolu à quinze décimales la ramènerait à zéro. Vérifier séparément le rejet des valeurs non finies.
3. Rechercher une erreur plausible qui passerait malgré les tests. Par exemple, remplacer temporairement la sommation compensée par une addition naïve dans une copie isolée et vérifier la perte d’une petite valeur entre deux grandes.
4. Si la volumétrie évolue, mesurer temps et pic mémoire sur le même jeu avant et après. Documenter la taille, le matériel et la marge acceptée. Une mesure sur une seule série courte ne valide pas la montée en charge.

## Selon le traitement

- **Paramètres configurables** — Exercer au moins un cas avec les valeurs livrées. Vérifier un effet attendu par une référence indépendante de la configuration, y compris le nombre d’observations traitées.
- **Calcul parallèle ou aléatoire** — Mesurer la variabilité avant de comparer deux versions. Si l’ordre est censé être indifférent, permuter les entrées. Une graine fixe aide au diagnostic mais peut masquer une dépendance à l’ordre.
- **Résultats persistés** — Relire les sorties avec le consommateur réel. Pour des partitions, réunir un lot peuplé et un autre sans valeur facultative. Après correction, examiner aussi les résultats antérieurs encore utilisés.
