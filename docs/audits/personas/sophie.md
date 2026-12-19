# Sophie · Reprendre la maintenance

Sophie reprend un module six mois après son écriture. Elle doit modifier une règle sans pouvoir interroger l’auteur du code. Pour une personne comme pour un agent qui reprend la tâche, les décisions consignées dans le dépôt et les tests servent de point de départ.

**Peut-on retrouver où modifier la règle et quels tests rejouer pour vérifier les conséquences ailleurs dans le projet ?**

1. Partir d’un besoin documenté et retrouver, sans historique de conversation, le composant responsable dans l’[architecture](../../../ARCHITECTURE.md). Noter où l’on s’attend à modifier la règle et quel test devrait détecter une erreur.
2. Depuis la racine, remplacer `nom_du_symbole` dans `git grep -n -F -- 'nom_du_symbole'` par le nom réel. Suivre aussi les alias, les données générées et les consommateurs qui utilisent le résultat sans appeler directement le symbole.
3. Décrire les étapes de la modification envisagée sans toucher au code. Distinguer la définition de référence des fichiers à régénérer. Chercher une seconde définition, un ordre d’appel imposé ou un état partagé que la première lecture ne révélait pas. Vérifier le risque dans les tests existants.

**Preuve.** Identifier le chemin de modification prévu et la dépendance oubliée. Montrer quel comportement divergerait et quel test pourrait le révéler. Marquer comme hypothèse toute conséquence non vérifiée.

**Limite.** Plusieurs fichiers concernés peuvent découler d’un contrat partagé bien documenté. La recherche textuelle peut manquer des consommateurs externes.

Consigner le constat dans le [rapport commun](../rapport.md).
