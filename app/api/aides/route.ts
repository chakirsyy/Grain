import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { matchAides, type Profil } from "@/lib/matching";
import type { Secteur } from "@prisma/client";

// GET /api/aides — list all active aides.
export async function GET() {
  const aides = await db.aide.findMany({ where: { actif: true } });
  return NextResponse.json(aides);
}

// POST /api/aides — score aides against a submitted profil.
// Body: { effectif, revenu, secteur, region? }
export async function POST(request: Request) {
  const body = (await request.json()) as Partial<Profil>;

  if (
    typeof body.effectif !== "number" ||
    typeof body.revenu !== "number" ||
    typeof body.secteur !== "string"
  ) {
    return NextResponse.json(
      { error: "effectif, revenu et secteur sont requis" },
      { status: 400 },
    );
  }

  const profil: Profil = {
    effectif: body.effectif,
    revenu: body.revenu,
    secteur: body.secteur as Secteur,
    region: body.region ?? null,
  };

  const aides = await db.aide.findMany({ where: { actif: true } });
  const matches = matchAides(aides, profil);

  return NextResponse.json({
    count: matches.length,
    resultats: matches.map(({ aide, score, raisons }) => ({
      id: aide.id,
      nom: aide.nom,
      score,
      raisons,
    })),
  });
}
