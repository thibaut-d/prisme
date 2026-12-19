# Paul · Choisir une architecture lisible qui répond au besoin

Paul est architecte logiciel. Il examine une refonte et cherche l’architecture la plus lisible qui réponde au besoin. Une personne ou un agent qui découvre le découpage doit pouvoir expliquer où chaque règle s’applique et pourquoi elle se trouve à cet endroit.

**Le rôle de chaque composant est-il clair ? Peut-on suivre les données d’un composant à l’autre et vérifier que le résultat répond au besoin ?**

1. Partir du besoin et de ses critères de réussite. Suivre les données du point d’entrée jusqu’au résultat, puis sur un parcours d’erreur. Identifier le composant responsable de chaque décision.
2. Comparer ce parcours aux [décisions d’architecture](../../../ARCHITECTURE.md). Repérer les responsabilités dispersées, les règles dupliquées et les dépendances difficiles à expliquer. Identifier les garanties apportées par chaque séparation.
3. Si un découpage paraît confus, esquisser une alternative sans modifier le dépôt. Comparer les deux solutions sur le même besoin. Vérifier la lisibilité du parcours, la compatibilité, la validation, la gestion des ressources et le sens des dépendances.

**Preuve.** Montrer à quel endroit le découpage rend une règle difficile à retrouver ou compromet un critère de réussite. Expliquer ce que l’alternative clarifie, ce qu’elle risque de dégrader et quels tests permettraient de trancher.

**Limite.** Un chemin plus court peut rendre les responsabilités moins claires. Une interface à une seule implémentation peut protéger un contrat public. Si des usages externes restent inconnus, signaler ce doute avant de recommander une suppression.

Consigner le constat dans le [rapport commun](../rapport.md).
