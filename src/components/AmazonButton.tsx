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
  label = "Ver precio en Amazon",
  compact = false,
}: {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  label?: string;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const url = buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const altRegion: AmazonStoreRegion = region === "ES" ? "US" : "ES";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "" : "mt-3"}`}>
      <a
        href={url}
        target="_blank"
        rel="nofollow sponsored noopener"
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
        onClick={() => setRegion(altRegion)}
        className="rounded-lg border border-[#e0d6c6] bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#574e47] transition hover:border-[#9a6f0a] hover:text-[#171412]"
        title={`Cambiar a ${altRegion === "ES" ? "Amazon España" : "Amazon USA / LatAm"}`}
      >
        Cambiar a {altRegion === "ES" ? "ES" : "US/LatAm"}
      </button>
    </div>
  );
}
