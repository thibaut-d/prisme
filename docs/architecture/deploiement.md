# Déployer localement avec K3s

Utilisez Docker en mode conteneurs Linux sur la machine locale, k3d 5, kubectl et uv.
Vérifiez que Docker cible bien cette machine avec `docker context show`. Libérez les
ports 8080 et 6550. Le premier lancement télécharge les images et les dépendances.

Depuis la racine du dépôt, sur Windows ou Linux, lancez la commande suivante.

```sh
uv run python scripts/local.py up
```

Le script démarre un nœud K3s dédié, construit deux images, les importe puis applique
les manifestes dans l’espace de noms `prisme`. Il attend les deux déploiements et
vérifie l’accueil, la santé de l’API et la moyenne de trois valeurs. Relancez
`up` après une modification pour reconstruire les images et renouveler les pods.

Ouvrez [l’application](http://127.0.0.1:8080) ou
[la documentation de l’API](http://127.0.0.1:8080/api/docs).
Le port 8080 local rejoint le port 30080 du nœud. Nginx sert les fichiers React,
renvoie les liens directs de l’application vers `index.html` et transmet les
requêtes `/api/` au service interne `prisme-api:8000`. L’API Kubernetes écoute
sur le port local 6550. Les deux ports publiés par Docker utilisent `127.0.0.1`.

## Plusieurs copies sur la même machine

Le nom du cluster dépend du dossier. Les ports et les images Docker
`prisme-api:local` et `prisme-web:local` restent communs à la machine. Réservez
le déploiement à une seule session à la fois. Les autres peuvent travailler
sur les paquets et lancer leurs tests dans des espaces de travail distincts.

Avant de créer ou redémarrer le cluster, le script vérifie les ports. Docker
les réserve avant la construction des images. En cas de conflit, identifiez
le service actif avec `k3d cluster list` et `docker ps`. Attendez sa libération
sans arrêter le travail d’une autre session. Si une construction échoue,
le cluster peut rester actif. Relancez `up` après correction ou utilisez
`down` depuis la copie concernée.

## Vérifier et nettoyer

Pour examiner les cinq ressources sans cluster, exécutez `kubectl kustomize infra/k8s`.
Le rendu ne vérifie ni les quotas de la cible ni le démarrage effectif.
Pour [rejouer le contrat HTTP](http.md) à travers Nginx après `up`, exécutez
`uv run --locked pytest apps/api/tests/test_api.py --prisme-url=http://127.0.0.1:8080`.
Pour diagnostiquer un échec, consultez `k3d cluster list` et `docker ps -a`.
Le script utilise un kubeconfig temporaire. Le nom du cluster et son étiquette
dépendent du dossier du projet. Avant de déplacer le dossier, supprimez son
cluster et toutes les données qu’il contient avec la commande suivante.

```sh
uv run python scripts/local.py down
```

Les images Docker locales restent disponibles pour le lancement suivant.

## Limites du modèle

Cette configuration vise un poste de développement avec un seul nœud. Pour un
cluster partagé, publiez les images dans un registre avec des références immuables,
remplacez le NodePort par un accès HTTPS contrôlé et adaptez ressources, accès et
supervision à la charge réelle. Les valeurs de départ supposent de petits calculs en mémoire.
