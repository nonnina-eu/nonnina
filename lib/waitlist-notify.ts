import "server-only";
import { env } from "@/lib/env";
import type { Locale } from "@/lib/i18n";
import { waitlistLocaleFromReferer } from "@/lib/waitlist-locale";
import type { WaitlistInput } from "@/lib/validation";

const copy: Record<
  Locale,
  { subject: string; lines: string[] }
> = {
  it: {
    subject: "Nonnina – ti scriviamo per la prova",
    lines: [
      "Grazie. Abbiamo ricevuto la tua richiesta per la prova gratuita di Nonnina.",
      "",
      "Ti scriviamo per un quarto d’ora, così capiamo se fa per voi. Nessuna chiamata parte prima di quel colloquio.",
      "",
      "La prova, quando parte, è una chiamata al giorno per due settimane. Poi decidi tu.",
      "",
      "Il sito:",
      "Non è un servizio di emergenza. In emergenza chiama il 112.",
    ],
  },
  en: {
    subject: "Nonnina – we’ll write about the trial",
    lines: [
      "Thank you. We have your request for the free Nonnina trial.",
      "",
      "We’ll write to arrange fifteen minutes, so we can see if it fits. No call starts before that conversation.",
      "",
      "When the trial starts, it is one call a day for two weeks. Then you decide.",
      "",
      "The site:",
      "Not an emergency service. In an emergency call 112.",
    ],
  },
  ro: {
    subject: "Nonnina – îți scriem pentru probă",
    lines: [
      "Mulțumim. Am primit cererea ta pentru proba gratuită Nonnina.",
      "",
      "Îți scriem pentru un sfert de oră, ca să vedem dacă vi se potrivește. Niciun apel nu pornește înainte de conversația aceea.",
      "",
      "Când începe proba, este un apel pe zi, timp de două săptămâni. Apoi decizi tu.",
      "",
      "Site-ul:",
      "Nu este un serviciu de urgență. În urgență sună la 112.",
    ],
  },
};

/**
 * Optional Resend emails after a waitlist sign-up. Never throws — a failed provider must not block the form.
 */
export async function notifyWaitlistSignup(
  input: WaitlistInput,
  created: boolean,
  opts?: { referer?: string | null },
): Promise<void> {
  if (!created || !env.resend()) return;

  const from = process.env.RESEND_FROM_EMAIL?.trim() || "Nonnina <hello@nonnina.eu>";
  const notifyTo = process.env.WAITLIST_NOTIFY_EMAIL?.trim();
  const role = input.role.replace("_", " ");
  const locale = waitlistLocaleFromReferer(opts?.referer ?? null);
  const text = [...copy[locale].lines.slice(0, -1), env.siteUrl(), "", copy[locale].lines.at(-1)!].join("\n");

  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);

  const confirmation = await resend.emails.send(
    {
      from,
      to: input.email,
      subject: copy[locale].subject,
      text,
    },
    { idempotencyKey: `waitlist-confirm/${input.email}` },
  );
  if (confirmation.error) console.error("[waitlist] confirmation email:", confirmation.error.message);

  if (!notifyTo) return;

  const team = await resend.emails.send(
    {
      from,
      to: notifyTo,
      subject: `Waitlist: ${input.email} (${role})`,
      text: [
        "New waitlist sign-up on nonnina.eu",
        "",
        `Email: ${input.email}`,
        `Role: ${role}`,
        `City: ${input.city?.trim() || "—"}`,
        `Message: ${input.message?.trim() || "—"}`,
        `Locale: ${locale}`,
        `At: ${new Date().toISOString()}`,
      ].join("\n"),
    },
    { idempotencyKey: `waitlist-team/${input.email.slice(0, 230)}` },
  );
  if (team.error) console.error("[waitlist] team notify:", team.error.message);
}