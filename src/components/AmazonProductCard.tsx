import AmazonButton from "@/components/AmazonButton";
import type { AmazonRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  item,
  compact = false,
}: {
  item: AmazonRecommendation;
  compact?: boolean;
}) {
  return (
    <aside
      className={`perfume-card overflow-hidden ${
        compact ? "p-5" : "p-6 sm:p-7"
      } bg-gradient-to-br from-white via-[#fcfaf6] to-[#f7ebd2]/35`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-[#c8962e]/40 bg-[#f7ebd2] px-3 py-1 font-mono text-[11px] font-bold text-[#7a5407]">
          {item.badge}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#786e65]">
          Enlace de afiliado Amazon
        </span>
      </div>

      <h3 className="mt-3 font-display text-xl font-extrabold text-[#171412]">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4f463f]">{item.subtitle}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-[#3b342e]">
        {item.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-0.5 text-[#9a6f0a]">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <AmazonButton
          queryES={item.queryES}
          queryUS={item.queryUS}
          asinES={item.asinES}
          asinUS={item.asinUS}
          label={item.ctaLabel || "Ver precio en Amazon"}
          compact={compact}
        />
      </div>
    </aside>
  );
}
