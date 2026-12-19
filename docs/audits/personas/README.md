# Six regards sur le projet

Chaque fiche décrit un rôle, un problème à résoudre et les informations disponibles. **Un humain ou un agent de code peut tenir chacun de ces rôles.** Un agent qui ouvre le dépôt sans historique de conversation découvre le projet dans les mêmes conditions que Nora.

Des noms explicites et des responsabilités bien délimitées permettent de comprendre un traitement sans parcourir tout le dépôt. Les humains gagnent du temps. Les agents ciblent mieux leurs recherches et consacrent moins de tokens à reconstituer le fonctionnement du projet.

Pour mener la revue, partir de ce que le personnage peut réellement savoir. Repérer le moment où il lui manque une information pour décider ou agir. Si la réponse vient d’une conversation privée ou d’un fichier inaccessible dans ce rôle, préciser ce qui manque et où cette information serait utile.

Choisir un ou plusieurs regards pour éclairer un doute précis. Réunir les six pour un bilan de santé général, même sans modification récente.

| Fiche | Question |
| --- | --- |
| [Nora](nora.md) | Lors d’une première revue de code, peut-on suivre les étapes du traitement et expliquer l’effet de la modification ? |
| [Gérard](gerard.md) | Peut-on utiliser une bibliothèque inconnue en se fiant à son interface publique ? |
| [Sophie](sophie.md) | Six mois plus tard, peut-on retrouver la règle à modifier et les tests à rejouer ? |
| [Patrick](patrick.md) | Les traces de la panne permettent-elles de décider si une relance créerait des doublons ? |
| [Paul](paul.md) | L’architecture répond-elle au besoin et rend-elle le rôle de chaque composant facile à comprendre ? |
| [Alain](alain.md) | Après un essai sur un petit échantillon, que reste-t-il à mesurer pour valider le traitement au volume de production ? |

Partir du périmètre demandé et de l’[architecture](../../../ARCHITECTURE.md). Pour un bilan du dépôt, recenser les parcours à couvrir et préciser lesquels ont réellement été examinés. Une revue limitée à quelques parcours reste un échantillon.

Réunir les observations dans **un seul rapport** selon les [règles du catalogue](../../AUDITS.md). Regrouper les preuves d’un même défaut, même si plusieurs regards l’ont révélé. Distinguer les limites de l’enquête des défauts confirmés.
