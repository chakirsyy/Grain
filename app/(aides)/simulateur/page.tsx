import { PageHeader } from "@/components/shared/ui";
import { SimulateurForm } from "@/components/aides/SimulateurForm";

export const metadata = {
  title: "Simulateur d'aides · Grain",
};

export default function SimulateurPage() {
  return (
    <div>
      <PageHeader
        title="Simulateur d'aides"
        subtitle="Décrivez votre entreprise pour découvrir les aides auxquelles vous êtes éligible."
      />
      <SimulateurForm />
    </div>
  );
}
