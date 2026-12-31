"use client";

import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const MAX_ASINS_PER_REQUEST = 10;
const MAX_QUERIES_PER_REQUEST = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;
const DEFAULT_TIMEOUT_MS = 7500;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  country: AmazonStoreRegion;
  partner_tag: string;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

export interface AmazonVariationsResponse {
  ok: boolean;
  live: boolean;
  asin: string;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function normalizeAsin(asin: string): string {
  return asin.trim().toUpperCase();
}

function normalizeQuery(query: string): string {
  return query.trim();
}

function chunkArray<T>(list: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < list.length; i += size) {
    chunks.push(list.slice(i, i + size));
  }
  return chunks;
}

async function postAmazonEndpoint<T>(
  payload: Record<string, unknown>,
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}): Promise<AmazonBundleResponse> {
  const country: AmazonStoreRegion = params.country === "US" ? "US" : "ES";
  const partnerTag = params.partnerTag || AMAZON_TAG_ES;

  const uniqueAsins = Array.from(
    new Set(
      (params.asins || [])
        .map(normalizeAsin)
        .filter((a) => /^[A-Z0-9]{10}$/.test(a))
    )
  );
  const uniqueQueries = Array.from(
    new Set((params.searchQueries || []).map(normalizeQuery).filter(Boolean))
  );
  const cleanVariationAsin =
    params.variationAsin && /^[A-Z0-9]{10}$/.test(normalizeAsin(params.variationAsin))
      ? normalizeAsin(params.variationAsin)
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];
  let reason: string | undefined;

  if (country !== "ES") {
    return {
      ok: true,
      live: false,
      country,
      partner_tag: partnerTag,
      items,
      searches,
      dimensions,
      variations,
    };
  }

  const missingAsins: string[] = [];
  for (const asin of uniqueAsins) {
    const cached = getCached(itemCache, `${country}:${partnerTag}:${asin}`);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of uniqueQueries) {
    const cached = getCached(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariations = Boolean(cleanVariationAsin);
  if (cleanVariationAsin) {
    const cachedVars = getCached(
      variationsCache,
      `${country}:${partnerTag}:${cleanVariationAsin}`
    );
    if (cachedVars !== undefined) {
      dimensions = cachedVars.dimensions;
      variations = cachedVars.variations;
      needVariations = false;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_REQUEST);
  const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_REQUEST);
  const totalBatches = Math.max(
    asinChunks.length,
    queryChunks.length,
    needVariations ? 1 : 0
  );

  if (totalBatches > 0) {
    const batchPromises: Promise<void>[] = [];

    for (let i = 0; i < totalBatches; i++) {
      const batchAsins = asinChunks[i] || [];
      const batchQueries = queryChunks[i] || [];
      const batchVarAsin = i === 0 && needVariations ? cleanVariationAsin : "";

      const inflightKey = JSON.stringify({
        c: country,
        t: partnerTag,
        a: batchAsins,
        q: batchQueries,
        v: batchVarAsin,
      });

      let reqPromise = inFlightRequests.get(inflightKey) as
        | Promise<AmazonBundleResponse | null>
        | undefined;
      if (!reqPromise) {
        reqPromise = postAmazonEndpoint<AmazonBundleResponse>({
          action: "bundle",
          country,
          partner_tag: partnerTag,
          asins: batchAsins,
          search_queries: batchQueries,
          variation_asin: batchVarAsin || undefined,
        }).finally(() => {
          inFlightRequests.delete(inflightKey);
        });
        inFlightRequests.set(inflightKey, reqPromise);
      }

      batchPromises.push(
        reqPromise.then((res) => {
          if (!res || !res.ok) return;
          if (!reason && res.reason) reason = res.reason;

          const resItems = res.items || {};
          for (const asin of batchAsins) {
            const found = resItems[asin] || null;
            setCached(itemCache, `${country}:${partnerTag}:${asin}`, found);
            if (found) items[asin] = found;
          }

          const resSearches = res.searches || {};
          for (const q of batchQueries) {
            const list = Array.isArray(resSearches[q]) ? resSearches[q] : [];
            setCached(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`, list);
            searches[q] = list;
            for (const item of list) {
              if (item?.asin) {
                setCached(itemCache, `${country}:${partnerTag}:${item.asin}`, item);
              }
            }
          }

          if (batchVarAsin) {
            const dims = Array.isArray(res.dimensions) ? res.dimensions : [];
            const vars = Array.isArray(res.variations) ? res.variations : [];
            setCached(variationsCache, `${country}:${partnerTag}:${batchVarAsin}`, {
              dimensions: dims,
              variations: vars,
            });
            dimensions = dims;
            variations = vars;
          }
        })
      );
    }

    await Promise.all(batchPromises);
  }

  const hasAnyLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasAnyLive,
    country,
    partner_tag: partnerTag,
    reason: hasAnyLive ? undefined : reason,
    items,
    searches,
    dimensions,
    variations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonStoreRegion = "ES",
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonVariationsResponse> {
  const clean = normalizeAsin(asin);
  if (country !== "ES" || !/^[A-Z0-9]{10}$/.test(clean)) {
    return { ok: true, live: false, asin: clean, dimensions: [], variations: [] };
  }

  const cacheKey = `${country}:${partnerTag}:${clean}`;
  const cached = getCached(variationsCache, cacheKey);
  if (cached !== undefined) {
    return {
      ok: true,
      live: cached.variations.length > 0,
      asin: clean,
      dimensions: cached.dimensions,
      variations: cached.variations,
    };
  }

  const inflightKey = `var:${cacheKey}`;
  let req = inFlightRequests.get(inflightKey) as
    | Promise<AmazonVariationsResponse | null>
    | undefined;
  if (!req) {
    req = postAmazonEndpoint<AmazonVariationsResponse>({
      action: "variations",
      country,
      partner_tag: partnerTag,
      asin: clean,
    }).finally(() => {
      inFlightRequests.delete(inflightKey);
    });
    inFlightRequests.set(inflightKey, req);
  }

  const res = await req;
  if (!res || !res.ok) {
    return { ok: false, live: false, asin: clean, dimensions: [], variations: [] };
  }

  const dims = Array.isArray(res.dimensions) ? res.dimensions : [];
  const vars = Array.isArray(res.variations) ? res.variations : [];
  setCached(variationsCache, cacheKey, { dimensions: dims, variations: vars });

  return {
    ok: true,
    live: vars.length > 0,
    asin: clean,
    dimensions: dims,
    variations: vars,
    reason: res.reason,
  };
}

export function pickPrimaryLiveItem(
  results: AmazonLiveItem[] | undefined
): AmazonLiveItem | null {
  if (!Array.isArray(results) || results.length === 0) return null;
  const inStockWithPrice = results.find((r) => r.in_stock && Boolean(r.price_display));
  if (inStockWithPrice) return inStockWithPrice;
  const withImageOrPrice = results.find(
    (r) => Boolean(r.price_display) || Boolean(r.image_large_url || r.image_medium_url)
  );
  return withImageOrPrice || results[0] || null;
}

export function pickInStockAlternatives(
  results: AmazonLiveItem[] | undefined,
  excludeAsin?: string | null,
  max = 2
): AmazonLiveItem[] {
  if (!Array.isArray(results) || results.length === 0) return [];
  const excluded = (excludeAsin || "").toUpperCase();
  return results
    .filter((r) => r.asin.toUpperCase() !== excluded && r.in_stock && !r.is_out_of_stock)
    .slice(0, max);
}

export function formatFetchedAtEs(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return null;
  }
}
