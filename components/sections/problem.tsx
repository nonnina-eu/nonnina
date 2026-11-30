import { SectionHeading } from "./heading";
import type { Dictionary } from "@/lib/i18n";

export function Problem({ t }: { t: Dictionary["problem"] }) {
  return (
    <section id="problem" className="scroll-mt-24 bg-mist py-16 md:py-28" aria-labelledby="problem-title">
      <div className="wrap">
        <SectionHeading id="problem-title" eyebrow={t.eyebrow} title={t.title} lede={t.lede} />
        <ul className="grid gap-4 md:grid-cols-3">
          {t.pains.map((item, i) => (
            <li key={item.title} className={`reveal reveal-d${i + 1} rounded-lg bg-white p-7`}>
              <h3 className="text-[1.5rem] leading-tight">{item.title}</h3>
              <p className="mt-2 text-base text-graphite">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="reveal reveal-d2 mt-8 max-w-2xl text-base font-semibold text-graphite">{t.quote}</p>
      </div>
    </section>
  );
}