# Calculer une moyenne

**Comportement livré dans l’exemple**

Une personne saisit une courte série de mesures exprimées dans la même unité pour connaître sa moyenne. Le calcul ne stocke aucune série et ne convertit aucune unité.

| Action | Résultat attendu | Preuve |
| --- | --- | --- |
| Saisir `1 2 4,5` puis calculer | La vue affiche 2,5 et trois valeurs | [Test HTTP](../../apps/api/tests/test_api.py) et essai réel du [README](../../README.md#lancer-le-projet) |
| Modifier la série après calcul | Le résultat précédent disparaît | [Test du formulaire](../../apps/web/src/Example.test.tsx) |
| Saisir `0,10 9007199254740993` | Le champ signale que la deuxième mesure serait arrondie et bloque l’envoi | [Test du formulaire](../../apps/web/src/Example.test.tsx) |
| Recopier la moyenne de `9007199254740992` comme nouvelle série | La vue restitue la même valeur et compte une seule mesure | [Test de réutilisation](../../apps/web/src/Example.test.tsx) |
| Soumettre un tableau vide ou un booléen à l’API | Réponse 422 sans copie des valeurs reçues | [Requêtes invalides](../../apps/api/tests/test_api.py) |
| Envoyer `{"values":[0.10,1e-400]}` en JSON brut | L’API refuse le lot avec le statut 422 et signale `precision_loss` à l’indice 1 | [Contrôle de précision](../audits/science.md) |
| Additionner 10²⁰, 1 et −10²⁰ | La moyenne reste proche de 1/3 | [Référence rationnelle](../../packages/science/tests/test_mean.py) |
| Répéter une borne 463 fois puis réutiliser la moyenne | La valeur reste identique et acceptée par l’API | [Rejeu HTTP](../../apps/api/tests/test_api.py) |

Le champ autorise les espaces et les retours à la ligne comme séparateurs. Il accepte la virgule ou le point décimal et la notation scientifique. La moyenne s’affiche avec une virgule, sans groupement des milliers ni arrondi supplémentaire, pour pouvoir la réutiliser. Le bouton indique le calcul en cours. Une panne réseau et une saisie invalide ont des messages distincts.

La [bibliothèque](../architecture/python.md) contrôle les bornes puis utilise `statistics.mean` pour éviter un arrondi intermédiaire de la somme. Son [contrat HTTP](../architecture/http.md) est partagé avec le navigateur. Les limites de taille correspondent à un traitement interactif en mémoire. Pour des volumes supérieurs, revoir la stratégie de calcul et les tests avant d’augmenter les bornes.
