// Vistar breyttan texta af /breyta/ beint í GitHub (huho-cpu/vsthjalfun).
// Þarf tvær breytur í Cloudflare Pages (Settings > Variables and Secrets):
//   EDIT_PASSWORD  – lykilorðið sem þú notar á /breyta/
//   GITHUB_TOKEN   – GitHub lykill með "Contents: Read and write" á vsthjalfun
const REPO = "huho-cpu/vsthjalfun";
const BRANCH = "main";

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });

async function passwordOk(given, expected) {
  if (typeof given !== "string" || !expected) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(given)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: "Óleyfilegur uppruni." }, 403);
  if (!env.EDIT_PASSWORD || !env.GITHUB_TOKEN) return json({ error: "Vantar EDIT_PASSWORD eða GITHUB_TOKEN í Cloudflare." }, 500);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Ógild beiðni." }, 400); }
  const { password, path, html, checkOnly, load, sha } = body || {};

  if (!(await passwordOk(password, env.EDIT_PASSWORD))) return json({ error: "Rangt lykilorð." }, 401);
  if (checkOnly) return json({ ok: true });

  if (typeof path !== "string" || !/^([a-z0-9-]+\/)*index\.html$/.test(path) || path.startsWith("breyta/"))
    return json({ error: "Ógild síða." }, 400);
  const api = `https://api.github.com/repos/${REPO}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "vsthjalfun-ritill",
  };

  if (load) {
    const cur = await fetch(`${api}?ref=${BRANCH}&t=${Date.now()}`, { headers: { ...headers, "Cache-Control": "no-cache" } });
    if (!cur.ok) return json({ error: `Gat ekki lesið síðuna af GitHub (${cur.status}).` }, 502);
    const f = await cur.json();
    const bin = atob(f.content.replace(/\n/g, ""));
    const text = new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    return json({ sha: f.sha, text });
  }

  if (typeof sha !== "string" || !/^[0-9a-f]{40}$/.test(sha)) return json({ error: "Endurhlaðið síðunni og reynið aftur." }, 400);
  if (typeof html !== "string" || !html.toLowerCase().startsWith("<!doctype html>") || html.length > 600000)
    return json({ error: "Ógilt efni." }, 400);

  const put = await fetch(api, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message: `Texti uppfærður: ${path}`, content: toBase64(html), sha, branch: BRANCH }),
  });
  if (put.status === 409 || put.status === 422)
    return json({ error: "Síðunni var breytt eftir að þú opnaðir hana. Afritaðu textann þinn, endurhlaðið síðunni og reyndu aftur." }, 409);
  if (!put.ok) return json({ error: `GitHub hafnaði vistun (${put.status}).` }, 502);
  const res = await put.json();
  return json({ ok: true, sha: res.content && res.content.sha });
}
