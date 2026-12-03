import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Heart,
  Star,
  ShieldCheck,
  CircleHelp,
  Plus,
  ChevronDown,
  ChefHat,
  ClipboardCheck,
  Mail,
  Smartphone,
  Headphones,
  ArrowRight,
  ArrowUp,
  Globe,
} from "lucide-react";
import { LOGO_URL, TESTIMONIALS, type Lang } from "@/config/site";
import gift from "@/assets/gift.webp";
import santaHat from "@/assets/santa-hat.webp";
import pineBranch from "@/assets/pine-branch.webp";
import village from "@/assets/christmas-village.webp";

export function SectionTitle({ icon: Icon, children, sub }: { icon: typeof Heart; children: string; sub?: string }) {
  return (
    <div className="px-4 text-center">
      <h2 className="flex items-center justify-center gap-2 font-script text-[1.75rem] leading-tight text-cocoa md:text-4xl">
        <Icon className="h-6 w-6 shrink-0 animate-icon-breathe text-tomato md:h-8 md:w-8" strokeWidth={2} />
        <span className="text-shimmer">{children}</span>
      </h2>
      {sub && <p className="mt-1 text-sm font-semibold text-cocoa/80 md:text-base">{sub}</p>}
    </div>
  );
}

/** "Offer a cooking gift!" / "Offrez un cadeau gourmand !" full-width crimson banner. */
export function GiftBanner({ lang }: { lang: Lang }) {
  const copy =
    lang === "fr"
      ? {
          title: "Offrez un cadeau gourmand !",
          sub: "Une carte cadeau pour partager votre passion de la bonne cuisine",
          cta: "Offrir un e-book",
        }
      : {
          title: "Offer a cooking gift!",
          sub: "A gift card to share your passion for good food",
          cta: "Gift an e-book",
        };
  return (
    <section className="relative mt-12 w-full overflow-hidden bg-gift-grad py-10 text-cream shadow-cover sm:py-14">
      {/* Top soft cream wave */}
      <svg viewBox="0 0 1440 54" preserveAspectRatio="none" className="pointer-events-none absolute -top-px left-0 h-5 w-full text-background sm:h-8">
        <path fill="currentColor" d="M0,0 L1440,0 L1440,24 C1080,58 720,4 360,36 C180,50 60,38 0,24 Z" />
      </svg>
      {/* Side pine branches framing the banner */}
      <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -left-8 -top-4 w-32 opacity-95 sm:w-44" />
      <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -right-8 -top-4 w-32 -scale-x-100 opacity-95 sm:w-44" />
      <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6 w-36 -scale-x-100 rotate-12 opacity-90 sm:w-48" />

      <div className="relative z-10 mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        <div className="relative shrink-0">
          <img
            src={gift}
            alt=""
            width={816}
            height={816}
            decoding="async"
            className="h-28 w-28 animate-gift drop-shadow-2xl sm:h-40 sm:w-40"
          />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-script text-2xl leading-tight text-cream text-glow sm:text-4xl">{copy.title}</h2>
          <p className="mt-1.5 text-xs font-semibold text-cream/90 sm:text-base">
            {copy.sub} <span className="emoji">❤️</span>
          </p>
          <a
            href="#packs"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-cocoa-deep/75 px-5 py-2.5 text-xs font-extrabold text-cream ring-1 ring-cream/70 shadow-soft transition hover:bg-cream hover:text-cocoa sm:px-6 sm:text-sm"
          >
            {copy.cta} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Bottom soft cream wave */}
      <svg viewBox="0 0 1440 54" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-px left-0 h-5 w-full text-background sm:h-8">
        <path fill="currentColor" d="M0,26 C360,60 720,4 1080,36 C1260,50 1380,38 1440,26 L1440,54 L0,54 Z" />
      </svg>
    </section>
  );
}

/** Customer testimonials with Santa hat perched on top-right of the avatar circle. */
export function Reviews({ lang, title, sub }: { lang: Lang; title: string; sub: string }) {
  const pages = Math.ceil(TESTIMONIALS.length / 3);
  const [page, setPage] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPage((p) => (p + 1) % pages), 6000);
    return () => clearInterval(id);
  }, [pages]);
  const shown = TESTIMONIALS.slice(page * 3, page * 3 + 3);
  return (
    <section id="avis" className="scroll-mt-24 pt-6">
      <SectionTitle icon={Heart} sub={sub}>{title}</SectionTitle>
      <div key={page} className="mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-2 px-3 animate-fade-up sm:gap-5">
        {shown.map((r) => (
          <figure
            key={r.name}
            className="motion-card relative flex flex-col items-center rounded-2xl bg-card px-2 pb-4 pt-5 text-center shadow-soft ring-1 ring-border sm:px-5 sm:py-6"
          >
            {/* Avatar circle with Santa hat perched on the circle's top-right edge */}
            <div className="relative mt-4">
              <img
                src={r.avatar}
                alt={r.name}
                width={160}
                height={160}
                decoding="async"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-sun sm:h-20 sm:w-20"
              />
              <img
                src={santaHat}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -left-[12%] -top-[36%] w-[115%] max-w-none -rotate-[10deg] drop-shadow-md"
              />
            </div>
            <div className="mt-2.5 flex gap-0.5">
              {Array.from({ length: r.rating }, (_, k) => (
                <Star key={k} className="h-3 w-3 fill-sun text-sun sm:h-4 sm:w-4" />
              ))}
            </div>
            <blockquote className="mt-2 flex-1 text-[0.68rem] leading-snug text-cocoa sm:text-sm">
              “{r.text[lang]}”
            </blockquote>
            <figcaption className="mt-3 text-[0.7rem] font-extrabold text-cocoa sm:text-sm">
              {r.name} <span className="emoji">{r.flag}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-1.5">
        {Array.from({ length: pages }, (_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`${k + 1}`}
            onClick={() => setPage(k)}
            className={`h-2 rounded-full transition-all ${k === page ? "w-6 bg-cocoa" : "w-2 bg-cocoa/25"}`}
          />
        ))}
      </div>
    </section>
  );
}

/** Guarantee seal card + FAQ accordion matching Column 2 middle of the mockup. */
export function GuaranteeAndFaq({
  guarTitle,
  guarSub,
  guarText,
  days,
  guarantee,
  faqTitle,
  faqSub,
  faq,
  more,
  less,
}: {
  guarTitle: string;
  guarSub: string;
  guarText: string;
  days: string;
  guarantee: string;
  faqTitle: string;
  faqSub: string;
  faq: readonly (readonly [string, string])[];
  more: string;
  less: string;
}) {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [faqAll, setFaqAll] = useState(false);

  return (
    <>
      {/* GUARANTEE */}
      <section className="mx-auto mt-10 max-w-3xl px-4">
        <div className="motion-card flex items-center gap-4 rounded-3xl bg-secondary px-5 py-5 shadow-soft ring-1 ring-border sm:px-7">
          <div className="flex-1">
            <p className="flex items-center gap-2 font-script text-2xl text-cocoa sm:text-3xl">
              <ShieldCheck className="h-7 w-7 fill-cocoa text-cream" />
              {guarTitle}
            </p>
            <p className="mt-1 text-sm font-extrabold text-cocoa">{guarSub}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-cocoa/80 sm:text-sm">{guarText}</p>
          </div>
          {/* Golden 14-day guarantee seal with red ribbons */}
          <div className="relative shrink-0 pb-3">
            <span aria-hidden="true" className="absolute bottom-0 left-3.5 h-6 w-4 -rotate-12 bg-tomato shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)]" />
            <span aria-hidden="true" className="absolute bottom-0 right-3.5 h-6 w-4 rotate-12 bg-tomato shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)]" />
            <div className="relative grid h-20 w-20 animate-badge place-items-center rounded-full bg-sun text-center text-cocoa shadow-gold ring-4 ring-gold sm:h-24 sm:w-24">
              <div className="grid h-[4.4rem] w-[4.4rem] place-items-center rounded-full border-2 border-dashed border-cocoa/35 leading-none sm:h-[5.2rem] sm:w-[5.2rem]">
                <div>
                  <p className="text-2xl font-black sm:text-3xl">14</p>
                  <p className="text-[0.52rem] font-extrabold uppercase tracking-tight sm:text-[0.6rem]">{days}</p>
                  <p className="text-[0.46rem] font-bold uppercase tracking-tight sm:text-[0.52rem]">{guarantee}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-12 scroll-mt-24">
        <SectionTitle icon={CircleHelp} sub={faqSub}>{faqTitle}</SectionTitle>
        <div className="mx-auto mt-6 max-w-3xl px-4">
          <div className="flex flex-col gap-2.5 rounded-3xl bg-secondary/75 p-3 shadow-soft ring-1 ring-border">
            {faq.slice(0, faqAll ? undefined : 5).map(([q, a], i) => (
              <div key={q} className="rounded-2xl bg-card shadow-soft ring-1 ring-border/80">
                <button
                  type="button"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}
                  className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-bold text-cocoa"
                >
                  {q}
                  <Plus className={`h-4 w-4 shrink-0 text-cocoa/75 transition-transform ${faqOpen === i ? "rotate-45" : ""}`} />
                </button>
                {faqOpen === i && <p className="animate-fade-up px-5 pb-4 text-sm text-cocoa/80">{a}</p>}
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                setFaqAll((v) => !v);
                if (faqAll && faqOpen !== null && faqOpen >= 5) setFaqOpen(null);
              }}
              aria-expanded={faqAll}
              className="mx-auto mt-1 inline-flex items-center gap-1.5 rounded-full bg-sun px-5 py-2 text-sm font-extrabold text-cocoa shadow-soft transition hover:scale-105"
            >
              {faqAll ? less : more}
              <ChevronDown className={`h-4 w-4 transition-transform ${faqAll ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

const SOCIAL_ICONS = [
  {
    label: "TikTok",
    path: "M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z",
  },
  {
    label: "Instagram",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  },
  {
    label: "YouTube",
    path: "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3L10 15Z",
  },
  {
    label: "Pinterest",
    path: "M12.02 2C6.49 2 3 5.71 3 9.75c0 1.88.99 4.22 2.57 4.96.24.11.37.06.43-.17.04-.17.27-1.1.38-1.52.03-.13.02-.24-.09-.37-.53-.64-.95-1.8-.95-2.89 0-2.8 2.12-5.5 5.73-5.5 3.12 0 5.31 2.13 5.31 5.17 0 3.44-1.74 5.82-4 5.82-1.25 0-2.18-1.03-1.88-2.3.36-1.51 1.05-3.14 1.05-4.23 0-.98-.52-1.79-1.61-1.79-1.27 0-2.3 1.32-2.3 3.08 0 1.12.38 1.88.38 1.88s-1.26 5.34-1.49 6.32c-.39 1.68.05 4.4.09 4.64.02.13.18.17.26.07.11-.14 1.48-2.19 1.86-3.65l.71-2.7c.37.71 1.46 1.3 2.61 1.3 3.43 0 5.91-3.16 5.91-7.09C19.98 5.2 16.59 2 12.02 2Z",
  },
];

/** Column 3: Why Choose Délices Maison + Family CTA card (with Santa hat) + Festive Footer. */
export function WhyAndFooter({
  lang,
  whyTitle,
  why,
  readyTitle,
  readySub,
  readyCta,
  nav,
  navIds,
  motto,
  rights,
  topLabel,
}: {
  lang: Lang;
  whyTitle: string;
  why: readonly string[];
  readyTitle: string;
  readySub: string;
  readyCta: string;
  nav: readonly string[];
  navIds: readonly string[];
  motto: string;
  rights: string;
  topLabel: string;
}) {
  const whyIcons = [ClipboardCheck, Mail, Smartphone, Headphones];
  const otherLang: Lang = lang === "fr" ? "en" : "fr";
  return (
    <>
      {/* WHY CHOOSE */}
      <section className="pt-6">
        <SectionTitle icon={ChefHat}>{whyTitle}</SectionTitle>
        <div className="mx-auto mt-6 flex max-w-xl flex-col gap-3 px-4">
          {why.map((label, i) => {
            const Icon = whyIcons[i];
            if (!Icon) return null;
            return (
              <div
                key={label}
                className="motion-card flex items-center gap-4 rounded-2xl bg-card px-4 py-3 text-sm font-bold text-cocoa shadow-soft ring-1 ring-border"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cocoa text-cream shadow-soft">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </div>
            );
          })}
        </div>

        {/* FAMILY CTA CARD WITH SANTA HAT ON TOP-RIGHT CORNER */}
        <div className="mx-auto mt-10 max-w-xl px-4">
          <div className="relative rounded-[2rem] bg-card px-6 py-8 text-center shadow-cover ring-1 ring-gold/50">
            <img
              src={santaHat}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-8 h-16 w-20 rotate-[10deg] drop-shadow-lg sm:-right-5 sm:-top-10 sm:h-20 sm:w-24"
            />
            <Heart className="mx-auto h-9 w-9 animate-icon-breathe text-tomato" strokeWidth={2.2} />
            <h2 className="mt-3 font-script text-3xl leading-tight text-cocoa sm:text-4xl">{readyTitle}</h2>
            <p className="mt-2.5 text-sm font-semibold text-cocoa/80">{readySub}</p>
            <a
              href="#packs"
              className="mt-5 inline-flex animate-cta items-center gap-2 rounded-full bg-sun px-7 py-3.5 text-sm font-extrabold text-cocoa shadow-gold transition hover:scale-105 sm:text-base"
            >
              {readyCta} <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* FESTIVE FOOTER */}
      <footer className="relative mt-14 overflow-hidden bg-cocoa-grad text-center text-cream">
        {/* Curved top wave from cream page into crimson footer */}
        <svg viewBox="0 0 1440 68" preserveAspectRatio="none" className="pointer-events-none block h-8 w-full text-background sm:h-12">
          <path fill="currentColor" d="M0,0 L1440,0 L1440,22 C1120,66 320,66 0,22 Z" />
        </svg>

        {/* Pine branches framing the centered logo medallion */}
        <div className="relative mx-auto max-w-4xl px-5 pt-4">
          <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -left-8 -top-4 w-36 opacity-90 sm:w-48" />
          <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -right-8 -top-4 w-36 -scale-x-100 opacity-90 sm:w-48" />

          <div className="relative mx-auto inline-flex items-center justify-center rounded-full bg-cream p-1.5 shadow-gold ring-4 ring-gold/80">
            <img
              src={LOGO_URL}
              alt="Délices Maison"
              width={512}
              height={512}
              decoding="async"
              className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
            />
          </div>

          <p className="mt-4 font-script text-3xl text-cream text-glow sm:text-4xl">Délices Maison</p>
          <p className="mt-1 text-sm font-semibold text-cream/90">{motto}</p>

          {/* Social circle icons */}
          <div className="mt-5 flex items-center justify-center gap-3.5">
            {SOCIAL_ICONS.map((s) => (
              <a
                key={s.label}
                href="#packs"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-cream text-cocoa shadow-soft transition hover:scale-110"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>

          <div className="mx-auto my-6 h-px max-w-md bg-cream/25" />

          <nav className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
            {nav.map((n, i) => (
              <span key={n} className="flex items-center gap-3">
                {i > 0 && <span className="text-cream/40">|</span>}
                <a href={navIds[i]} className="transition hover:text-sun">{n}</a>
              </span>
            ))}
          </nav>

          {/* Language switcher pill matching the mockup */}
          <div className="mt-5 flex justify-center">
            <Link
              to={otherLang === "fr" ? "/fr" : "/en"}
              className="inline-flex items-center gap-2 rounded-full bg-cocoa-deep/80 px-4 py-2 text-xs font-bold text-cream ring-1 ring-cream/35 transition hover:bg-cream hover:text-cocoa"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === "fr" ? "🇫🇷 Français → English" : "🇬🇧 English → Français"}</span>
            </Link>
          </div>

          <p className="mt-5 text-xs text-cream/75">© {new Date().getFullYear()} Délices Maison. {rights}</p>
        </div>

        {/* Full-bleed snowy Christmas village blending seamlessly at the bottom */}
        <div className="relative mt-6 w-full">
          <img
            src={village}
            alt=""
            width={1680}
            height={944}
            decoding="async"
            className="h-56 w-full object-cover object-bottom sm:h-72 md:h-80"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-footer-fade" />
          <a
            href="#top"
            aria-label={topLabel}
            className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-cocoa-deep/75 text-cream ring-1 ring-cream/40 backdrop-blur-sm transition hover:scale-110"
          >
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>
      </footer>
    </>
  );
}