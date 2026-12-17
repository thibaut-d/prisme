# Revue avant diffusion

1. Identifier la branche de destination et le public visé. Inspecter `git status --short`, `git diff --cached --stat`, le diff détaillé et la liste des fichiers à inclure. Pour une première publication, vérifier tous les commits et leurs auteurs.
2. Rechercher secrets, fichiers d’environnement, chemins personnels, domaines internes et données réelles, y compris dans les exemples, images et journaux. Avec [Gitleaks](https://github.com/gitleaks/gitleaks), utiliser `gitleaks git --redact --log-opts="--all" .` après commit et avant envoi. Un diff final propre ne couvre pas les commits intermédiaires.
3. Examiner les nouvelles origines dans les verrous, les scripts d’installation et les droits des workflows. Exécuter `npm --prefix apps/web audit`. Vérifier les avis concernant les dépendances Python et les images retenues. Noter les outils absents et les risques non tranchés.
4. Rejouer la CI depuis une copie vierge et le parcours public de référence. Pour une image, vérifier le contexte Docker, les ports, les ressources, les sondes et la possibilité de revenir à une version connue.
5. Pour une fuite confirmée, arrêter la publication, prévenir le responsable par un canal privé et organiser la révocation. Ne jamais recopier une valeur sensible dans un ticket.
