# Code mort, travaux inachevés et utilité

Recenser les fonctions, classes et modules du périmètre, y compris les anciens points d’entrée. Pour chaque candidat, distinguer un usage confirmé, une absence d’usage démontrée sur le périmètre et un usage encore inconnu.

## MORT

Lancer `uv run --locked ruff check --select F401,F841 packages apps/api`. Chercher aussi les blocs commentés, les fichiers orphelins et les anciens chemins d’import. Remplacer `NOM` par le symbole puis par le nom du module dans `git grep -n -F -e 'NOM'`. Remonter des références jusqu’à un appel réel.

Contrôler les réexportations publiques, les décorateurs, les greffons, les scripts et les clients externes. Une recherche vide laisse ces usages possibles. Citer le dernier appel supprimé ou la condition qui rend une branche inaccessible. Laisser le code en place pendant la revue.

## STUBS

Chercher les marqueurs de travail inachevé dans les fichiers suivis par Git. Examiner aussi les retours vides ou constants sur les chemins annoncés comme disponibles.

```sh
git grep -nE 'NotImplementedError|TODO|FIXME|HACK|^[[:space:]]*pass([[:space:]#]|$)' -- packages apps
```

Rejouer une entrée valide exigeant un résultat réel et, si le contrat le prévoit, une entrée pour laquelle le vide est admis. Écarter les méthodes abstraites et les doublures de test. Pour chaque cas inachevé, vérifier si une tâche couvre déjà le comportement manquant.

## UTILITE

**Que perdrait l’appelant sans cette opération ?** Décrire le besoin, le résultat, les effets de bord et les cas rares pris en charge. Pour une fonction de secours, vérifier le cas qui l’active avec des données synthétiques. Pour une transformation, comparer entrée et sortie sur un cas où elle devrait changer le résultat.

Consigner la garantie observée ou la logique déjà assurée ailleurs. Une fonction rarement exécutée peut protéger un contrat essentiel. Si son rôle reste inconnu, indiquer l’usage ou le test à rechercher avant toute décision de retrait.
