"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  type AmazonRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatFetchedAtEs,
  pickInStockAlternatives,
  pickPrimaryLiveItem,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";

export default function AmazonProductCard({
  item,
  compact = false,
  regionOverride,
  onRegionChange,
  prefetchedItem,
  prefetchedAlternatives,
  skipAutoFetch = false,
}: {
  item: AmazonRecommendation;
  compact?: boolean;
  regionOverride?: AmazonStoreRegion;
  onRegionChange?: (region: AmazonStoreRegion) => void;
  prefetchedItem?: AmazonLiveItem | null;
  prefetchedAlternatives?: AmazonLiveItem[];
  skipAutoFetch?: boolean;
}) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");
  const [liveItem, setLiveItem] = useState<AmazonLiveItem | null>(prefetchedItem ?? null);
  const [alternatives, setAlternatives] = useState<AmazonLiveItem[]>(
    prefetchedAlternatives ?? []
  );
  const [variations, setVariations] = useState<AmazonLiveVariation[]>([]);
  const [selectedVariation, setSelectedVariation] = useState<AmazonLiveVariation | null>(null);
  const [imgError, setImgError] = useState(false);

  const region = regionOverride ?? internalRegion;

  useEffect(() => {
    if (!regionOverride) {
      setInternalRegion(detectUserAmazonRegion());
    }
  }, [regionOverride]);

  useEffect(() => {
    if (prefetchedItem !== undefined) {
      setLiveItem(prefetchedItem);
      setImgError(false);
    }
  }, [prefetchedItem]);

  useEffect(() => {
    if (prefetchedAlternatives !== undefined) {
      setAlternatives(prefetchedAlternatives);
    }
  }, [prefetchedAlternatives]);

  useEffect(() => {
    if (skipAutoFetch || region !== "ES") return;
    let active = true;

    fetchAmazonBundle({
      asins: item.asinES ? [item.asinES] : [],
      searchQueries: [item.queryES],
      variationAsin: item.asinES,
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
    }).then((res) => {
      if (!active || !res.ok) return;
      const byAsin = item.asinES ? res.items[item.asinES.toUpperCase()] : null;
      const searchHits = res.searches[item.queryES] || [];
      const primary = byAsin || pickPrimaryLiveItem(searchHits);
      setLiveItem(primary);
      setImgError(false);
      if (primary?.is_out_of_stock) {
        setAlternatives(pickInStockAlternatives(searchHits, primary.asin, 2));
      } else {
        setAlternatives([]);
      }
      if (res.variations && res.variations.length > 1) {
        setVariations(res.variations);
      } else if (primary?.asin && !item.asinES && !compact) {
        fetchAmazonVariations(primary.asin, "ES", AMAZON_TAG_ES).then((vRes) => {
          if (!active) return;
          if (vRes.live && vRes.variations.length > 1) {
            setVariations(vRes.variations);
          }
        });
      }
    });

    return () => {
      active = false;
    };
  }, [item.asinES, item.queryES, region, skipAutoFetch, compact]);

  const handleRegionChange = (next: AmazonStoreRegion) => {
    if (onRegionChange) {
      onRegionChange(next);
    } else {
      setInternalRegion(next);
    }
  };

  // Strict Hybrid Mode: ONLY expose live Amazon.es pricing/stock when region === "ES" and live data exists
  const isEsLive = region === "ES" && Boolean(liveItem);
  const activePrice = isEsLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPrice = isEsLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isEsLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isEsLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isEsLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeImageUrl = isEsLive
    ? selectedVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;
  const activeLiveUrl = isEsLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const fetchedLabel = isEsLive && activePrice ? formatFetchedAtEs(liveItem?.fetched_at) : null;

  return (
    <aside
      className={`perfume-card flex flex-col justify-between overflow-hidden ${
        compact ? "p-5" : "p-6 sm:p-7"
      } bg-gradient-to-br from-white via-[#fcfaf6] to-[#f7ebd2]/35`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#c8962e]/40 bg-[#f7ebd2] px-3 py-1 font-mono text-[11px] font-bold text-[#7a5407]">
            {item.badge}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#786e65]">
            Enlace de afiliado Amazon
          </span>
        </div>

        {/* White-framed HD Product Image (ES live) with clean fallback */}
        {activeImageUrl && !imgError && (
          <div className="mt-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#efe8dc] bg-white p-3 shadow-inner">
            <img
              src={activeImageUrl}
              alt={liveItem?.title || item.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}

        <h3 className="mt-3 font-display text-xl font-extrabold text-[#171412]">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4f463f]">{item.subtitle}</p>

        {/* Live ES Price / Discount / Stock Block (Strict Hybrid Mode) */}
        {isEsLive && activePrice && (
          <div className="mt-4 rounded-2xl border border-[#e8e0d4] bg-white px-4 py-3">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-2xl font-extrabold text-[#171412]">
                {activePrice}
              </span>
              {activeListPrice && activeListPrice !== activePrice && (
                <span className="font-mono text-xs text-[#786e65] line-through">
                  {activeListPrice}
                </span>
              )}
              {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
              {activeInStock && !activeOutOfStock && (
                <span className="ml-auto font-mono text-[11px] font-bold text-emerald-700">
                  ✓ En stock
                </span>
              )}
            </div>
            {fetchedLabel && (
              <p className="mt-1 font-mono text-[10px] text-[#786e65]">
                Precio y disponibilidad en Amazon.es actualizados el {fetchedLabel}. Pueden variar.
              </p>
            )}
          </div>
        )}

        {/* Out-of-stock amber alert + automatic in-stock SearchItems alternatives */}
        {isEsLive && activeOutOfStock && (
          <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
            <p className="font-bold">⚠️ Temporalmente sin stock en Amazon.es</p>
            {alternatives.length > 0 && (
              <div className="mt-2 space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-800">
                  Alternativas en stock ahora mismo:
                </p>
                {alternatives.map((alt) => (
                  <a
                    key={alt.asin}
                    href={alt.detail_page_url || "#"}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-white px-3 py-2 transition hover:border-[#9a6f0a]"
                  >
                    <span className="line-clamp-1 font-semibold text-[#171412]">
                      {alt.title || alt.asin}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-700">
                      {alt.price_display ? `${alt.price_display} · ` : ""}✓ En stock →
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Interactive Variations Selector (GetVariations) when variations.length > 1 */}
        {isEsLive && variations.length > 1 && (
          <div className="mt-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e47]">
              Formatos / versiones en Amazon.es:
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {variations.slice(0, 6).map((v) => {
                const isSelected = (selectedVariation?.asin || liveItem?.asin) === v.asin;
                return (
                  <button
                    key={v.asin}
                    type="button"
                    onClick={() => {
                      setSelectedVariation(v);
                      setImgError(false);
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                      isSelected
                        ? "border-[#171412] bg-[#171412] text-[#f7ebd2]"
                        : "border-[#e0d6c6] bg-white text-[#3b342e] hover:border-[#9a6f0a]"
                    }`}
                  >
                    {v.label}
                    {v.price_display ? ` (${v.price_display})` : ""}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <ul className="mt-4 space-y-1.5 text-sm text-[#3b342e]">
          {item.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-0.5 text-[#9a6f0a]">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <AmazonButton
          queryES={item.queryES}
          queryUS={item.queryUS}
          asinES={item.asinES}
          asinUS={item.asinUS}
          liveUrl={activeLiveUrl}
          regionOverride={region}
          onRegionChange={handleRegionChange}
          label={item.ctaLabel || "Ver precio en Amazon"}
          compact={compact}
        />
      </div>
    </aside>
  );
}
