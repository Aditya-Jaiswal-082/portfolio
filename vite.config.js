import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, readdirSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { description, text } from "./developer-page.js";
import { titles, questions } from "./src/questions.js";
import { viteSingleFile } from "vite-plugin-singlefile";

const home = "https://jaiswaladitya.vercel.app/";
const title = titles.dev;
const safe = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

// The same questions and answers that visitors see, as plain HTML.
const answers = (role) => `<h2>Questions people ask</h2>${questions[role].map(([q, a]) => `<h3>${safe(q)}</h3><p>${safe(a)}</p>`).join("")}`;

// Search engines list pages, not buttons, so the developer view gets a page of
// its own at /developer with its own title, description and text.
const developerPage = {
  name: "developer-page",
  transformIndexHtml: (html) => html.replace("<!--questions-->", () => answers("data")),
  closeBundle() {
    // Resumes left in public/ by the old site must never go live. The only one
    // offered is the BI resume, which is imported from src/assets.
    for (const file of readdirSync("dist")) if (/\.pdf$/i.test(file)) rmSync(`dist/${file}`);
    let html = readFileSync("dist/index.html", "utf8");
    const swap = (from, to) => {
      if (!from.test(html)) throw new Error(`developer page: ${from} not found in index.html`);
      html = html.replace(from, (...m) => to(...m));
    };
    swap(/<title>.*?<\/title>/, () => `<title>${safe(title)}</title>`);
    swap(/(name="description" content=")[^"]*/, (m, a) => a + safe(description));
    swap(/(property="og:title" content=")[^"]*/, (m, a) => a + safe(title));
    swap(/(property="og:description" content=")[^"]*/, (m, a) => a + safe(description));
    swap(/(rel="canonical" href=")[^"]*/, (m, a) => `${a}${home}developer`);
    swap(/(property="og:url" content=")[^"]*/, (m, a) => `${a}${home}developer`);
    swap(/("@type":"ProfilePage","url":")[^"]*/, (m, a) => `${a}${home}developer`);
    swap(/<div class="sk-text">[\s\S]*?<\/div>/, () => `<div class="sk-text">${text.replace("<!--questions-->", answers("dev"))}</div>`);
    mkdirSync("dist/developer", { recursive: true });
    writeFileSync("dist/developer/index.html", html);
  },
};

// "npm run build" makes the normal site in dist/.
// "npm run build:single" makes one HTML file that opens with a double click.
export default defineConfig(({ mode }) => {
  const single = mode === "single" || mode === "preview-page";
  return {
    plugins: [react(), single ? viteSingleFile() : developerPage],
    build: single ? { outDir: `dist-${mode}`, copyPublicDir: false } : {},
  };
});
