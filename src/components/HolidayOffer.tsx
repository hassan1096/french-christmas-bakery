import { useEffect, useState } from "react";
import { TreePine, Timer, X, ArrowRight } from "lucide-react";
import type { Lang } from "@/config/site";
import { countdown, promotionActive } from "@/lib/shop-rules";
import gift from "@/assets/gift.webp";
import garlandBanner from "@/assets/garland-banner.webp";
import specialBg from "@/assets/christmas-special-bg.webp";
import badge40 from "@/assets/christmas-offer-40-cream-logo.png.asset.json";

const L = {
  fr: {
    special: "Spécial Noël",
    title: "Joyeux Noël",
    packs: "sur les packs 40 & 60",
    limited: "Offre limitée · reste :",
    deadline: "Jusqu’au 26 décembre inclus · heure de Paris",
    units: ["Heures", "Minutes", "Secondes"],
    close: "Fermer l'offre",
    cta: "Découvrir maintenant",
    modalCta: "Voir les packs en promo",
  },
  en: {
    special: "Christmas Special",
    title: "Merry Christmas",
    packs: "on all packs 40 & 60",
    limited: "Limited time · remaining:",
    deadline: "Through December 26 · Paris time",
    units: ["Hours", "Minutes", "Seconds"],
    close: "Close offer",
    cta: "Discover now",
    modalCta: "See the discounted packs",
  },
};

export function CountdownBoxes({
  now,
  lang,
  size = "md",
}: {
  now: number | null;
  lang: Lang;
  size?: "sm" | "md";
}) {
  const v = now === null ? ["--", "--", "--"] : countdown(now);
  const box = size === "sm" ? "min-w-[2.6rem] px-1.5 py-1" : "min-w-[3.7rem] px-2.5 py-2";
  const num = size === "sm" ? "text-lg" : "text-2xl sm:text-3xl";
  const lab = size === "sm" ? "text-[0.55rem]" : "text-[0.65rem] sm:text-xs";
  return (
    <div className="flex justify-center gap-2" role="timer" aria-live="off">
      {v.map((n, i) => (
        <div key={i} className={`${box} rounded-xl bg-cream text-center text-cocoa shadow-soft ring-1 ring-gold/60`}>
          <span key={n} className={`block animate-tick font-black leading-none tabular-nums ${num}`}>{n}</span>
          <span className={`mt-0.5 block font-bold uppercase tracking-tight ${lab}`}>{L[lang].units[i]}</span>
        </div>
      ))}
    </div>
  );
}

/** Sticky compact countdown bar shown during the Christmas promotion. */
export function TimerBar({ lang, now }: { lang: Lang; now: number | null }) {
  if (now === null || !promotionActive(now)) return null;
  const t = L[lang];
  return (
    <div className="sticky top-0 z-40 bg-background/95 px-2 py-1.5 backdrop-blur-sm">
      <a href="#packs" className="relative mx-auto flex max-w-5xl items-center justify-between gap-2 overflow-hidden rounded-2xl bg-cocoa-grad px-3 py-1.5 shadow-soft sm:px-5">
        <span className="absolute inset-x-0 bottom-0 h-1 bg-gold-rim" />
        <div className="flex min-w-0 items-center gap-2">
          <TreePine className="hidden h-8 w-8 shrink-0 text-cream sm:block" />
          <div className="leading-none">
            <p className="text-[0.55rem] font-extrabold uppercase tracking-wider text-cream sm:text-xs">{t.special}</p>
            <p className="font-script text-lg text-cream sm:text-2xl">{t.title}</p>
          </div>
          <div className="bg-brush shrink-0 px-2.5 py-1 text-center text-cocoa sm:px-4">
            <p className="text-base font-black leading-none sm:text-2xl">-40%</p>
            <p className="text-[0.45rem] font-extrabold uppercase sm:text-[0.58rem]">{t.packs}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <CountdownBoxes now={now} lang={lang} size="sm" />
          <img src={gift} alt="" width={816} height={816} className="hidden h-12 w-12 animate-gift lg:block" />
        </div>
      </a>
    </div>
  );
}

const FLAKES = [
  [4, 13, -4, 13, "text-sun/60"], [12, 17, -12, 9, "text-cream/55"],
  [22, 15, -8, 14, "text-sun/45"], [34, 19, -2, 10, "text-cream/50"],
  [46, 14, -10, 12, "text-sun/55"], [58, 18, -15, 9, "text-cream/50"],
  [70, 16, -6, 14, "text-sun/45"], [82, 20, -17, 10, "text-cream/50"],
  [93, 15, -13, 14, "text-sun/50"],
] as const;

/** Gentle snowfall over the Christmas shop. */
export function Snowfall() {
  return (
    <div className="christmas-snow" aria-hidden="true">
      {FLAKES.map(([left, duration, delay, size, color], i) => (
        <span
          key={i}
          className={`christmas-flake ${color}`}
          style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s`, fontSize: `${size}px` }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

/** Opening animation: transparent -40% badge with cream Délices Maison logo. */
export function OfferModal({ lang, now }: { lang: Lang; now: number | null }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("christmas-offer-seen-v2") === "1";
    } catch { /* optional */ }
    if (!seen) setOpen(true);
  }, []);
  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("christmas-offer-seen-v2", "1");
    } catch { /* optional */ }
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!open || now === null || !promotionActive(now)) return null;
  const t = L[lang];
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4" role="dialog" aria-label={t.special}>
      <div aria-hidden="true" onClick={close} className="absolute inset-0 animate-backdrop-in bg-cocoa-deep/70 backdrop-blur-[3px]" />
      <div className="relative w-full max-w-[20rem] sm:max-w-sm">
        <button
          type="button"
          onClick={close}
          aria-label={t.close}
          className="absolute -right-1 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-cream text-cocoa shadow-cover transition hover:scale-110"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="animate-badge-drop">
          <a href="#packs" onClick={close} className="block animate-badge-swing">
            <img
              src={badge40.url}
              alt={`Délices Maison — ${t.special} -40% ${t.packs}`}
              width={582}
              height={959}
              className="mx-auto max-h-[58vh] w-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
            />
          </a>
        </div>
        <div className="mt-2 flex flex-col items-center gap-2.5 animate-fade-up [animation-delay:.9s]">
          <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-cream text-glow">
            <Timer className="h-4 w-4 text-sun" />
            {t.limited}
          </p>
          <CountdownBoxes now={now} lang={lang} size="sm" />
          <a
            href="#packs"
            onClick={close}
            className="mt-1 inline-flex animate-cta items-center gap-2 rounded-full bg-sun px-7 py-3.5 text-sm font-extrabold text-cocoa shadow-gold transition hover:scale-105"
          >
            {t.modalCta} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

/** Full-width festive Christmas pine garland divider with soft cream wave below. */
export function GarlandDivider() {
  return (
    <div className="relative mt-10 w-full overflow-hidden bg-crimson" aria-hidden="true">
      <img
        src={garlandBanner}
        alt=""
        width={1280}
        height={389}
        decoding="async"
        className="h-24 w-full object-cover object-top sm:h-36 md:h-44"
      />
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 h-7 w-full text-background sm:h-11"
      >
        <path fill="currentColor" d="M0,44 C320,4 640,68 980,26 C1180,2 1340,22 1440,38 L1440,72 L0,72 Z" />
      </svg>
    </div>
  );
}

/** Christmas Special -40% section with snow globe, golden ribbon & live countdown. */
export function ChristmasSpecialBanner({ lang, now }: { lang: Lang; now: number | null }) {
  const t = L[lang];
  return (
    <section className="mx-auto mt-12 max-w-lg px-3 sm:max-w-xl">
      <div className="relative overflow-hidden rounded-[2rem] bg-cocoa-deep shadow-cover ring-1 ring-gold/40">
        <img
          src={specialBg}
          alt=""
          width={840}
          height={1493}
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-special-fade" />
        <div className="absolute inset-x-0 top-0 flex flex-col items-center px-4 pt-7 text-center sm:pt-10">
          <p className="font-script text-3xl text-cream text-glow sm:text-5xl">{t.special}</p>
          <p className="-mt-1 font-sans text-7xl font-black leading-none tracking-tight text-gold-grad sm:text-8xl">
            -40%
          </p>
          <div className="mt-2 bg-brush px-6 py-1.5 shadow-gold sm:px-8 sm:py-2">
            <p className="text-sm font-black tracking-wide text-cocoa sm:text-lg">{t.packs}</p>
          </div>
          <div className="mt-3 flex flex-col items-center gap-1.5">
            <p className="flex items-center gap-1 text-[0.7rem] font-extrabold uppercase tracking-wider text-cream text-glow sm:text-xs">
              <Timer className="h-3.5 w-3.5 text-sun" />
              {t.limited}
            </p>
            <CountdownBoxes now={now} lang={lang} size="sm" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-16 flex justify-center px-4 sm:bottom-24">
          <a
            href="#packs"
            className="inline-flex animate-cta items-center gap-2 rounded-full bg-sun px-7 py-3.5 text-base font-extrabold text-cocoa shadow-gold transition hover:scale-105 sm:px-9 sm:py-4 sm:text-lg"
          >
            {t.cta} <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export { gift };