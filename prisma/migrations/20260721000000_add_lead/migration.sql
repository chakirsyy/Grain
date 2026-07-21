-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "prestataireId" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "statut" TEXT NOT NULL DEFAULT 'nouveau',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Lead_prestataireId_idx" ON "Lead"("prestataireId");

-- CreateIndex
CREATE INDEX "Lead_statut_idx" ON "Lead"("statut");

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_prestataireId_fkey" FOREIGN KEY ("prestataireId") REFERENCES "Prestataire"("id") ON DELETE CASCADE ON UPDATE CASCADE;
