# Revue scientifique

**Périmètre** · Modèle d’entrée, calcul, unités et voie de restitution. Repérer le propriétaire avec `uv run pytest tests/test_workspace.py -s`. Utiliser des données synthétiques.

1. Refaire un cas à la main ou avec une référence indépendante. Pour la [moyenne](../../packages/science/tests/test_mean.py), le calcul de référence passe par des fractions exactes des flottants saisis. Une tolérance relative de 10⁻¹⁴ laisse une marge à l’arrondi. Le zéro attendu doit rester nul dans ces tests.
2. Essayer une valeur seule, des signes opposés, des amplitudes très différentes, la borne de taille et son dépassement. Une moyenne de `2e-24` et `4e-24` doit rester proche de `3e-24`. Un arrondi absolu à quinze décimales la ramènerait à zéro. Vérifier séparément le rejet des valeurs non finies.
3. Vérifier les invariants indépendamment de la tolérance. Pour une série constante, la moyenne doit être identique à la valeur répétée, y compris à chaque borne. Réutiliser cette moyenne comme entrée du calcul.
4. Si la volumétrie évolue, mesurer temps et pic mémoire sur le même jeu avant et après. Documenter la taille, le matériel et la marge acceptée. Une mesure sur une seule série courte ne valide pas la montée en charge.

## Vérifier la précision à l’entrée HTTP

Rejouer les [tests du contrat](../../apps/api/tests/test_api.py) avec des nombres écrits directement dans le corps JSON. Construire la requête avec un flottant Python transformerait déjà `1e-400` en zéro et masquerait le défaut.

```sh
uv run --locked pytest apps/api/tests/test_api.py -k "precision_loss or decimal_round_trip"
```

- Vérifier que `0e-400`, `0.10`, `5e-324` et `9007199254740992` sont acceptés et qu’une série d’une seule mesure restitue sa valeur.
- Vérifier que `1e-400`, `-1e-400`, `9007199254740993` et `1.0000000000000001` entraînent un refus du lot. Exiger un statut 422, le type `precision_loss` et l’indice de la première perte dans `loc`, sans copie des mesures.
- Pour un serveur ou un proxy, [rejouer ces cas en HTTP](../architecture/http.md) avec `--prisme-url`.
- Contrôler aussi les deux conversions du [formulaire](interface.md) avec `npm --prefix apps/web test`. Vérifier qu’aucune requête ne part en cas de perte à la saisie et qu’une moyenne recopiée fournit une seule mesure de même valeur.

## Selon le traitement

- **Paramètres configurables** — Exercer au moins un cas avec les valeurs livrées. Vérifier un effet attendu par une référence indépendante de la configuration, y compris le nombre d’observations traitées.
- **Calcul parallèle ou aléatoire** — Mesurer la variabilité avant de comparer deux versions. Si l’ordre est censé être indifférent, permuter les entrées. Une graine fixe aide au diagnostic mais peut masquer une dépendance à l’ordre.
- **Résultats persistés** — Relire les sorties avec le consommateur réel. Pour des partitions, réunir un lot peuplé et un autre sans valeur facultative. Après correction, examiner aussi les résultats antérieurs encore utilisés.
