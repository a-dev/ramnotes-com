const MARKDOWN = "text/markdown; charset=utf-8";

type Representation = "html" | "markdown" | "unacceptable";
type Format = "html" | "markdown" | "asset" | "not-acceptable";

export function negotiate(accept: string | null): Representation {
  if (accept === null) return "html";

  const ranges = new Map<string, number>();
  for (const entry of accept.toLowerCase().split(",")) {
    const [type = "", ...params] = entry.trim().split(";");
    const weight = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
    const value = weight?.slice(2);
    const quality =
      value === undefined ? 1 : /^([01](?:\.\d{0,3})?|\.\d{1,3})$/.test(value) ? Number(value) : 0;
    ranges.set(type.trim(), quality <= 1 ? quality : 0);
  }

  const wildcard = ranges.get("text/*") ?? ranges.get("*/*") ?? 0;
  const html = ranges.get("text/html") ?? wildcard;
  const explicitMarkdown = ranges.get("text/markdown");
  const markdown = explicitMarkdown ?? wildcard;
  if (markdown > 0 && (markdown > html || (markdown === html && explicitMarkdown !== undefined))) {
    return "markdown";
  }
  return html > 0 ? "html" : "unacceptable";
}

// Each AI provider runs separate bots. Training crawlers and search indexers
// fill an index; fetchers open a page because a person asked about it.
const AGENTS: [token: string, role: "crawler" | "indexer" | "fetcher"][] = [
  ["GPTBot", "crawler"],
  ["OAI-SearchBot", "indexer"],
  ["ChatGPT-User", "fetcher"],
  ["ClaudeBot", "crawler"],
  ["Claude-SearchBot", "indexer"],
  ["Claude-User", "fetcher"],
  ["PerplexityBot", "indexer"],
  ["Perplexity-User", "fetcher"],
];

function log(request: Request, response: Response, format: Format) {
  const userAgent = request.headers.get("User-Agent") ?? "";
  const agent = AGENTS.find(([token]) => userAgent.includes(token));
  const referrer = request.headers.get("Referer");
  console.log(
    JSON.stringify({
      path: new URL(request.url).pathname,
      method: request.method,
      status: response.status,
      format,
      accept: request.headers.get("Accept"),
      userAgent,
      agent: agent?.[0] ?? null,
      agentRole: agent?.[1] ?? null,
      referrer: referrer ? URL.parse(referrer)?.hostname : null,
    }),
  );
}

function withAccept(headers: Headers) {
  headers.append("Vary", "Accept");
  // Shared CDN caches may ignore Vary: Accept. The static files are still cached by path.
  headers.set("Cache-Control", "private, no-store");
}

function markdownNotFound(request: Request, negotiated: boolean) {
  const headers = new Headers({ "Content-Type": MARKDOWN });
  if (negotiated) withAccept(headers);
  const body = `# Not found\n\nSee the [site index](${new URL("/llms.txt", request.url)}).\n`;
  return new Response(request.method === "HEAD" ? null : body, { status: 404, headers });
}

function asMarkdown(asset: Response, negotiated: boolean) {
  const response = new Response(asset.body, asset);
  response.headers.set("Content-Type", MARKDOWN);
  if (negotiated) withAccept(response.headers);
  return response;
}

async function serve(request: Request, assets: Env["ASSETS"]): Promise<[Response, Format]> {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") {
    return [await assets.fetch(request), "asset"];
  }

  if (url.pathname.endsWith(".md")) {
    const asset = await assets.fetch(request);
    if (asset.status === 404) {
      await asset.body?.cancel();
      return [markdownNotFound(request, false), "markdown"];
    }
    if (!asset.ok && asset.status !== 304) return [asset, "asset"];
    return [asMarkdown(asset, false), "markdown"];
  }

  const asset = await assets.fetch(request);
  if (url.pathname.endsWith(".txt")) return [asset, "asset"];

  const alternate = asset.headers
    .get("Link")
    ?.match(/^<([^>]+)>; rel="alternate"; type="text\/markdown"$/)?.[1];
  if (!alternate && asset.status !== 404) return [asset, "asset"];

  const representation = negotiate(request.headers.get("Accept"));
  if (representation === "markdown") {
    await asset.body?.cancel();
    if (!alternate) return [markdownNotFound(request, true), "markdown"];
    const markdown = await assets.fetch(
      new Request(new URL(alternate, url), { method: request.method }),
    );
    if (markdown.status === 404) {
      await markdown.body?.cancel();
      return [markdownNotFound(request, true), "markdown"];
    }
    if (!markdown.ok) return [markdown, "asset"];
    return [asMarkdown(markdown, true), "markdown"];
  }
  if (representation === "unacceptable" && alternate) {
    await asset.body?.cancel();
    const headers = new Headers();
    withAccept(headers);
    return [new Response(null, { status: 406, headers }), "not-acceptable"];
  }
  const response = new Response(asset.body, asset);
  withAccept(response.headers);
  return [response, "html"];
}

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const [response, format] = await serve(request, env.ASSETS);
    log(request, response, format);
    return response;
  },
};
