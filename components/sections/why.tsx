import { CheckBadge } from "../icons";
import { SectionHeading } from "./heading";
import type { Dictionary } from "@/lib/i18n";

export function WhyNonnina({ t }: { t: Dictionary["why"] }) {
  return (
    <section id="why" className="scroll-mt-24 py-16 md:py-28" aria-labelledby="why-title">
      <div className="wrap">
        <SectionHeading id="why-title" eyebrow={t.eyebrow} title={t.title} lede={t.lede} />
        <ol className="grid gap-4 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <li key={item.title} className={`reveal reveal-d${i + 1} rounded-lg border border-line bg-latte p-7`}>
              <span className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-ink/70">
                <CheckBadge className="size-4" />
                {item.kicker}
              </span>
              <h3 className="mt-3 text-[1.5rem] leading-tight">{item.title}</h3>
              <p className="mt-2 text-base text-graphite">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}