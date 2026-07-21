# TODO — Benjamin (partie aides)

## Rappel du concept du projet

Grain est une **marketplace de prestataires façon Fiverr** pour les
commerçants (dev, graphiste, façadier…). Le **simulateur d'aides est une
fonctionnalité complémentaire** intégrée dans le parcours marketplace, **pas la
page principale du site**.

⚠️ Ne pas retravailler la hiérarchie de `app/page.tsx` ni du `Header` : ils ont
déjà été repositionnés en ce sens (hero marketplace dominant, aides en section
secondaire discrète).

## Ce qu'il reste à faire côté aides

1. **Enrichir `prisma/seed.ts`** avec plus d'aides réelles d'Île-de-France,
   au-delà des 5 actuelles.
2. **Affiner la logique de scoring dans `lib/matching.ts`** :
   - zones géographiques plus précises,
   - cumul d'aides possible,
   - exclusions sectorielles plus fines.
3. **Revoir les libellés et messages d'erreur du formulaire** si besoin.

## Contexte d'usage à garder en tête

L'entrée dans l'app pour un utilisateur se fera **principalement via le bouton
« Vérifie tes aides pour ce projet » depuis une fiche prestataire**, pas une
arrivée directe sur le simulateur.

Il faut donc **penser le contenu et le ton dans cette logique de complément**
au parcours marketplace, et non comme une destination autonome.
