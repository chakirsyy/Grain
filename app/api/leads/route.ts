import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";

interface LeadInput {
  prestataireId?: string;
  nom?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/leads — record a contact request for a prestataire.
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as LeadInput;

  const nom = body.nom?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!body.prestataireId || !nom || !email || !message) {
    return NextResponse.json(
      { error: "prestataireId, nom, email et message sont requis" },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Adresse email invalide" },
      { status: 400 },
    );
  }

  try {
    const lead = await db.lead.create({
      data: {
        prestataireId: body.prestataireId,
        nom,
        email,
        message,
      },
    });

    return NextResponse.json(
      { ok: true, id: lead.id, statut: lead.statut },
      { status: 201 },
    );
  } catch (error) {
    // Foreign key violation — the prestataire does not exist.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2003"
    ) {
      return NextResponse.json(
        { error: "Prestataire introuvable" },
        { status: 404 },
      );
    }
    throw error;
  }
}
