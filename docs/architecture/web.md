# Interface et état

L’application est une SPA React sous [Vite](../../apps/web/vite.config.ts). Le navigateur appelle la même origine. Vite relaie `/api` vers le port 8000 en développement, Nginx vers le Service Kubernetes en intégration.

| Information | Propriétaire | Règle de modification |
| --- | --- | --- |
| Page et chapitre | [TanStack Router](../../apps/web/src/router.tsx) | Donner une URL aux écrans partageables. Vérifier un lien direct, le retour arrière et une adresse inconnue. |
| Données distantes | [TanStack Query](../../apps/web/src/Example.tsx) | Le calcul est une mutation explicite. Pour une lecture réutilisée, structurer les clés par ressource et paramètres, définir la fraîcheur et invalider les clés concernées après écriture. |
| Texte en cours de saisie | Composant du formulaire | Effacer le résultat associé à une ancienne saisie. Prévoir attente, données invalides et panne du serveur. |
| Préférence de thème | [AppTheme](../../apps/web/src/theme.tsx) | Contexte React et stockage local facultatif. Le mode clair fonctionne sans stockage. |

Un éditeur complexe peut justifier un réducteur ou un store dédié lorsque plusieurs vues partagent l’historique, des sélections et l’annulation. Garder le cache des réponses côté Query. Éviter les copies concurrentes d’une même valeur.

## Ajouter une page

Déclarer la page dans le routeur typé et son lien dans [Layout](../../apps/web/src/Layout.tsx). Les destinations principales servent au menu desktop et au tiroir mobile. Les chapitres du [guide intégré](../../apps/web/src/Documentation.tsx) alimentent aussi l’accueil.

Utiliser les composants de Material UI, le thème partagé et les styles de mise en page de [styles.css](../../apps/web/src/styles.css). L’identité de démonstration repose sur une palette violette, Roboto locale et deux SVG dans `public/`. Vérifier navigation clavier, focus, étiquettes, état actif, texte agrandi et thèmes clair et sombre.
