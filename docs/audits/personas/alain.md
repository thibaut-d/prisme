# Alain · Passer de l’échantillon au volume de production

Alain prépare la mise en production. Les premiers essais ont réussi, mais ils ne portaient que sur un petit échantillon de données. Pour décider si les serveurs disponibles suffiront, la personne ou l’agent chargé de la revue doit confronter les mesures au volume réel attendu.

**Peut-on traiter la totalité des données dans le délai prévu sans épuiser la mémoire disponible ?**

1. Relever le volume nominal, la borne d’entrée, la concurrence et les ressources allouées dans la spécification ou les paramètres de déploiement. Indiquer les valeurs inconnues.
2. Suivre les données de l’entrée à la sortie. Repérer ce qui reste en mémoire, les lectures répétées, les copies, les fichiers temporaires et les traitements lancés en parallèle.
3. Dans un environnement isolé, rejouer la même opération sur deux volumes synthétiques croissants compatibles avec la capacité locale. Garder les mêmes réglages, répéter les mesures et contrôler le nombre de résultats produits. Relever la durée, le pic mémoire et les entrées-sorties pertinentes avec les outils de mesure disponibles.

**Preuve.** Noter la commande, le matériel, les volumes, la concurrence, les mesures et la limite visée. Localiser le poste qui explique un dépassement ou une hausse inattendue. Distinguer les valeurs mesurées des extrapolations.

**Limite.** Un chargement complet peut convenir à une entrée bornée. Deux petites séries ne suffisent pas à établir le comportement au volume maximal. Si la cible est hors de portée, préciser ce qui reste à mesurer.

Consigner le constat dans le [rapport commun](../rapport.md).
