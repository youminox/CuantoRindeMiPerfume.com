"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_TAG_ES,
  buildAmazonUrl,
  detectUserAmazonRegion,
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
import type { ArticleProduct } from "@/lib/types";

interface ResolvedProductLive {
  primary: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonLiveVariation[];
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: {
  products: ArticleProduct[];
  heading: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByIdx, setLiveByIdx] = useState<Record<number, ResolvedProductLive>>({});
  const [selectedVarByIdx, setSelectedVarByIdx] = useState<Record<number, AmazonLiveVariation>>({});
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const queryFingerprint = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES}`).join("::"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;
    let active = true;

    const asins = products
      .map((p) => p.asinES)
      .filter((a): a is string => Boolean(a && /^[A-Z0-9]{10}$/i.test(a)));
    const searchQueries = products.map((p) => p.queryES).filter(Boolean);
    const firstAsin = asins[0];

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: firstAsin,
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
    }).then((res) => {
      if (!active || !res.ok) return;

      const resolved: Record<number, ResolvedProductLive> = {};
      let firstResolvedIdx = -1;
      let firstResolvedAsin = "";

      products.forEach((prod, idx) => {
        const byAsin = prod.asinES ? res.items[prod.asinES.toUpperCase()] : null;
        const hits = res.searches[prod.queryES] || [];
        const primary = byAsin || pickPrimaryLiveItem(hits);
        const alts = primary?.is_out_of_stock
          ? pickInStockAlternatives(hits, primary.asin, 2)
          : [];
        const initialVars =
          idx === 0 && res.variations && res.variations.length > 1 ? res.variations : [];

        resolved[idx] = {
          primary,
          alternatives: alts,
          variations: initialVars,
        };

        if (firstResolvedIdx === -1 && primary?.asin && initialVars.length === 0) {
          firstResolvedIdx = idx;
          firstResolvedAsin = primary.asin;
        }
      });

      setLiveByIdx(resolved);

      if (firstResolvedIdx >= 0 && firstResolvedAsin) {
        fetchAmazonVariations(firstResolvedAsin, "ES", AMAZON_TAG_ES).then((vRes) => {
          if (!active || !vRes.live || vRes.variations.length <= 1) return;
          setLiveByIdx((prev) => ({
            ...prev,
            [firstResolvedIdx]: {
              ...(prev[firstResolvedIdx] || {
                primary: null,
                alternatives: [],
                variations: [],
              }),
              variations: vRes.variations,
            },
          }));
        });
      }
    });

    return () => {
      active = false;
    };
  }, [region, queryFingerprint, products]);

  const anyLivePriceInEs = useMemo(() => {
    if (region !== "ES") return false;
    return products.some((_, idx) => {
      const sel = selectedVarByIdx[idx];
      const live = liveByIdx[idx]?.primary;
      return Boolean(sel?.price_display || live?.price_display);
    });
  }, [region, products, liveByIdx, selectedVarByIdx]);

  const latestFetchedLabel = useMemo(() => {
    if (!anyLivePriceInEs) return null;
    for (let i = 0; i < products.length; i++) {
      const ts = liveByIdx[i]?.primary?.fetched_at;
      const formatted = formatFetchedAtEs(ts);
      if (formatted) return formatted;
    }
    return null;
  }, [anyLivePriceInEs, products, liveByIdx]);

  if (!products || products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="!mb-0">{heading}</h2>
        <div className="flex flex-wrap items-center gap-2">
          {/* Cards / Comparison Table Toggle */}
          <div
            className="inline-flex rounded-xl border border-[#e0d6c6] bg-white p-1"
            role="tablist"
            aria-label="Modo de visualización de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                viewMode === "cards"
                  ? "bg-[#171412] text-[#f7ebd2]"
                  : "text-[#574e47] hover:text-[#171412]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                viewMode === "table"
                  ? "bg-[#171412] text-[#f7ebd2]"
                  : "text-[#574e47] hover:text-[#171412]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRegion(region === "ES" ? "US" : "ES")}
            className="rounded-xl border border-[#e0d6c6] bg-[#faf7f2] px-3 py-2 font-mono text-[11px] font-bold text-[#3b342e] transition hover:border-[#9a6f0a]"
          >
            Tienda: {region === "ES" ? "Amazon.es" : "Amazon.com"} ⇄
          </button>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e8e0d4] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#171412] text-xs uppercase tracking-wider text-[#f7ebd2]">
              <tr>
                <th className="px-4 py-3 font-mono font-bold">Modelo</th>
                <th className="px-4 py-3 font-mono font-bold">Perfil / Fijación</th>
                <th className="px-4 py-3 font-mono font-bold">Punto Fuerte</th>
                {anyLivePriceInEs && (
                  <th className="px-4 py-3 font-mono font-bold">Amazon.es Hoy</th>
                )}
                <th className="px-4 py-3 font-mono font-bold">Enlace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe8dc]">
              {products.map((prod, idx) => {
                const live = region === "ES" ? liveByIdx[idx]?.primary : null;
                const selVar = region === "ES" ? selectedVarByIdx[idx] : undefined;
                const imgUrl =
                  selVar?.image_url || live?.image_medium_url || live?.image_large_url || null;
                const priceDisplay =
                  region === "ES"
                    ? selVar?.price_display ?? live?.price_display ?? null
                    : null;
                const listPrice =
                  region === "ES"
                    ? selVar?.list_price_display ?? live?.list_price_display ?? null
                    : null;
                const savingsPct =
                  region === "ES"
                    ? selVar?.savings_percentage ?? live?.savings_percentage ?? null
                    : null;
                const isOut =
                  region === "ES"
                    ? selVar
                      ? selVar.is_out_of_stock
                      : Boolean(live?.is_out_of_stock)
                    : false;
                const inStock =
                  region === "ES"
                    ? selVar
                      ? selVar.in_stock
                      : Boolean(live?.in_stock)
                    : false;
                const ctaHref =
                  region === "ES" && (selVar?.detail_page_url || live?.detail_page_url)
                    ? selVar?.detail_page_url || live?.detail_page_url || "#"
                    : buildAmazonUrl(
                        {
                          queryES: prod.queryES,
                          queryUS: prod.queryUS,
                          asinES: prod.asinES,
                          asinUS: prod.asinUS,
                        },
                        region
                      );

                return (
                  <tr key={`${prod.name}-${idx}`} className={idx % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {imgUrl && !failedImages[idx] && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#efe8dc] bg-white p-1">
                            <img
                              src={imgUrl}
                              alt={prod.name}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [idx]: true }))
                              }
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <span className="inline-block rounded bg-[#f7ebd2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#7a5407]">
                            #{idx + 1} {prod.badge ? `· ${prod.badge}` : ""}
                          </span>
                          <p className="!my-0.5 font-display text-sm font-extrabold text-[#171412]">
                            {prod.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4f463f]">
                      <div className="font-semibold text-[#5c2434]">{prod.bestFor}</div>
                      {(prod.concentration || prod.longevity) && (
                        <div className="mt-0.5 font-mono text-[11px] text-[#786e65]">
                          {[prod.concentration, prod.longevity].filter(Boolean).join(" · ")}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#3b342e]">
                      {prod.pros?.[0] || prod.keySpecs?.[0] || prod.bestFor}
                    </td>
                    {anyLivePriceInEs && (
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {isOut ? (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                            Sin stock
                          </span>
                        ) : priceDisplay ? (
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-display text-base font-extrabold text-[#171412]">
                                {priceDisplay}
                              </span>
                              {typeof savingsPct === "number" && savingsPct > 0 && (
                                <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{savingsPct}%
                                </span>
                              )}
                            </div>
                            {listPrice && listPrice !== priceDisplay && (
                              <div className="font-mono text-[10px] text-[#786e65] line-through">
                                {listPrice}
                              </div>
                            )}
                            {inStock && (
                              <div className="font-mono text-[10px] font-bold text-emerald-700">
                                ✓ En stock
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="font-mono text-[11px] text-[#786e65]">Ver en tienda</span>
                        )}
                      </td>
                    )}
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <a
                        href={ctaHref}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="inline-flex items-center rounded-xl bg-gradient-to-r from-[#b8860b] to-[#9a6f0a] px-3 py-2 font-mono text-[11px] font-bold text-white transition hover:from-[#171412] hover:to-[#5c2434]"
                      >
                        Ver en {region === "ES" ? "Amazon.es" : "Amazon.com"} →
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {latestFetchedLabel && (
            <p className="!my-0 border-t border-[#efe8dc] bg-[#faf7f2] px-4 py-2 font-mono text-[10px] text-[#786e65]">
              Precios y disponibilidad de Amazon.es actualizados el {latestFetchedLabel}. Los
              precios y el stock pueden variar en Amazon.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-5 space-y-6">
          {products.map((prod, idx) => {
            const liveState = region === "ES" ? liveByIdx[idx] : undefined;
            const live = liveState?.primary ?? null;
            const alts = liveState?.alternatives ?? [];
            const vars = liveState?.variations ?? [];
            const selVar = region === "ES" ? selectedVarByIdx[idx] : undefined;

            const isEsLive = region === "ES" && Boolean(live);
            const activePrice = isEsLive
              ? selVar?.price_display ?? live?.price_display ?? null
              : null;
            const activeListPrice = isEsLive
              ? selVar?.list_price_display ?? live?.list_price_display ?? null
              : null;
            const activeSavingsPct = isEsLive
              ? selVar?.savings_percentage ?? live?.savings_percentage ?? null
              : null;
            const activeInStock = isEsLive
              ? selVar
                ? selVar.in_stock
                : Boolean(live?.in_stock)
              : false;
            const activeOutOfStock = isEsLive
              ? selVar
                ? selVar.is_out_of_stock
                : Boolean(live?.is_out_of_stock)
              : false;
            const activeImage = isEsLive
              ? selVar?.image_url || live?.image_large_url || live?.image_medium_url || null
              : null;
            const activeLiveUrl = isEsLive
              ? selVar?.detail_page_url || live?.detail_page_url || null
              : null;
            const fetchedLabel =
              isEsLive && activePrice ? formatFetchedAtEs(live?.fetched_at) : null;

            return (
              <div key={`${prod.name}-${idx}`} className="perfume-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#171412] px-3 py-1 font-mono text-[11px] font-bold text-[#f7ebd2]">
                    #{idx + 1} · {prod.badge || prod.bestFor}
                  </span>
                  {isEsLive && activePrice && (
                    <div className="flex items-center gap-2">
                      <span className="font-display text-lg font-extrabold text-[#171412]">
                        {activePrice}
                      </span>
                      {activeListPrice && activeListPrice !== activePrice && (
                        <span className="font-mono text-xs text-[#786e65] line-through">
                          {activeListPrice}
                        </span>
                      )}
                      {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                        <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          -{activeSavingsPct}%
                        </span>
                      )}
                      {activeInStock && !activeOutOfStock && (
                        <span className="font-mono text-[11px] font-bold text-emerald-700">
                          ✓ En stock
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div
                  className={`mt-4 grid gap-5 ${
                    activeImage && !failedImages[idx] ? "sm:grid-cols-12 sm:items-start" : ""
                  }`}
                >
                  {activeImage && !failedImages[idx] && (
                    <div className="min-w-0 sm:col-span-4">
                      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#efe8dc] bg-white p-3">
                        <img
                          src={activeImage}
                          alt={live?.title || prod.name}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [idx]: true }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </div>
                  )}

                  <div className={activeImage && !failedImages[idx] ? "min-w-0 sm:col-span-8" : ""}>
                    <h3 className="!mt-0 !mb-1 text-xl font-extrabold text-[#171412]">
                      {prod.name}
                    </h3>
                    <p className="!mb-3 text-xs font-semibold text-[#5c2434]">
                      Ideal para: {prod.bestFor}
                      {prod.concentration ? ` · ${prod.concentration}` : ""}
                      {prod.longevity ? ` · Duración: ${prod.longevity}` : ""}
                    </p>
                    <p className="text-sm leading-relaxed text-[#3b342e]">{prod.analysis}</p>
                  </div>
                </div>

                {/* Legal live timestamp (only ES + live price) */}
                {fetchedLabel && (
                  <p className="!mb-0 mt-2 font-mono text-[10px] text-[#786e65]">
                    Precio y disponibilidad en Amazon.es actualizados el {fetchedLabel}. Sujetos a
                    cambios en Amazon.
                  </p>
                )}

                {/* Out-of-stock amber alert + automatic in-stock SearchItems alternatives */}
                {isEsLive && activeOutOfStock && (
                  <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                    <p className="!mb-1 font-bold">⚠️ Temporalmente sin stock en Amazon.es</p>
                    {alts.length > 0 && (
                      <div className="mt-2 space-y-1.5">
                        <p className="!mb-1 font-mono text-[10px] uppercase tracking-wider text-amber-800">
                          Alternativas disponibles en stock ahora mismo:
                        </p>
                        {alts.map((alt) => (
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

                {/* Interactive GetVariations selector when variations.length > 1 */}
                {isEsLive && vars.length > 1 && (
                  <div className="mt-4">
                    <p className="!mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e47]">
                      Selecciona formato / versión disponible en Amazon.es:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {vars.slice(0, 6).map((v) => {
                        const isSelected = (selVar?.asin || live?.asin) === v.asin;
                        return (
                          <button
                            key={v.asin}
                            type="button"
                            onClick={() => {
                              setSelectedVarByIdx((prev) => ({ ...prev, [idx]: v }));
                              setFailedImages((prev) => ({ ...prev, [idx]: false }));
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

                {prod.keySpecs?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {prod.keySpecs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-lg border border-[#e8e0d4] bg-[#faf7f2] px-2.5 py-1 font-mono text-[11px] text-[#3b342e]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <p className="!mb-1.5 font-mono text-[11px] font-bold uppercase text-emerald-900">
                      Puntos fuertes
                    </p>
                    <ul className="space-y-1 text-xs text-emerald-950">
                      {(prod.pros || []).map((pro) => (
                        <li key={pro}>✓ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4">
                    <p className="!mb-1.5 font-mono text-[11px] font-bold uppercase text-rose-900">
                      Puntos a considerar
                    </p>
                    <ul className="space-y-1 text-xs text-rose-950">
                      {(prod.cons || []).map((con) => (
                        <li key={con}>✕ {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4">
                  <AmazonButton
                    queryES={prod.queryES}
                    queryUS={prod.queryUS}
                    asinES={prod.asinES}
                    asinUS={prod.asinUS}
                    liveUrl={activeLiveUrl}
                    regionOverride={region}
                    onRegionChange={setRegion}
                    label={`Ver ${prod.name} en Amazon`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
