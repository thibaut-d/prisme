# Erreurs, configuration et diagnostic

Suivre une opération depuis son appel jusqu’au résultat visible. Simuler les pannes en local avec des données fictives. Repérer les traitements d’erreur dans les sources suivies par Git.

```sh
git grep -nE 'except|suppress\(|catch|fallback|getenv|print\(|console\.' -- apps packages scripts
```

## SILENCE

Faire échouer une étape intermédiaire, puis la rejouer avec une entrée valide dont le résultat est vide. Comparer le statut, le résultat et les écritures. Si les deux cas produisent le même succès apparent, retrouver la branche qui efface l’erreur. Une reprise réussie après une erreur transitoire peut être légitime.

## REPLI

Comparer trois cas pour une source optionnelle. Laisser la source absente, la configurer correctement puis la rendre indisponible. Relever la source réellement utilisée et le nombre d’appels. Vérifier qu’une panne de la source choisie entraîne un refus ou un repli explicitement prévu et signalé. Contrôler qu’un repli par élément respecte le budget de requêtes.

## DEFAUTS

Comparer les valeurs du code et celles du déploiement avec une option omise, invalide puis explicitement désactivée. Relever la valeur effective. Vérifier qu’un mode de diagnostic reste désactivé par défaut et qu’une option invalide bloque le traitement avant toute écriture. Justifier les bornes par le [contrat](../../architecture/http.md) ou la spécification.

## JOURNAUX

À partir des seuls journaux de l’essai, identifier l’étape, la cause et le dernier résultat valide. Vérifier le niveau du message et la conservation de la cause lors d’une relance d’exception. Distinguer une sortie normale de commande d’un diagnostic envoyé à `print`. Chercher un marqueur fictif fourni en entrée dans les traces et les erreurs pour détecter une fuite. Conserver un extrait expurgé.
