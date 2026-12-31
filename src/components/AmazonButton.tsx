"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  liveUrl,
  regionOverride,
  onRegionChange,
  label = "Ver precio en Amazon",
  compact = false,
}: {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  liveUrl?: string | null;
  regionOverride?: AmazonStoreRegion;
  onRegionChange?: (region: AmazonStoreRegion) => void;
  label?: string;
  compact?: boolean;
}) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    if (!regionOverride) {
      setInternalRegion(detectUserAmazonRegion());
    }
  }, [regionOverride]);

  const region = regionOverride ?? internalRegion;
  const altRegion: AmazonStoreRegion = region === "ES" ? "US" : "ES";

  const url =
    region === "ES" && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);

  const handleToggleRegion = () => {
    if (onRegionChange) {
      onRegionChange(altRegion);
    } else {
      setInternalRegion(altRegion);
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "" : "mt-3"}`}>
      <a
        href={url}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#9a6f0a] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:from-[#171412] hover:to-[#5c2434] ${
          compact ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm"
        }`}
      >
        <span>{label}</span>
        <span className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-[10px]">
          {region === "ES" ? "Amazon.es" : "Amazon.com"}
        </span>
      </a>
      <button
        type="button"
        onClick={handleToggleRegion}
        className="rounded-lg border border-[#e0d6c6] bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#574e47] transition hover:border-[#9a6f0a] hover:text-[#171412]"
        title={`Cambiar a ${altRegion === "ES" ? "Amazon España" : "Amazon USA / LatAm"}`}
      >
        Cambiar a {altRegion === "ES" ? "ES" : "US/LatAm"}
      </button>
    </div>
  );
}
