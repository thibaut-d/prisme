# Intégrité des entrées et des sorties

Partir du contrat du lecteur et d’un lot synthétique dont on connaît les identifiants, les types, les unités et les effectifs. Pour l’API du modèle, rejouer les cas valides et les rejets.

```sh
uv run --locked pytest apps/api/tests/test_api.py packages/science -v
```

## ENTREES

Suivre les octets reçus jusqu’au premier calcul. Altérer un champ à la fois, puis essayer une réponse en erreur dont le corps paraît valide. Vérifier le rejet au bon endroit, sans écriture partielle. Pour les nombres, appliquer aussi la [revue scientifique](../science.md) avant qu’un client n’arrondisse les entrées.

## ABSENCES

Comparer une source inaccessible, un lot vide autorisé et un lot dont tous les éléments ont été filtrés. Rapprocher les identifiants attendus, reçus, rejetés et traités. Expliquer tout écart, même si une duplication compense une omission dans le total. Faute de données de contrôle, conclure « incomplet ».

## NORMALISATION

Retrouver les conversions à la saisie, à l’import et à la relecture. Faire passer deux écritures équivalentes et une valeur distincte par chaque chemin. Vérifier que les premières convergent, que la dernière reste distincte et qu’une seconde normalisation conserve la valeur obtenue.

## FORMATS

Pour chaque couple de lecteur et d’écrivain pris en charge, écrire puis relire le lot. Comparer schéma, unités, valeurs et précision au contrat, y compris avec la version antérieure si elle reste compatible. Isoler la première conversion qui perd de l’information.

## PARTITIONS

Si les sorties sont partitionnées, réunir une partition renseignée et une autre dont un champ facultatif est entièrement nul. Inverser l’ordre de lecture. Comparer les types et les valeurs par identifiant. Ajouter une partition de type incompatible et vérifier que le lecteur respecte la politique de conversion ou signale le conflit.

## SORTIES

Dans un dossier temporaire, placer une entrée invalide en fin de lot. Contrôler que le lecteur ne peut pas confondre une sortie partielle avec une sortie complète. Vérifier les préconditions avant publication, puis relire le lot corrigé. Si le défaut touche des résultats conservés, suivre le [catalogue](../../AUDITS.md) pour décider lesquels reprendre.
