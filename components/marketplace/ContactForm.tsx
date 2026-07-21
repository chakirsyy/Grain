"use client";

import { useState } from "react";
import { Button, Card, Input, Textarea } from "@/components/shared/ui";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({
  prestataireId,
  prestataireNom,
}: {
  prestataireId: string;
  prestataireNom: string;
}) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prestataireId, nom, email, message }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Card className="border-grain-300 bg-grain-50 dark:bg-grain-800/40">
        <p className="text-lg font-semibold text-grain-800 dark:text-grain-100">
          ✅ Votre message a bien été envoyé
        </p>
        <p className="mt-2 text-grain-600 dark:text-grain-300">
          {prestataireNom} a reçu votre demande et vous recontactera par email.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-xl font-semibold text-grain-800 dark:text-grain-100">
        Contacter {prestataireNom}
      </h2>
      <p className="mt-1 text-sm text-grain-500 dark:text-grain-400">
        Expliquez votre projet en quelques mots, ce professionnel vous
        répondra directement.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="nom">
            Votre nom
          </label>
          <Input
            id="nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="email">
            Votre email
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.fr"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="message">
            Votre message
          </label>
          <Textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Bonjour, je souhaite être accompagné pour…"
            required
          />
        </div>

        {status === "error" ? (
          <p className="text-sm text-red-600" role="alert">
            Une erreur est survenue. Merci de réessayer.
          </p>
        ) : null}

        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Envoi en cours…" : "Envoyer ma demande"}
        </Button>
      </form>
    </Card>
  );
}

export default ContactForm;
