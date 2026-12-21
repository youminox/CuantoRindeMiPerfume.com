export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantorindemiperfume-chat";

export const OPEN_CHAT_EVENT = "crmp-open-chat";
export const PREFILL_CALC_EVENT = "crmp-prefill-calc";

export interface PerfumeCalcPresetPayload {
  name?: string;
  bottleMl?: number;
  remainingPct?: number;
  mlPerSpray?: number;
  concentration?: "EDC" | "EDT" | "EDP" | "PARFUM" | "MIST";
  spraysPerSession?: number;
  sessionsPerDay?: number;
  daysPerWeek?: number;
  price?: number;
  currency?: "EUR" | "USD" | "MXN" | "COP" | "PEN" | "CLP";
}

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToCalculator(preset?: PerfumeCalcPresetPayload) {
  if (typeof window === "undefined") return;
  if (preset) {
    try {
      sessionStorage.setItem("crmp_calc_preset", JSON.stringify(preset));
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(PREFILL_CALC_EVENT, { detail: preset }));
  }
  const el = document.getElementById("calculadora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora/";
  }
}
