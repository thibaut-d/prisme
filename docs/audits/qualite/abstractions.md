# Couches et abstractions après refactorisation

Sur une branche, remplacer `BASE` par la référence de départ dans `git diff --find-renames BASE...HEAD -- packages apps`. Examiner séparément le travail local avec `git diff HEAD` et `git status --short`. Pour un audit transversal, partir des appels publics existants. Suivre le même parcours jusqu’au code qui applique la règle.

## COUCHES

Repérer les versions parallèles d’une fonction, les sélecteurs entre ancien et nouveau chemin et les corrections répétées chez les appelants. Identifier le propriétaire de la règle et la dépendance qu’évite chaque couche. Rejouer un même cas limite sur les chemins concurrents. Vérifier la période de compatibilité prévue avant de conclure à un doublon.

## ADAPTATEURS

Suivre une donnée à travers les conversions. À chaque étape, relever ce qui change dans les types, les unités, les erreurs ou le cycle de vie des ressources. Comparer un succès et un rejet côté source puis côté consommateur. Une délégation courte peut isoler une dépendance externe. Citer les conversions redondantes ou la première perte d’information.

## ENVELOPPES

Comparer les classes dérivées et les objets qui délèguent leurs méthodes avec la classe d’origine. Vérifier champs, validations, sérialisation et identité de type attendue par les clients. Comparer leurs sorties et erreurs sur les mêmes entrées. Contrôler aussi les schémas publics et les usages de l’ancien nom avant de signaler une enveloppe sans rôle propre.

## AUXILIAIRES

Après une extraction, lire ensemble la fonction déplacée et son ancien appelant. Rechercher les imports oubliés, les annotations devenues impossibles à résoudre, les blocs `TYPE_CHECKING` vides et les attributs implicites requis par les classes auxiliaires. Lancer `uv run --locked ruff check --select F401,F821 packages apps/api` puis exécuter le test de l’appelant seul.

Exercer une branche rare et vérifier qu’elle respecte encore le contrat de la classe d’origine. Si le test passe uniquement après un autre import, consigner les deux ordres et le nom manquant.
