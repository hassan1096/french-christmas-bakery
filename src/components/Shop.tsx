import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChefHat,
  Zap,
  Lock,
  Headphones,
  Sparkles,
  Flame,
  Star,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Clapperboard,
  ArrowRight,
} from "lucide-react";
import { LOGO_URL, PACKS, T, VIDEOS, type Lang, type Pack } from "@/config/site";
import { money, packPrice } from "@/lib/shop-rules";
import {
  ChristmasSpecialBanner,
  GarlandDivider,
  OfferModal,
  Snowfall,
  TimerBar,
} from "@/components/HolidayOffer";
import {
  GiftBanner,
  GuaranteeAndFaq,
  Reviews,
  SectionTitle,
  WhyAndFooter,
} from "@/components/ShopSections";
import heroImg from "@/assets/christmas-hero.webp";
import previewFr from "@/assets/preview-book-fr.webp";
import previewEn from "@/assets/preview-book-en.webp";
import pineBranch from "@/assets/pine-branch.webp";
import garlandBanner from "@/assets/garland-banner.webp";

const X = {
  fr: {
    trust: ["Livraison instantanée", "Paiement sécurisé", "Support 24/7"],
    packsSub: "Recettes exclusives à télécharger immédiatement",
    buy: "Acheter maintenant",
    more: "Voir plus",
    less: "Voir moins",
    previewTitle: "Un aperçu de nos e-books",
    previewSub: "Un design clair, élégant et pensé pour la cuisine",
    videosSub: "Regardez un aperçu gourmand de nos recettes",
    reviewsSub: "Des milliers de clients conquis",
    faqSub: "Tout ce que vous devez savoir",
    whyTitle: "Pourquoi Choisir Délices Maison ?",
    why: [
      "Des recettes testées & approuvées",
      "Téléchargement instantané après paiement",
      "Compatibles sur téléphone, tablette et ordinateur",
      "Un service client réactif et à votre écoute",
    ],
    readyTitle: "Envie de régaler toute votre famille ?",
    readySub: "Faites plaisir à vos proches avec des plats faits maison qui réchauffent les cœurs.",
    readyCta: "Découvrir nos packs",
    days: "jours",
    guarantee: "garantie",
    pop: "Le plus populaire",
    top: "Retour en haut",
    nav: ["Accueil", "Recettes", "Avis", "FAQ"],
  },
  en: {
    trust: ["Instant delivery", "Secure payment", "24/7 support"],
    packsSub: "Exclusive recipes to download immediately",
    buy: "Get it now",
    more: "See more",
    less: "See less",
    previewTitle: "A preview of our e-books",
    previewSub: "Clear, elegant design made for the kitchen",
    videosSub: "Watch a tasty preview of our recipes",
    reviewsSub: "Thousands of delighted customers",
    faqSub: "Everything you need to know",
    whyTitle: "Why Choose Délices Maison?",
    why: [
      "Tested & approved recipes",
      "Instant download after payment",
      "Compatible on phone, tablet and computer",
      "Responsive customer support at your service",
    ],
    readyTitle: "Want to treat your whole family?",
    readySub: "Delight your loved ones with homemade dishes that warm the heart.",
    readyCta: "Discover our packs",
    days: "days",
    guarantee: "guarantee",
    pop: "Most Popular",
    top: "Back to top",
    nav: ["Home", "Recipes", "Reviews", "FAQ"],
  },
} as const;

const NAV_IDS = ["#top", "#packs", "#avis", "#faq"] as const;

function PackCard({ p, lang, now }: { p: Pack; lang: Lang; now: number }) {
  const x = X[lang];
  const current = packPrice(p.basePrice, p.count, now);
  const discounted = current < p.basePrice;
  return (
    <article className="motion-card relative flex flex-col items-center rounded-[1.75rem] bg-card px-2.5 pb-4 pt-3 text-center shadow-soft ring-1 ring-border sm:px-5 sm:pb-6 sm:pt-5">
      {p.featured && (
        <span className="absolute -top-3.5 left-1/2 z-10 inline-flex -translate-x-1/2 animate-badge items-center gap-1 whitespace-nowrap rounded-full bg-sun px-3 py-1 text-[0.65rem] font-black text-cocoa shadow-gold sm:text-xs">
          {x.pop} <Flame className="h-3.5 w-3.5 text-tomato" />
        </span>
      )}
      <div className="relative mt-1 w-full">
        <img
          src={`/media/cover-${p.count}-${lang}.webp`}
          alt={p.name[lang]}
          width={800}
          height={800}
          decoding="async"
          className="aspect-square w-full rounded-2xl object-cover shadow-cover"
        />
        {discounted && (
          <span className="absolute -right-1.5 -top-2 rotate-6 rounded-xl bg-tomato px-2 py-0.5 text-xs font-black text-cream shadow-soft ring-2 ring-cream sm:px-2.5 sm:py-1 sm:text-sm">
            -40%
          </span>
        )}
      </div>
      <h3 className="mt-3 font-sans text-xs font-extrabold leading-tight text-cocoa sm:text-lg">
        {T[lang].packName(p.count)}
      </h3>
      <div className="flex-1" />
      <div className="mt-2.5 flex flex-wrap items-baseline justify-center gap-1.5">
        {discounted && (
          <span className="font-price text-sm font-semibold text-cocoa/55 line-through sm:text-lg">
            {money(p.basePrice, lang)}
          </span>
        )}
        <span className="font-price text-xl font-bold text-tomato sm:text-3xl">
          {money(current, lang)}
        </span>
      </div>
      <a
        href={p.link[lang]}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-full bg-sun px-2.5 py-2 text-[0.68rem] font-extrabold text-cocoa shadow-gold transition hover:scale-[1.03] sm:px-4 sm:py-2.5 sm:text-sm"
      >
        {x.buy} <ArrowRight className="h-3.5 w-3.5 shrink-0" />
      </a>
    </article>
  );
}

function VideoCard({ src, poster, name, lang }: { src: string; poster: string; name: string; lang: Lang }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {});
    else { el.pause(); setPlaying(false); }
  };
  return (
    <div className="motion-card relative w-[calc((100%-1.5rem)/3)] shrink-0 snap-start overflow-hidden rounded-2xl bg-cocoa-deep shadow-cover ring-2 ring-cream sm:w-[calc((100%-3rem)/4)]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onEnded={() => setPlaying(false)}
        className="aspect-[3/4] w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? T[lang].pause(name) : T[lang].play(name)}
        className="absolute inset-0 grid place-items-center"
      >
        <span className={`grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-cocoa shadow-cover ring-2 ring-cocoa/80 transition sm:h-14 sm:w-14 ${playing ? "opacity-0 hover:opacity-100" : ""}`}>
          {playing ? <Pause className="h-5 w-5 fill-cocoa" /> : <Play className="ml-0.5 h-5 w-5 fill-cocoa" />}
        </span>
      </button>
      <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-cocoa-deep/95 to-transparent px-2 pb-2 pt-6 text-center text-[0.68rem] font-extrabold leading-tight text-cream sm:text-sm">
        {name}
      </p>
    </div>
  );
}

function VideoCarousel({ lang }: { lang: Lang }) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const pages = Math.ceil(VIDEOS.length / 3);
  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };
  // Auto-advance one page every 4s, looping back to the start (paused while hovered).
  const hovered = useRef(false);
  useEffect(() => {
    const id = setInterval(() => {
      const el = track.current;
      if (!el || hovered.current) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
    }, 4000);
    return () => clearInterval(id);
  }, []);
  const onScroll = () => {
    const el = track.current;
    if (el) setPage(Math.min(pages - 1, Math.round(el.scrollLeft / el.clientWidth)));
  };
  const arrow = "absolute top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-cream text-cocoa shadow-soft ring-1 ring-border transition hover:scale-110";
  return (
    <div className="relative mx-auto mt-7 max-w-4xl px-9 sm:px-12">
      <button type="button" onClick={() => go(-1)} aria-label={T[lang].prev} className={`${arrow} left-1`}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div ref={track} onScroll={onScroll} onMouseEnter={() => (hovered.current = true)} onMouseLeave={() => (hovered.current = false)} className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] sm:gap-4">
        {VIDEOS.map((v) => (
          <VideoCard key={v.src} src={v.src} poster={v.poster} name={v.name[lang]} lang={lang} />
        ))}
      </div>
      <button type="button" onClick={() => go(1)} aria-label={T[lang].next} className={`${arrow} right-1`}>
        <ChevronRight className="h-4 w-4" />
      </button>
      <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: pages }, (_, k) => (
          <span key={k} className={`h-2 rounded-full transition-all ${k === page ? "w-6 bg-cocoa" : "w-2 bg-cocoa/25"}`} />
        ))}
      </div>
    </div>
  );
}

export function Shop({ lang }: { lang: Lang }) {
  const t = T[lang];
  const x = X[lang];
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const otherLang: Lang = lang === "fr" ? "en" : "fr";
  const trustIcons = [Zap, Lock, Headphones];

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
      <OfferModal lang={lang} now={now} />
      <TimerBar lang={lang} now={now} />
      <Snowfall />

      {/* HERO */}
      <header className="relative mx-auto max-w-6xl overflow-hidden bg-cocoa-deep text-cream shadow-cover md:mt-2 md:rounded-[2.25rem]">
        <img
          src={heroImg}
          alt="Délices Maison"
          width={1408}
          height={768}
          fetchPriority="high"
          className="h-[28rem] w-full animate-hero-drift object-cover object-center sm:h-[34rem]"
        />
        <div className="pointer-events-none absolute inset-0 bg-hero-fade" />
        {/* Top festive garland trim */}
        <img
          src={garlandBanner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 w-full object-cover object-top opacity-90 sm:h-20"
        />

        {/* Floating cream navigation pill bar */}
        <div className="absolute inset-x-3 top-4 z-20 mx-auto max-w-4xl animate-header-in sm:inset-x-6 sm:top-6">
          <div className="flex items-center justify-between gap-2 rounded-full bg-cream/95 px-3 py-1.5 text-cocoa shadow-soft ring-1 ring-gold/60 backdrop-blur-sm sm:px-5 sm:py-2">
            <a href="#top" className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Délices Maison" width={48} height={48} className="h-8 w-8 rounded-full object-cover ring-1 ring-gold sm:h-9 sm:w-9" />
              <span className="font-script text-base text-cocoa sm:text-xl">Délices Maison</span>
            </a>
            <nav className="hidden items-center gap-5 text-sm font-extrabold md:flex">
              {x.nav.map((label, i) => (
                <a key={label} href={NAV_IDS[i]} className="transition hover:text-tomato">{label}</a>
              ))}
            </nav>
            <Link
              to={otherLang === "fr" ? "/fr" : "/en"}
              className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-extrabold text-cocoa ring-1 ring-border transition hover:bg-sun"
            >
              <span className="emoji">{lang === "fr" ? "🇫🇷" : "🇬🇧"}</span>
              <span>{lang.toUpperCase()}</span>
            </Link>
          </div>
        </div>

        {/* Hero text content */}
        <div className="absolute inset-x-0 bottom-0 top-16 z-10 flex items-center px-5 sm:px-10">
          <div className="max-w-lg animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cocoa-deep/70 px-3.5 py-1 text-xs font-extrabold text-sun ring-1 ring-gold/50 backdrop-blur-sm">
              <ChefHat className="h-4 w-4" />
              {t.heroBadge}
            </span>
            <h1 className="mt-3 font-script text-5xl leading-[1.05] text-cream text-glow sm:text-7xl">
              Délices Maison
            </h1>
            <p className="mt-2 font-sans text-2xl font-black text-cream text-glow sm:text-4xl">{t.motto}</p>
            <p className="mt-3 max-w-md text-sm font-semibold leading-relaxed text-cream/95 text-glow sm:text-base">
              {t.heroSub}
            </p>
            <a
              href="#packs"
              className="mt-5 inline-flex animate-cta items-center gap-2 rounded-full bg-sun px-6 py-3.5 text-sm font-extrabold text-cocoa shadow-gold transition hover:scale-105 sm:px-8 sm:text-base"
            >
              {t.heroCta} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* TRUST BAR */}
      <section className="relative z-20 mx-auto -mt-5 max-w-3xl px-3">
        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-card px-3 py-3 text-center shadow-soft ring-1 ring-border sm:gap-4 sm:px-6 sm:py-4">
          {x.trust.map((label, i) => {
            const Icon = trustIcons[i];
            if (!Icon) return null;
            return (
              <div key={label} className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary text-tomato">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[0.68rem] font-extrabold leading-tight text-cocoa sm:text-sm">{label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* RECIPE PACKS WITH SIDE PINE BRANCHES */}
      <section id="packs" className="relative mt-12 scroll-mt-24">
        <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -left-10 top-6 w-28 opacity-90 sm:-left-8 sm:w-44" />
        <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -right-10 top-6 w-28 -scale-x-100 opacity-90 sm:-right-8 sm:w-44" />
        <div className="relative z-10">
          <SectionTitle icon={Sparkles} sub={x.packsSub}>{t.packsTitle}</SectionTitle>
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-3 gap-2 px-2.5 sm:gap-6 sm:px-6">
            {PACKS.map((p) => (
              <PackCard key={p.id} p={p} lang={lang} now={now ?? 0} />
            ))}
          </div>
          <div className="mx-auto mt-7 max-w-xl px-4">
            <p className="flex items-center justify-center gap-3 rounded-2xl bg-secondary px-5 py-3.5 text-center text-xs font-bold text-cocoa shadow-soft ring-1 ring-gold/40 sm:text-sm">
              <Star className="h-6 w-6 shrink-0 fill-sun text-gold" />
              {t.proof}
            </p>
          </div>
        </div>
      </section>

      {/* E-BOOK PREVIEW */}
      <section className="mx-auto mt-12 max-w-4xl px-4">
        <SectionTitle icon={BookOpen} sub={x.previewSub}>{x.previewTitle}</SectionTitle>
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-card p-2 shadow-cover ring-1 ring-border">
          <img
            src={lang === "fr" ? previewFr : previewEn}
            alt={t.previewAlt}
            width={1200}
            height={800}
            decoding="async"
            className="w-full rounded-[1.5rem] object-cover"
          />
        </div>
      </section>

      {/* RECIPES IN VIDEO WITH SIDE PINE BRANCHES */}
      <section className="relative mt-12 overflow-hidden py-2">
        <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -left-10 top-4 z-10 w-28 opacity-90 sm:-left-6 sm:w-40" />
        <img src={pineBranch} alt="" aria-hidden="true" className="pointer-events-none absolute -right-10 top-4 z-10 w-28 -scale-x-100 opacity-90 sm:-right-6 sm:w-40" />
        <SectionTitle icon={Clapperboard} sub={x.videosSub}>{t.videosTitle}</SectionTitle>
        <VideoCarousel lang={lang} />
      </section>

      {/* OFFER A COOKING GIFT BANNER */}
      <GiftBanner lang={lang} />

      {/* FESTIVE GARLAND DIVIDER */}
      <GarlandDivider />

      {/* TESTIMONIALS WITH SANTA HATS ON AVATAR CIRCLES */}
      <Reviews lang={lang} title={t.reviewsTitle} sub={x.reviewsSub} />

      {/* GUARANTEE SEAL & FAQ */}
      <GuaranteeAndFaq
        guarTitle={t.guarTitle}
        guarSub={t.guarSub}
        guarText={t.guarText}
        days={x.days}
        guarantee={x.guarantee}
        faqTitle={t.faqTitle}
        faqSub={x.faqSub}
        faq={t.faq}
        more={x.more}
        less={x.less}
      />

      {/* CHRISTMAS SPECIAL -40% SNOW GLOBE + COUNTDOWN */}
      <ChristmasSpecialBanner lang={lang} now={now} />

      {/* FESTIVE GARLAND DIVIDER */}
      <GarlandDivider />

      {/* WHY CHOOSE + FAMILY CTA (WITH SANTA HAT) + FESTIVE FOOTER */}
      <WhyAndFooter
        lang={lang}
        whyTitle={x.whyTitle}
        why={x.why}
        readyTitle={x.readyTitle}
        readySub={x.readySub}
        readyCta={x.readyCta}
        nav={x.nav}
        navIds={NAV_IDS}
        motto={t.motto}
        rights={t.rights}
        topLabel={x.top}
      />
    </div>
  );
}