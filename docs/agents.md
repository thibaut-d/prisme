# Instructions, compétences et mémoire

## Quel fichier modifier ?

| Information | Emplacement |
| --- | --- |
| Règle permanente qui change le comportement de toute l’équipe | [AGENTS.md](../AGENTS.md), importé par [CLAUDE.md](../CLAUDE.md) |
| Responsabilité, sens d’une dépendance ou décision durable | [Architecture](../ARCHITECTURE.md) et ses pages liées |
| Prochaine action, blocage ou propriétaire temporaire | [TODO](../TODO.md) ou une issue |
| Comportement promis et vérification | [Fiche de besoin](specs/modele.md) et test |
| Procédure répétée demandant du jugement | [Compétence partagée](../.agents/skills/) |
| Obligation vérifiable automatiquement | [Contrôles communs](../scripts/check.py) et CI |
| Défaut récurrent à rechercher dans le code existant | [Catalogue des audits](AUDITS.md) et [fiches spécialisées](audits/catalogue.md) |
| Préférence personnelle ou raccourci local | Mémoire privée de l’outil |

Le chargement des guides dépend du client et du répertoire de démarrage. Ouvrir la racine du dépôt comme projet. Les liens directs restent utilisables depuis une session sans découverte automatique. Introduire une règle enfant lorsqu’une zone possède des contraintes spécifiques et la relier depuis son point d’entrée. Voir [Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) et [Claude Code](https://code.claude.com/docs/en/memory).

## Utiliser et maintenir les compétences

Par exemple, demander à Codex `$add-uv-package crée un convertisseur de température` ou à Claude Code `/add-uv-package crée un convertisseur de température`. Lire directement la fiche si le client ne la découvre pas. Aucune commande ne vaut autorisation de publier.

Les deux dossiers sont versionnés pour fonctionner sans lien symbolique. Éditer uniquement le `SKILL.md` de référence dans `.agents/skills/<nom>/`. Son en-tête contient le nom du dossier et une description qui permet de choisir le bon contexte. Utiliser des chemins relatifs à la racine. Actualiser l’index partagé puis lancer les commandes suivantes.

```sh
uv run python scripts/sync_skills.py
uv run pytest tests/test_guidance.py
```

En cas de retrait, supprimer explicitement les deux fiches correspondantes. Le script ne supprime aucun fichier. Les tests comparent les deux catalogues. Pour tester la qualité d’une compétence, donner à une session neuve une tâche concrète et une autre qui ne devrait pas l’activer. Inspecter le résultat, les commandes réellement utilisées et les fichiers modifiés.

## Demander un audit

La même compétence traite un changement récent, un sous-ensemble stable du dépôt ou une revue complète. Indiquer la zone et le mode de restitution après `$audit-change` avec Codex ou `/audit-change` avec Claude Code.

- « Revue seule de la modification en cours » limite la passe aux risques du changement et laisse les fichiers intacts.
- « Audit avec suivi des erreurs silencieuses dans le paquet scientifique » sélectionne un [contrôle](audits/fiabilite/erreurs.md#silence), y compris hors des lignes modifiées.
- « Audit transversal du dépôt avec les six personas » combine les [points de vue](audits/personas/README.md) dans un [rapport](audits/rapport.md). Pour couvrir chaque contrôle applicable, préciser « revue complète ».

Définir une cadence dans le [catalogue](AUDITS.md) et l’adapter au projet. Les audits de fond sont déclenchés par l’équipe. Les commandes de CI ne font pas de revue par persona.

## Mémoire personnelle

Les [mémoires de Codex](https://learn.chatgpt.com/docs/customization/memories) et la [mémoire automatique de Claude](https://code.claude.com/docs/en/memory#auto-memory) dépendent du client et des réglages locaux. Garder les préférences personnelles et notes de session hors de Git. Ne pas y placer d’identifiants, de secrets ni de données réelles.

Quand une observation se répète, la vérifier depuis une copie propre sans historique de chat. Promouvoir la règle utile sous forme de test, de décision ou de procédure relue. Si le souvenir contredit le code ou la demande actuelle, vérifier les faits avant d’agir.

Les procédures suivent le format [Agent Skills](https://agentskills.io/specification). Leurs emplacements de découverte sont décrits par [OpenAI](https://learn.chatgpt.com/docs/build-skills) et [Anthropic](https://code.claude.com/docs/en/skills).
