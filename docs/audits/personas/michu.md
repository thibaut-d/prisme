# Mme Michu · Suivre le déroulement

**Une personne qui découvre le projet peut-elle expliquer ce que fait le programme, sans connaître son langage ?**

1. Partir d’une opération décrite dans la documentation. Trouver son point d’entrée et lire uniquement le code qui enchaîne les étapes. Masquer mentalement les détails des fonctions appelées.
2. À partir des noms et des conditions visibles, raconter en quelques phrases ce qui entre, les décisions prises, ce qui change et le résultat rendu. Refaire la lecture pour une entrée refusée.
3. Ouvrir les fonctions appelées et comparer cette première lecture avec le comportement observé dans les tests. Repérer le premier nom ambigu, branchement imbriqué ou effet caché qui change le récit.

**Preuve.** Citer le passage qui induit en erreur, l’interprétation qu’il suggère et l’étape réelle qui la contredit. Préciser si l’écart a été observé à l’exécution ou seulement à la lecture.

**Limite.** Une formule complexe peut rester dans une fonction au rôle clair. Cette lecture repère les ambiguïtés du parcours. Elle ne mesure pas la compréhension d’utilisateurs réels.

Consigner le constat dans le [rapport commun](../rapport.md).
