---
name: audit-change
description: Auditer une modification ou un périmètre du dépôt à la demande, choisir les contrôles selon les risques et restituer des constats reproductibles.
---

# Faire une revue ciblée

1. Délimiter le changement et les consommateurs. Pour une comparaison de branches, relever la base commune et le sommet. Inclure les modifications locales si la demande les couvre. Préserver le travail en cours.
2. Sélectionner les lignes utiles dans `docs/AUDITS.md`. Énumérer les sources réellement examinées. Si une cible est vide ou un outil indisponible, signaler le contrôle incomplet.
3. Chercher un contre-exemple et le reproduire dans un test isolé ou par une commande sans effet externe. Distinguer une régression introduite d’un défaut antérieur. Rester en lecture seule pour une demande de revue.
4. Classer les constats confirmés par gravité. Pour chacun donner le fichier et la ligne, le scénario, le résultat observé, son impact, le correctif minimal et le test qui le prouverait. Supprimer tout secret ou contenu personnel des preuves.
5. Terminer par le périmètre, les commandes passées, les échecs et les limites. S’il n’y a pas de constat, préciser ce que les contrôles ne permettent pas de conclure.
