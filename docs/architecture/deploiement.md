# Déployer localement avec K3s

Utilisez Docker en mode conteneurs Linux sur la machine locale, k3d 5, kubectl et uv.
Vérifiez que Docker cible bien cette machine avec `docker context show`. Libérez les
ports 8080 et 6550. Le premier lancement télécharge les images et les dépendances.

Depuis la racine du dépôt, sur Windows ou Linux, lancez la commande suivante.

```sh
uv run python scripts/local.py up
```

Le script construit deux images, les importe dans un nœud K3s dédié puis applique
les manifestes dans l’espace de noms `prisme`. Il attend les deux déploiements et
vérifie l’accueil, la santé de l’API et la moyenne de trois valeurs. Relancez
`up` après une modification pour reconstruire les images et renouveler les pods.

Ouvrez [l’application](http://127.0.0.1:8080) ou
[la documentation de l’API](http://127.0.0.1:8080/api/docs).
Le port 8080 local rejoint le port 30080 du nœud. Nginx sert les fichiers React,
renvoie les liens directs de l’application vers `index.html` et transmet les
requêtes `/api/` au service interne `prisme-api:8000`. L’API Kubernetes écoute
sur le port local 6550. Les deux ports publiés par Docker utilisent `127.0.0.1`.

## Vérifier et nettoyer

Pour examiner les cinq ressources sans cluster, exécutez `kubectl kustomize infra/k8s`.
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
