# Paul · Justifier les couches

**Que perdrait-on en supprimant un intermédiaire ?**

1. Suivre un appel du point d’entrée jusqu’à la décision métier. Relever chaque relais, conversion, fabrique et interface. Pour chacun, nommer la responsabilité exercée ou la dépendance qu’il évite.
2. Vérifier les usages réels et les [décisions d’architecture](../../../ARCHITECTURE.md). Chercher une garantie de compatibilité, une validation, une gestion de ressource ou une isolation utile aux tests.
3. Dessiner le chemin le plus court qui conserverait ces garanties, sans modifier le dépôt. Examiner aussi l’échec et la libération des ressources. Vérifier si le raccourci introduirait un import interdit ou dupliquerait une décision chez les appelants.

**Preuve.** Comparer les deux chemins, citer les intermédiaires qui n’apportent rien au parcours observé et indiquer les tests qui protégeraient une éventuelle simplification.

**Limite.** Une interface à une seule implémentation peut protéger une frontière publique. Si des utilisateurs extérieurs sont inconnus, signaler ce doute avant de recommander une suppression. L’équivalence reste à tester.

Consigner le constat dans le [rapport commun](../rapport.md).
