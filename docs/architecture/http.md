# Contrat HTTP

[FastAPI](../../apps/api/src/prisme_api/main.py) expose les modèles de [science](../../packages/science/src/prisme_science/_mean.py). Le navigateur utilise [openapi-fetch](../../apps/web/src/api/mean.ts) avec des [types générés](../../apps/web/src/api/schema.d.ts). L’API interactive est sous `/api/docs`.

| Requête | Résultat attendu |
| --- | --- |
| `GET /api/health` | 200 et `{"status":"ok"}` |
| `POST /api/mean` avec `{"values":[1,2,4.5]}` | 200 et `{"count":3,"mean":2.5}` |
| Tableau vide, booléen, texte, valeur hors plage ou champ supplémentaire | 422 et une liste `detail` contenant le chemin, le type et le message d’erreur |
| `POST /api/mean` avec `{"values":[1,1e-400]}` | 422 avec `type` égal à `precision_loss` et `loc` égal à `["body","values",1]` |

La taille maximale de la série est de 1 000 mesures. Chaque valeur doit être finie et comprise entre −10¹⁰⁰ et 10¹⁰⁰. Ces bornes évitent un dépassement de capacité lors de la somme. Limiter aussi la taille des corps HTTP et la fréquence des appels avant une exposition publique.

## Précision des mesures

Après validation du lot par FastAPI et Pydantic, l’API relit les nombres du corps JSON. Elle compare chaque valeur décimale reçue à l’écriture décimale courte du flottant validé avec `Decimal(token) == Decimal(str(value))`. Ainsi, `0.10` et `0.1` sont équivalents. Le calcul et son résultat restent en double précision, avec les arrondis propres à ce format.

Certaines requêtes auparavant acceptées renvoient désormais 422. Par exemple, `1e-400` deviendrait zéro et `9007199254740993` deviendrait `9007199254740992`. L’API refuse le lot entier et indique l’indice de la première mesure concernée, à partir de zéro, sans recopier la mesure. Le client peut alors demander une correction à la source.

Le serveur ne peut contrôler que le JSON reçu. Si un client a déjà arrondi un nombre avant l’envoi, sa valeur d’origine est perdue. Le [formulaire](../../apps/web/src/Example.tsx) vérifie donc aussi la conversion du texte en `number`. Il indique la position de la mesure à partir de 1 et bloque l’envoi si la conversion change sa valeur décimale.

## Rejouer les échanges de la version 0.1.0

Les [cas HTTP](../../apps/api/tests/test_api.py) fixent les attentes des clients indépendamment des modèles Python et des types générés. Ils vérifient les statuts, les champs, les bornes, la précision du calcul et la confidentialité des erreurs. Par défaut, pytest appelle l’application FastAPI en mémoire.

```sh
uv run --locked pytest apps/api/tests/test_api.py
```

Pour vérifier un serveur déjà démarré, indiquer son adresse dans la même commande. Utiliser le port du serveur local ou celui du proxy à vérifier.

```sh
uv run --locked pytest apps/api/tests/test_api.py --prisme-url=http://127.0.0.1:8000
```

La [configuration de test](../../apps/api/tests/conftest.py) accepte uniquement `http://127.0.0.1:<port>`, ignore les proxys d’environnement et ne suit aucune redirection. Si le serveur choisi est arrêté, le test échoue.

## Modifier le contrat

Changer le modèle ou le point d’entrée puis exécuter ces commandes. Vérifier le diff du [schéma](../../contracts/openapi.json), les bornes, les champs obligatoires, les erreurs et les consommateurs.

```sh
uv run python scripts/openapi.py
npm --prefix apps/web run generate:api
uv run --locked python scripts/check.py
```

Le [contrôle OpenAPI](../../tests/test_contract.py) détecte un schéma obsolète et protège les identifiants `health` et `computeMean`. Conserver les cas HTTP des clients encore pris en charge lors de la régénération. Pour une rupture, prévoir une période de transition ou versionner le point d’entrée. Documenter quel client a migré avant de retirer ses cas.

## Passer à un serveur Go ou Rust

1. Rejouer les mêmes cas HTTP contre le serveur actuel puis le candidat avec `--prisme-url`. Comparer les résultats avant la bascule.
2. Choisir un propriétaire unique du schéma. Avec une approche par contrat, conserver le JSON comme source et générer les modèles du serveur, par exemple avec oapi-codegen en Go. En Rust, utiliser par exemple Axum et Serde, vérifier explicitement les bornes et les champs inconnus.
3. Garder le calcul en Python si ses bibliothèques le justifient. Une commande de traitement par lots convient à un besoin asynchrone. Un service interne demande de définir délais, indisponibilité et observabilité. Pour un calcul simple, un portage validé contre la référence peut suffire.
4. Comparer les tests des deux serveurs, remplacer l’image derrière le même Service et adapter la génération en CI. Retirer le serveur initial et ses déclarations uv quand il ne reste plus de consommateur. Conserver les types React générés et le test réel à travers le proxy.
