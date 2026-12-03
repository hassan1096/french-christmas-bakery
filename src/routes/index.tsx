import { createFileRoute, redirect } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { browserLanguage } from "@/lib/shop-rules";

// French browsers open the French shop; all other browser languages open English.
const detectLanguage = createIsomorphicFn()
  .server(() => browserLanguage(getRequestHeader("accept-language") ?? ""))
  .client(() => browserLanguage(navigator.language));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Délices Maison — Recipe shop" },
      { name: "description", content: "Délices Maison recipe e-books, in your browser’s language." },
      { property: "og:title", content: "Délices Maison — Recipe shop" },
      { property: "og:description", content: "Discover Délices Maison recipe e-books in French or English." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: detectLanguage() === "fr" ? "/fr" : "/en", replace: true });
  },
});
