# Revue des contrats

Suivre un champ du formulaire au modèle Pydantic et jusqu’à la réponse. Vérifier les dépendances directes, les imports publics et la responsabilité de la validation. Rechercher les contraintes perdues dans les types TypeScript, par exemple la taille maximale d’un tableau.

Comparer [le schéma](../../contracts/openapi.json) à la dernière version consommée. Identifier un champ devenu obligatoire, une borne resserrée, une unité différente ou un identifiant d’opération modifié. [Rejouer les cas de l’ancien client](../architecture/http.md) en conservant ses attentes. Si le serveur ou le proxy change, cibler aussi son port avec `--prisme-url`. Préciser quel serveur a effectivement répondu.

Pour un rejet, envoyer une valeur synthétique reconnaissable et la chercher dans la réponse entière, y compris les messages. Le [test HTTP](../../apps/api/tests/test_api.py) couvre ce cas. Lors d’une extraction de code, vérifier aussi les deux formes d’import privé, `from package._interne import fonction` et `from package import _interne`. Le [contrôle du workspace](../../tests/test_workspace.py) doit les refuser entre membres.

Montrer le résultat obtenu par le client réel, y compris en erreur. Une régénération sans différence confirme la cohérence du code généré. Une preuve de compatibilité requiert aussi le comportement attendu par l’ancien client.
