# Nora · Relire du code en découvrant le projet

Nora est développeuse. Elle maîtrise le langage et vient de rejoindre l’équipe. Pour sa première revue de code, elle dispose du dépôt et de la modification proposée. Un agent qui démarre une session sans historique dispose des mêmes repères.

**Peut-on suivre les grandes étapes du traitement et expliquer l’effet du changement sans lire le détail de chaque fonction ?**

1. Partir du besoin décrit dans le dépôt. Retrouver le point d’entrée et lire le code qui enchaîne les étapes. Pour une revue de fond sans modification récente, choisir une opération documentée.
2. Avant d’ouvrir les fonctions appelées, décrire les principales étapes, les décisions et le résultat attendu. Identifier l’étape touchée par la modification, le cas échéant. Suivre aussi une entrée refusée.
3. Vérifier cette première lecture dans les fonctions concernées et les tests. Repérer le premier nom ambigu, branchement imbriqué ou effet caché qui fausse la compréhension du parcours.

**Preuve.** Citer le passage qui induit en erreur, l’interprétation qu’il suggère et le comportement qui la contredit. Indiquer quelle recherche ou lecture supplémentaire a permis de lever l’ambiguïté. Préciser ce qui a été observé à l’exécution.

**Limite.** Une formule complexe peut rester dans une fonction au rôle clair. La question est de savoir si le lecteur peut suivre le traitement sans avoir à reconstituer chaque détail du calcul.

Consigner le constat dans le [rapport commun](../rapport.md).
