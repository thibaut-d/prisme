---
name: audit-change
description: Auditer un changement, vérifier une livraison annoncée ou évaluer l’impact d’une correction sur des résultats existants, avec des preuves reproductibles.
---

# Faire une revue ciblée

1. Choisir la question et les contrôles utiles dans `docs/AUDITS.md`. Pour un diff, relever la base commune, le sommet et les consommateurs touchés. Pour une livraison, partir du critère promis. Pour des résultats antérieurs, identifier les versions et les objets concernés.
2. Déterminer ce qui devrait être examiné à partir d’une source indépendante, par exemple le verrou, les entrées reçues ou le contrat du lecteur. Comparer à ce que l’outil a réellement parcouru. Une cible manquante rend la conclusion incomplète.
3. Chercher un contre-exemple reproductible par une commande sans effet externe. Distinguer la régression introduite du défaut antérieur. Pour une revue seule, laisser le dépôt intact et ne créer aucun ticket.
4. Classer les constats confirmés par gravité. Donner le fichier et la ligne, le scénario, le résultat et l’impact. Présenter séparément la correction proposée, ses risques et le test qui la vérifierait. Expurger les preuves.
5. Conclure avec la révision, les commandes, les cibles examinées et les omissions. Si rien n’a été trouvé, le dire en délimitant la portée du résultat.
