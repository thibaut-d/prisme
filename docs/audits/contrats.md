# Revue des contrats

Suivre un champ du formulaire au modèle Pydantic et jusqu’à la réponse. Vérifier les dépendances directes, les imports publics et la responsabilité de la validation. Rechercher les contraintes perdues dans les types TypeScript, par exemple la taille maximale d’un tableau.

Comparer [le schéma](../../contracts/openapi.json) à la dernière version consommée. Identifier un champ devenu obligatoire, une borne resserrée, une unité différente ou un identifiant d’opération modifié. Rejouer un exemple valide ainsi qu’un corps invalide selon [la matrice HTTP](../architecture/http.md).

Montrer le résultat obtenu par le client réel, y compris en erreur. Une régénération sans différence confirme la cohérence du code généré. Une preuve de compatibilité requiert aussi le comportement attendu par l’ancien client.
