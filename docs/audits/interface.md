# Revue de l’interface

Démarrer les deux serveurs du [guide](../../README.md#lancer-le-projet). Utiliser une grande fenêtre et une largeur de téléphone. Refaire le parcours sur le site compilé si le thème ou les ressources ont changé.

Depuis la racine, lancer `npm --prefix apps/web test`. Le [test du formulaire](../../apps/web/src/Example.test.tsx) compare les bornes du client au [contrat OpenAPI](../../contracts/openapi.json) et vérifie deux réponses reçues dans le désordre. Le [test de navigation](../../apps/web/src/router.test.tsx) compare les destinations du tiroir et de la barre principale. Le navigateur reste nécessaire pour contrôler l’affichage à chaque largeur.

- Rejoindre la documentation au clavier, ouvrir un chapitre puis recharger son URL. Essayer une adresse inconnue et revenir à l’accueil.
- Sur téléphone, vérifier que le menu s’ouvre et que tous les liens restent atteignables. Observer le focus à la fermeture et le contraste des deux thèmes. Recharger après le changement de thème.
- Calculer une série à virgule décimale, changer la saisie et vérifier que le résultat disparaît. Essayer une entrée vide et une valeur hors limites.
- Saisir `0,10 9007199254740993`. Le champ doit signaler la deuxième mesure sans envoyer de requête. Remplacer la série par `9007199254740992`, calculer puis recopier le résultat dans le champ. Le second calcul doit restituer la même valeur et compter une seule mesure.
- Sur une instance locale dédiée, simuler un délai ou une erreur API. Vérifier le bouton pendant l’attente, le message et la reprise. Une réponse ancienne ne doit pas recouvrir une saisie plus récente.

Consigner le navigateur, la largeur, l’état initial, les actions et le résultat. Utiliser uniquement des données fictives dans les captures.

## Cohérence avec Material UI

À chaque ajout de page ou changement de thème, comparer la vue aux [règles communes](../architecture/web.md) et aux composants voisins. Après une mise à niveau de la bibliothèque, refaire la passe sur l’ensemble des écrans.

- Repérer les couleurs, positions, seuils et niveaux d’empilement imposés dans les vues. Vérifier si le thème ou les propriétés du composant suffisent. Une exception justifiée par une maquette et compatible avec les deux thèmes peut être légitime.
- Comparer en-tête, tiroir, navigation active et retour clavier. Ouvrir puis fermer chaque superposition. Vérifier que le focus revient à l’élément déclencheur et que le contenu reste accessible avec le texte agrandi.
- Vérifier les libellés, les aides et les messages d’erreur dans les états vide, chargé et en attente. Comparer les contrôles de même fonction entre les pages.

Pour chaque écart, identifier le composant, l’état et la règle concernés. Joindre une reproduction ou une capture expurgée et expliquer l’effet pour l’utilisateur.
