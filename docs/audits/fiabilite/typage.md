# Typage et contrats entre modules

Identifier le module qui définit les données et un consommateur réel. Contrôler les racines analysées dans la [configuration Python](../../../pyproject.toml) et les [membres du projet](../../architecture/python.md).

```sh
uv run --locked mypy
npm --prefix apps/web run typecheck
git grep -nE 'Any|type: ignore|cast\(|BaseModel|model_construct|model_dump|@ts-| as any' -- packages apps scripts tests
```

## ANNOTATIONS

Lire les signatures publiques, les fonctions asynchrones et leurs tests. Vérifier paramètres, retours, contenu des collections et possibilité d’absence. Suivre une valeur jusqu’à son premier usage. Si le type autorise un cas que le consommateur ne traite pas, montrer l’appel qui échoue et celui qui doit rester valide.

## DEROGATIONS

Pour chaque dérogation du périmètre, retrouver sa justification et sa portée. Vérifier aussi les fichiers exclus. Dans une copie temporaire, lever la dérogation et relever le diagnostic. Distinguer une erreur de type masquée d’une limite documentée de la bibliothèque utilisée. Tester une valeur invalide au point où le programme prétend connaître son type.

## PYDANTIC

Repérer les structures stables qui traversent un module sous forme de dictionnaires. Vérifier où le modèle Pydantic valide les champs requis, les clés inconnues, les conversions et les bornes. Rejouer un cas valide puis un champ absent ou mal typé. Réserver cette exigence aux contrats structurés. Une primitive interne ou une table à clés dynamiques peut suffire.

## ECHANGES

Comparer le modèle, sa sérialisation et ce que le lecteur utilise. Rechercher une reconstruction manuelle qui perd un champ ou change son nom. Tester un aller-retour avec un champ facultatif présent puis absent. Pour un échange HTTP, compléter par la [revue des contrats](../contrats.md). Consigner le premier écart entre la valeur produite et la valeur lue.
