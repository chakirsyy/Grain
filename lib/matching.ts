import type { Aide, Prestataire, Secteur } from "@prisma/client";

/**
 * Profile submitted through the simulateur used to score aides.
 */
export interface Profil {
  effectif: number;
  revenu: number;
  secteur: Secteur;
  region?: string | null;
}

/**
 * An aide paired with the confidence that it fits a given profil.
 */
export interface AideMatch {
  aide: Aide;
  score: number; // 0 (no fit) .. 1 (perfect fit)
  raisons: string[];
}

/**
 * Score a single aide against a profil.
 *
 * The score combines a set of weighted criteria (sector, headcount,
 * revenue, region). A criterion that the aide leaves unconstrained is
 * treated as automatically satisfied. Any hard mismatch (e.g. wrong
 * sector, out-of-bounds headcount) drops the score to 0.
 */
export function scoreAide(aide: Aide, profil: Profil): AideMatch {
  const raisons: string[] = [];

  if (!aide.actif) {
    return { aide, score: 0, raisons: ["Aide inactive"] };
  }

  // Sector — hard filter.
  if (aide.secteurs.length > 0) {
    if (!aide.secteurs.includes(profil.secteur)) {
      return { aide, score: 0, raisons: ["Secteur non éligible"] };
    }
    raisons.push("Secteur éligible");
  }

  // Headcount — hard filter with bounds.
  if (aide.minEffectif != null && profil.effectif < aide.minEffectif) {
    return { aide, score: 0, raisons: [`Effectif minimum ${aide.minEffectif} non atteint`] };
  }
  if (aide.maxEffectif != null && profil.effectif > aide.maxEffectif) {
    return { aide, score: 0, raisons: [`Effectif maximum ${aide.maxEffectif} dépassé`] };
  }

  // Revenue — hard filter with bounds.
  if (aide.minRevenu != null && profil.revenu < aide.minRevenu) {
    return { aide, score: 0, raisons: [`Revenu minimum non atteint`] };
  }
  if (aide.maxRevenu != null && profil.revenu > aide.maxRevenu) {
    return { aide, score: 0, raisons: [`Revenu maximum dépassé`] };
  }

  // Region — soft criterion, national aides always qualify.
  let regionScore = 1;
  if (aide.regions.length > 0) {
    if (profil.region && aide.regions.includes(profil.region)) {
      raisons.push("Région éligible");
    } else {
      regionScore = 0.4;
      raisons.push("Aide régionale hors de votre région");
    }
  } else {
    raisons.push("Aide nationale");
  }

  // Specificity bonus: the more constraints an aide satisfies, the more
  // confident we are that it is a relevant, targeted match.
  const constraints = [
    aide.secteurs.length > 0,
    aide.minEffectif != null || aide.maxEffectif != null,
    aide.minRevenu != null || aide.maxRevenu != null,
    aide.regions.length > 0,
  ].filter(Boolean).length;
  const specificity = 0.6 + 0.1 * constraints; // 0.6 .. 1.0

  const score = Math.min(1, specificity) * regionScore;

  return { aide, score: Number(score.toFixed(3)), raisons };
}

/**
 * Rank a list of aides against a profil, keeping only positive matches,
 * sorted from best to worst.
 */
export function matchAides(aides: Aide[], profil: Profil): AideMatch[] {
  return aides
    .map((aide) => scoreAide(aide, profil))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score);
}

/**
 * Find prestataires relevant to a matched aide, ranked by relevance
 * (shared category, shared sector, region proximity, rating).
 */
export function matchPrestataires(
  prestataires: Prestataire[],
  aide: Aide,
  profil: Profil,
): Prestataire[] {
  return prestataires
    .filter((p) => p.actif)
    .map((p) => {
      let score = 0;
      if (p.categories.includes(aide.categorie)) score += 3;
      if (p.secteurs.includes(profil.secteur)) score += 2;
      if (profil.region && p.region === profil.region) score += 1;
      score += p.note / 5; // rating tie-breaker
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}
