"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatFetchedAtEs } from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  id: string;
  asin?: string | null;
  badge?: string | null;
  title: string;
  subtitle?: string | null;
  image_url?: string | null;
  detail_page_url: string;
  region: AmazonStoreRegion;
  live: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  availability_message?: string | null;
  fetched_at?: string | null;
  cta_label?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor de perfumería de CuantoRindeMiPerfume.com. Cuéntame cuántos ml tiene tu frasco, cuántos sprays usas al día o qué perfume original, árabe o económico estás buscando, y te ayudo al instante.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántos meses dura un perfume de 100 ml usando 5 sprays al día?",
  "¿Qué perfume árabe dura más horas con buen costo por spray?",
  "¿Qué atomizador recargable conviene para llevar perfume en avión?",
];

function ChatProductCard({
  product,
  onTrackClick,
}: {
  product: ChatRecommendedProduct;
  onTrackClick: (p: ChatRecommendedProduct) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showEsLivePrice =
    product.region === "ES" && product.live === true && Boolean(product.price_display);
  const fetchedLabel = showEsLivePrice ? formatFetchedAtEs(product.fetched_at) : null;

  return (
    <div className="rounded-2xl border border-[#e8e0d4] bg-[#fcfaf6] p-3 shadow-xs">
      <div className="flex gap-3">
        {product.image_url && !imgFailed && (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#efe8dc] bg-white p-1.5">
            <img
              src={product.image_url}
              alt={product.title}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          {product.badge && (
            <span className="inline-block rounded-full bg-[#f7ebd2] px-2 py-0.5 font-mono text-[9px] font-bold text-[#7a5407]">
              {product.badge}
            </span>
          )}
          <p className="mt-1 line-clamp-2 font-display text-xs font-extrabold leading-snug text-[#171412]">
            {product.title}
          </p>
          {product.subtitle && (
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#574e47]">
              {product.subtitle}
            </p>
          )}
        </div>
      </div>

      {showEsLivePrice && (
        <div className="mt-2 flex flex-wrap items-baseline gap-1.5 border-t border-[#efe8dc] pt-2">
          <span className="font-display text-sm font-extrabold text-[#171412]">
            {product.price_display}
          </span>
          {product.list_price_display && product.list_price_display !== product.price_display && (
            <span className="font-mono text-[10px] text-[#786e65] line-through">
              {product.list_price_display}
            </span>
          )}
          {typeof product.savings_percentage === "number" && product.savings_percentage > 0 && (
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
              -{product.savings_percentage}%
            </span>
          )}
          {product.in_stock && (
            <span className="ml-auto font-mono text-[10px] font-bold text-emerald-700">
              ✓ En stock
            </span>
          )}
        </div>
      )}

      {fetchedLabel && (
        <p className="mt-1 font-mono text-[9px] text-[#786e65]">
          Amazon.es actualizado: {fetchedLabel}
        </p>
      )}

      <a
        href={product.detail_page_url}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        onClick={() => onTrackClick(product)}
        className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#9a6f0a] px-3 py-2 text-[11px] font-bold text-white transition hover:from-[#171412] hover:to-[#5c2434]"
      >
        <span>{product.cta_label || "Ver en Amazon"}</span>
        <span className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-[9px]">
          {product.region === "ES" ? "Amazon.es" : "Amazon.com"}
        </span>
      </a>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("crmp-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    try {
      let vid = localStorage.getItem("crmp_visitor_id");
      if (!vid) {
        vid = `crmp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("crmp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(product: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: product.id,
        article_title: product.title,
        category: product.live ? "chat-amazon-live" : "chat-amazon-curated",
        target_url: product.detail_page_url,
        page_url: window.location.href,
      });
      if (typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        if (navigator.sendBeacon(CHAT_ENDPOINT, blob)) return;
      }
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recommendedProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recommendedProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder ahora mismo. Inténtalo en unos segundos o prueba nuestra Calculadora de Rendimiento de Perfumes.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo un problema temporal de conexión. Mientras tanto puedes usar la calculadora interactiva arriba.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[540px] w-[min(92vw,390px)] flex-col overflow-hidden rounded-3xl border border-[#e8e0d4] bg-[#faf7f2] shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-[#171412] via-[#2b1a20] to-[#5c2434] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8962e]/25 text-base">
                🧴
              </span>
              <div>
                <p className="font-display text-sm font-bold leading-tight">Asesor de Perfumería</p>
                <p className="font-mono text-[10px] text-[#f7ebd2]/80">
                  CuantoRindeMiPerfume.com · {region === "ES" ? "Amazon.es" : "Amazon.com"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRegion(region === "ES" ? "US" : "ES")}
                className="rounded-lg border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#f7ebd2] hover:bg-white/20"
                title="Cambiar tienda Amazon"
              >
                {region}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1 text-xs font-bold text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Cerrar chat"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            data-lenis-prevent
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm"
          >
            {messages.map((m, i) => (
              <div key={i} className="space-y-2">
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-[#171412] text-[#faf7f2]"
                      : "border border-[#e8e0d4] bg-white text-[#2c2420]"
                  }`}
                >
                  {m.content}
                </div>

                {m.role === "assistant" &&
                  m.recommended_products &&
                  m.recommended_products.length > 0 && (
                    <div className="max-w-[94%] space-y-2">
                      {m.recommended_products.map((prod) => (
                        <ChatProductCard
                          key={`${i}-${prod.id}-${prod.asin || "curated"}`}
                          product={prod}
                          onTrackClick={trackProductClick}
                        />
                      ))}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="max-w-[75%] rounded-2xl border border-[#e8e0d4] bg-white px-3.5 py-2.5 text-xs text-[#574e47]">
                Analizando notas, rendimiento y catálogo...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e8e0d4] bg-[#f4efe6] px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#d8cbb8] bg-white px-2.5 py-1 text-left text-[11px] font-medium text-[#3b342e] hover:border-[#9a6f0a] hover:text-[#9a6f0a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e8e0d4] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre sprays, perfumes o duración..."
              className="flex-1 rounded-xl border border-[#e8e0d4] bg-[#faf7f2] px-3 py-2 text-xs text-[#171412] focus:border-[#9a6f0a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#5c2434] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#171412] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#171412] to-[#5c2434] px-4 py-3 text-sm font-bold text-[#faf7f2] shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl"
          aria-label="Abrir chat de asesoría en perfumería"
        >
          <span>🧴</span>
          <span>Asesor de Perfumes</span>
        </button>
      )}
    </div>
  );
}
