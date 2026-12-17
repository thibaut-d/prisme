---
name: plan-change
description: Cadrer une évolution transverse ou ambiguë du produit, expliciter ses critères d’acceptation, ses choix de conception et ses tests avant de modifier le code.
---

# Préparer une évolution

Lire `ARCHITECTURE.md` et la seule branche concernée de `TODO.md`. Suivre le flux actuel jusqu’au consommateur et au test le plus proche. Rechercher une fiche existante avant d’en créer une.

Pour un changement durable, partir de `docs/specs/modele.md`. Distinguer les contraintes données des décisions proposées. Joindre les états d’interface ou la référence du dessin si nécessaire. Relier chaque critère à une observation vérifiable. Réserver une décision séparée aux compromis qui survivront à la livraison.

Proposer de petites étapes dans l’ordre des dépendances, avec test ou observation pour chacune. Préciser le traitement des données existantes et le retour arrière si nécessaire. Quand la demande porte seulement sur un plan, s’arrêter à ce plan. Pour une simple correction locale, conserver la reproduction et le test dans la discussion ou la revue.
