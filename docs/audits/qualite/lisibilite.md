# Lisibilité du code

Partir d’une opération publique et de son appelant. Les commandes Ruff ciblent Python. Examiner séparément les autres langages et remonter à la source des fichiers générés.

## TAILLE

**La fonction a-t-elle plusieurs raisons de changer ?** Repérer les fonctions qui comportent beaucoup d’instructions avec `uv run --locked ruff check --select PLR0915 packages apps/api`. Examiner aussi les fichiers volumineux et les fonctions courtes qui mélangent calcul, accès aux données et écriture. Citer deux responsabilités et la modification qui obligerait à les tester ensemble. Une longue séquence d’appels bien nommés peut rester lisible.

## BRANCHES

Repérer les chemins complexes avec `uv run --locked ruff check --select C901,PLR0912 packages apps/api`. Relever les options qui changent le comportement, les conditions imbriquées et les sorties anticipées. Construire une table des combinaisons admises. Rejouer deux cas voisins qui devraient suivre des branches différentes. Vérifier si une validation en amont exclut déjà le cas suspect.

## NOMS

À la lecture de la signature seule, déduire le sens des paramètres, des booléens et du résultat. Comparer à deux usages ou au contrat public. Citer l’ambiguïté qui fait confondre deux rôles, unités ou états. Accepter les abréviations établies dans le domaine.

## CONSTANTES

Remonter d’un seuil, d’un code d’état ou d’un chemin codé en dur à la règle ou à la configuration qui le fixe. Vérifier l’unité et rejouer les valeurs de part et d’autre de la limite, borne comprise. Deux nombres égaux peuvent relever de règles indépendantes.

## COMMENTAIRES

Comparer les promesses des commentaires et des docstrings aux appels réels. Chercher les préconditions manquantes et les justifications périmées. Citer le passage trompeur et le cas qui le contredit. Pour une règle peu évidente, vérifier si le contrat ou un test proche explique déjà sa raison.
