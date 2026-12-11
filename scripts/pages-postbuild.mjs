import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = "out";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.copinstant.com"
).replace(/\/$/, "");

const css = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: #f8f5ee;
    color: #15150f;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  main { padding: 2rem; text-align: center; }
  .mark {
    display: inline-flex; align-items: center; gap: .65rem;
    font-weight: 800; letter-spacing: -.05em; font-size: 1.5rem;
    color: #15150f; text-decoration: none; margin-bottom: 2.25rem;
  }
  .mark span { color: #cf3320; font-size: 1.9rem; line-height: 1; }
  h1 { font-size: clamp(1.6rem, 5vw, 2.4rem); letter-spacing: -.04em; margin: 0 0 .75rem; }
  p { color: #6f6a5e; margin: 0 0 1.75rem; }
  .actions { display: flex; flex-wrap: wrap; gap: .75rem; justify-content: center; }
  .actions a {
    display: inline-flex; align-items: center; min-height: 2.9rem;
    padding: .8rem 1.4rem; border-radius: 999px; text-decoration: none;
    font-weight: 700; font-size: .95rem;
  }
  .primary { background: #cf3320; color: #fff; }
  .secondary { border: 1px solid #ded6c7; color: #15150f; background: #fffdf9; }
`;

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="canonical" href="${siteUrl}/es/">
  <title>Copinstant · Impresión y encuadernación en León</title>
  <meta name="description" content="Copistería en León: impresiones, encuadernación, tesis y papelería. Recogida en 1 hora.">
  <style>${css}</style>
  <script>
    (function () {
      var base = ${JSON.stringify(basePath)};
      var preferred = (navigator.language || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es";
      window.location.replace(base + "/" + preferred + "/");
    })();
  </script>
</head>
<body>
  <main>
    <a class="mark" href="./es/"><span>➤</span> copinstant</a>
    <h1>Impresión, encuadernación y papelería en León.</h1>
    <p>En un pispás. Elige idioma para continuar.</p>
    <div class="actions">
      <a class="primary" href="./es/">Español</a>
      <a class="secondary" href="./en/">English</a>
    </div>
  </main>
</body>
</html>
`;

writeFileSync(join(outDir, "index.html"), html);
writeFileSync(join(outDir, ".nojekyll"), "");
