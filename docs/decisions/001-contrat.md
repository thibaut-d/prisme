# 001 · Propriété du contrat de calcul

**Statut accepté pour le modèle initial**

Le navigateur et le calcul utilisent les mêmes unités, les mêmes bornes et les mêmes champs. La bibliothèque scientifique définit les modèles Pydantic et l’application les réutilise. FastAPI produit OpenAPI, puis le client est régénéré. Le calcul reste installable sans serveur web.

Ce choix réduit le nombre de définitions mais rend visible au client un renommage de champ interne. Les tests comparent les dérivés et le schéma avant livraison. Introduire des modèles de transport et une traduction explicite quand les besoins de compatibilité, d’autorisation ou de présentation divergent. Pour un changement de langage, revoir [la propriété du schéma](../architecture/http.md).
