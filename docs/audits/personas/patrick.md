# Patrick · Diagnostiquer un incident

Patrick est d’astreinte. À trois heures du matin, un traitement s’interrompt. Pour établir le premier diagnostic, la personne ou l’agent qui tient ce rôle dispose uniquement du message d’erreur, des journaux et des métriques accessibles à l’exploitation.

**Peut-on localiser la panne, savoir ce qui a déjà été enregistré et décider si une relance risque de créer des doublons ?**

1. Sur une instance locale isolée, jouer un parcours réussi puis provoquer un échec connu avec des données fictives et une dépendance simulée. Conserver les réglages de journalisation prévus pour la livraison.
2. À partir des seules traces, retrouver l’opération, l’étape fautive et les effets déjà produits. Justifier chaque conclusion par une trace précise, même si la cause de la panne simulée est connue. Si une reprise a eu lieu, déterminer son issue. Vérifier que deux tentatives restent distinguables.
3. Comparer le diagnostic à la panne provoquée. Repérer ce qui manque pour décider si l’on peut relancer sans doubler une écriture. Vérifier que les traces ne révèlent aucune donnée sensible.

**Preuve.** Fournir une chronologie courte et expurgée, le signal disponible et la décision qu’il permet ou empêche de prendre. Identifier la branche de traitement de l’erreur après cette première analyse.

**Limite.** Une erreur attendue et expliquée à l’appelant peut se passer d’un journal supplémentaire. Si la collecte réelle des traces est inaccessible, limiter la conclusion à ce que l’application émet localement.

Consigner le constat dans le [rapport commun](../rapport.md).
