import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { faqItems, podcastFaqSchema, podcastHeroImage, podcastMeta } from "./client/src/data/podcast";

const BASE_URL = "https://www.mercavejo.com.br";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Falha o build se o index.html mudar e um trecho deixar de ser encontrado.
function swap(html: string, pattern: RegExp, value: string): string {
  if (!pattern.test(html)) throw new Error(`static-pages: trecho não encontrado: ${pattern}`);
  return html.replace(pattern, () => value);
}

const metaTag = (attr: string, key: string) => new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`);
const jsonLd = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
const noscript = /<noscript>\s*<main>[\s\S]*?<\/main>\s*<\/noscript>/;

function podcastHtml(html: string, script: string): string {
  const url = `${BASE_URL}${podcastMeta.canonicalPath}`;
  const title = escapeHtml(podcastMeta.title);
  const description = escapeHtml(podcastMeta.description);

  let page = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  page = swap(page, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  for (const [attr, key, value] of [
    ["name", "description", description],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:url", url],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
  ]) {
    page = swap(page, metaTag(attr, key), `<meta ${attr}="${key}" content="${value}" />`);
  }

  // As perguntas da home saem; entram as do podcast, com o id que a página reutiliza.
  const data = JSON.parse(page.match(jsonLd)![1]);
  data["@graph"] = data["@graph"].filter((node: { "@type": unknown }) => node["@type"] !== "FAQPage");
  page = swap(
    page,
    jsonLd,
    `<script type="application/ld+json">${JSON.stringify(data)}</script>\n  <script type="application/ld+json" id="podcast-faq-schema">${JSON.stringify(podcastFaqSchema)}</script>`,
  );

  // A página é carregada sob demanda; aqui já se sabe que ela será usada.
  page = swap(
    page,
    /<\/head>/,
    `  <link rel="modulepreload" crossorigin href="/${script}" />\n  <link rel="preload" as="image" fetchpriority="high" href="${podcastHeroImage}" />\n</head>`,
  );

  const faq = faqItems
    .map((item) => `<h2>${escapeHtml(item.question)}</h2><p>${escapeHtml(item.answer)}</p>`)
    .join("");
  return swap(
    page,
    noscript,
    `<noscript><main><h1>Estúdio de podcast em Catanduva</h1><p>${description}</p>${faq}</main></noscript>`,
  );
}

function notFoundHtml(html: string): string {
  let page = swap(html, /<title>[^<]*<\/title>/, "<title>Página não encontrada | Mercavejo</title>");
  page = swap(page, metaTag("name", "robots"), '<meta name="robots" content="noindex" />');
  page = swap(page, /<link rel="canonical" href="[^"]*"\s*\/?>/, "");
  page = swap(page, jsonLd, "");
  return swap(
    page,
    noscript,
    '<noscript><main><h1>Página não encontrada</h1><p><a href="/">Ir para o início</a></p></main></noscript>',
  );
}

/** Gera podcast.html e 404.html a partir do index.html já compilado. */
export function staticPages(): Plugin {
  return {
    name: "mercavejo-static-pages",
    apply: "build",
    writeBundle(options, bundle) {
      const dir = options.dir!;
      const chunk = Object.values(bundle).find(
        (item) => item.type === "chunk" && item.facadeModuleId?.endsWith("/pages/Podcast.tsx"),
      );
      if (!chunk) throw new Error("static-pages: arquivo da página de podcast não encontrado");
      const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
      fs.writeFileSync(path.join(dir, "podcast.html"), podcastHtml(html, chunk.fileName));
      fs.writeFileSync(path.join(dir, "404.html"), notFoundHtml(html));
    },
  };
}
