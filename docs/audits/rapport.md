# Rapport et suivi d’un audit

Par défaut, un audit comprend le suivi. Il produit un rapport local et, pour les corrections à faire, des tâches versionnables. Une **revue seule** ou une consigne de lecture seule garde les deux dans la réponse. Pour les vérifications ordinaires d’une modification, le compte rendu suffit.

## Garder une trace comparable

Dans `.local/audits/<zone>/`, enregistrer un nouveau fichier Markdown daté par passe. Le format `AAAA-MM-JJ-HHMM-theme.md` permet de les trier. Choisir un nom libre et conserver les rapports antérieurs. Ce répertoire est [ignoré par Git](../../.gitignore). Expurger les preuves, y compris locales, des secrets, données réelles et chemins personnels.

Avant de conclure, rechercher le dernier rapport de même périmètre et les tâches ouvertes. Vérifier la révision, les cibles, les méthodes et les jeux de données avant de comparer des mesures. Sans base comparable, l’indiquer. Un constat découvert aujourd’hui peut être ancien. Pour parler de régression, montrer que le même contrôle réussissait auparavant.

## Modèle à remplir

```markdown
# Audit de <zone> · <date>

Question, révision, état local et base de comparaison
Portée prévue, portée examinée, échantillon et limites
Fiches, personas et contrôles écartés avec justification
Couverture mesurée (cibles examinées / attendues), contrôles incomplets
Constats distincts par gravité et évolution depuis la passe comparable

| Contrôle | Commande ou démarche | Attendu | Observé | Conclusion |
| --- | --- | --- | --- | --- |

## Constats classés par gravité

### <ID> · <gravité> · <titre>
- Emplacement précis, scénario et résultat reproductible
- Impact, consommateurs et résultats antérieurs concernés
- Correction proposée, risques, test de non-régression et critère de clôture

## Évolution et suites

Mesures comparables, constats nouveaux, persistants, corrigés, réapparus ou non revérifiés
Vérifications manquantes, ordre des corrections et identifiants de suivi
```

Distinguer **défaut confirmé**, **aucun défaut trouvé sur la cible examinée**, **incomplet** et **sans objet**. Une commande en échec avant l’analyse, une cible attendue absente ou une suite entièrement ignorée donnent un contrôle incomplet. Conserver les défauts démontrés même si la couverture globale reste incomplète. Ne jamais déclarer corrigé un point qui n’a pas été revérifié.

## Classer et transmettre

- **Bloquant** si la livraison expose un secret, détruit des données ou renvoie silencieusement un résultat erroné. Suspendre la diffusion concernée. Traiter les détails sensibles en privé.
- **Majeur** si un parcours attendu échoue ou une frontière est rompue. Corriger ou consigner le risque et la décision avant livraison.
- **Mineur** pour une amélioration justifiée sans effet observable immédiat. La planifier selon son coût et son intérêt.

Pour chaque action confirmée, chercher d’abord le même problème dans le [TODO](../../TODO.md) et ses fiches. Réutiliser son identifiant ou choisir un identifiant libre et stable tel que `SILENCE-3`. Fusionner les doublons signalés par plusieurs personas. Documenter les hypothèses à vérifier séparément des défauts confirmés.

Mettre à jour la fiche concernée ou créer `todo/audits-<zone>.md` et la relier une seule fois à l’index. Une ligne par action dans la fiche suffit si elle donne l’identifiant, la gravité, le fichier concerné, le problème, la correction proposée et le critère de clôture. Un collègue doit pouvoir reprendre la tâche sans accès au rapport privé. Ne jamais créer de ticket externe au titre de l’audit.

À la reprise, rejouer la preuve et vérifier les consommateurs affectés. Une fois la correction démontrée, garder le test et la trace de la décision, retirer l’action et, quand la fiche est soldée, retirer sa ligne de l’index. Les rapports restent locaux.
