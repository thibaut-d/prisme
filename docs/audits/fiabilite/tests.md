# Fiabilité des tests

Partir des comportements promis et des modules attendus. Relever les tests sélectionnés, leurs résultats et les cas ignorés.

```sh
uv run --locked python -m pytest -p scripts.member_tests -ra --durations=10
npm --prefix apps/web test '--' --reporter=verbose
```

## COLLECTE

Comparer les membres du verrou uv et les tests transversaux au [décompte par suite](../../../scripts/member_tests.py). Côté web, confronter les fichiers de test aux suites exécutées. Examiner les filtres, exclusions, tests ignorés et échecs attendus. Un module peut exécuter des tests sans jamais exercer sa fonction principale. Relier chaque comportement retenu à un test effectivement lancé.

## ASSERTIONS

Vérifier que le résultat attendu vient de la spécification ou d’une référence indépendante. Chercher une simulation qui court-circuite la logique testée ou un test d’erreur qui accepte toute exception. Dans une copie temporaire, introduire une erreur ciblée et vérifier que le test échoue pour la raison prévue. Rejouer sur la version intacte.

## ISOLATION

Relancer un test suspect seul, puis avec son voisin dans les deux ordres. Utiliser des dossiers temporaires distincts. Relever les dépendances à l’horloge, au réseau, à la graine et aux états partagés. Comparer les durées sur la même machine. Une relance réussie laisse l’échec initial à expliquer.

## REGRESSIONS

Rejouer le même cas avec les mêmes entrées sur la version de référence et sur la version revue. Vérifier séparément le parcours nominal et le rejet attendu. Noter les révisions, la sélection, la différence observée et le premier test qui la détecte. Si l’ancienne version échoue à l’installation, signaler la comparaison incomplète. Une régression suppose un comportement auparavant correct.
