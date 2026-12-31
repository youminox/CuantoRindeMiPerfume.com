"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  AMAZON_TAG_ES,
  buildAmazonUrl,
  detectUserAmazonRegion,
  HOME_SHOWCASE_CATALOG,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtEs,
  pickInStockAlternatives,
  pickPrimaryLiveItem,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveMap, setLiveMap] = useState<
    Record<string, { item: AmazonLiveItem | null; alternatives: AmazonLiveItem[] }>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let active = true;

    const queries = HOME_SHOWCASE_CATALOG.map((c) => c.queryES);
    fetchAmazonBundle({
      searchQueries: queries,
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
    }).then((res) => {
      if (!active || !res.ok) return;
      const next: Record<
        string,
        { item: AmazonLiveItem | null; alternatives: AmazonLiveItem[] }
      > = {};
      for (const item of HOME_SHOWCASE_CATALOG) {
        const hits = res.searches[item.queryES] || [];
        const primary = pickPrimaryLiveItem(hits);
        next[item.id] = {
          item: primary,
          alternatives: primary?.is_out_of_stock
            ? pickInStockAlternatives(hits, primary.asin, 2)
            : [],
        };
      }
      setLiveMap(next);
    });

    return () => {
      active = false;
    };
  }, [region]);

  const anyEsPrice = useMemo(() => {
    if (region !== "ES") return false;
    return HOME_SHOWCASE_CATALOG.some((c) => Boolean(liveMap[c.id]?.item?.price_display));
  }, [region, liveMap]);

  const fetchedLabel = useMemo(() => {
    if (!anyEsPrice) return null;
    for (const c of HOME_SHOWCASE_CATALOG) {
      const f = formatFetchedAtEs(liveMap[c.id]?.item?.fetched_at);
      if (f) return f;
    }
    return null;
  }, [anyEsPrice, liveMap]);

  return (
    <section className="wrap py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
            Vitrina Seleccionada en Amazon España y América
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412]">
            Perfumes y Accesorios Esenciales para Rendir Más tus Frascos
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#574e47]">
            Atomizador recargable Travalo 5 ml, perfume icono EDP 100 ml, kit de viales decant de
            cristal y organizador acrílico para proteger tu colección lejos del baño.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-xl border border-[#e0d6c6] bg-white p-1"
            role="tablist"
            aria-label="Vista del catálogo Amazon"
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
            className="rounded-xl border border-[#e0d6c6] bg-white px-3 py-2 font-mono text-[11px] font-bold text-[#3b342e] transition hover:border-[#9a6f0a]"
          >
            {region === "ES" ? "Amazon.es" : "Amazon.com"} ⇄
          </button>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="overflow-x-auto rounded-2xl border border-[#e8e0d4] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#171412] text-xs uppercase tracking-wider text-[#f7ebd2]">
              <tr>
                <th className="px-4 py-3 font-mono font-bold">Producto</th>
                <th className="px-4 py-3 font-mono font-bold">Uso Principal</th>
                {anyEsPrice && (
                  <th className="px-4 py-3 font-mono font-bold">Amazon.es Hoy</th>
                )}
                <th className="px-4 py-3 font-mono font-bold">Enlace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe8dc]">
              {HOME_SHOWCASE_CATALOG.map((item, idx) => {
                const live = region === "ES" ? liveMap[item.id]?.item ?? null : null;
                const imgUrl = live?.image_medium_url || live?.image_large_url || null;
                const href =
                  region === "ES" && live?.detail_page_url
                    ? live.detail_page_url
                    : buildAmazonUrl(item, region);

                return (
                  <tr key={item.id} className={idx % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {imgUrl && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#efe8dc] bg-white p-1">
                            <img
                              src={imgUrl}
                              alt={item.title}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <span className="inline-block rounded bg-[#f7ebd2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#7a5407]">
                            {item.badge}
                          </span>
                          <p className="mt-0.5 font-display text-sm font-extrabold text-[#171412]">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4f463f]">{item.features[0]}</td>
                    {anyEsPrice && (
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {live?.is_out_of_stock ? (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                            Sin stock
                          </span>
                        ) : live?.price_display ? (
                          <div>
                            <span className="font-display text-base font-extrabold text-[#171412]">
                              {live.price_display}
                            </span>
                            {typeof live.savings_percentage === "number" &&
                              live.savings_percentage > 0 && (
                                <span className="ml-1.5 rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{live.savings_percentage}%
                                </span>
                              )}
                            {live.in_stock && (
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
                        href={href}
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
          {fetchedLabel && (
            <p className="border-t border-[#efe8dc] bg-[#faf7f2] px-4 py-2 font-mono text-[10px] text-[#786e65]">
              Precios y disponibilidad de Amazon.es actualizados el {fetchedLabel}. Sujetos a
              variación en Amazon.
            </p>
          )}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {HOME_SHOWCASE_CATALOG.map((item) => (
            <AmazonProductCard
              key={item.id}
              item={item}
              regionOverride={region}
              onRegionChange={setRegion}
              prefetchedItem={liveMap[item.id]?.item ?? null}
              prefetchedAlternatives={liveMap[item.id]?.alternatives ?? []}
              skipAutoFetch
            />
          ))}
        </div>
      )}
    </section>
  );
}
