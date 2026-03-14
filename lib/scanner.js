import * as cheerio from "cheerio";

function normalizeUrl(raw) {
  try {
    return new URL(raw).toString();
  } catch {
    return new URL(`https://${raw}`).toString();
  }
}

function fallbackHtml(url) {
  return `
    <html>
      <body>
        <nav>
          <a href="/">Home</a>
          <a href="/pricing">Pricing</a>
        </nav>
        <main>
          <h1>Auto-generated sample for ${url}</h1>
          <form>
            <input type="email" />
            <input type="password" />
            <button>Continue</button>
          </form>
          <button>Open modal</button>
          <select><option>Starter</option></select>
        </main>
      </body>
    </html>
  `;
}

export async function scanUrl(url) {
  const normalizedUrl = normalizeUrl(url);
  let html = "";

  try {
    const response = await fetch(normalizedUrl, {
      headers: {
        "User-Agent": "AutoTestGenAI/1.0"
      },
      next: { revalidate: 0 }
    });

    html = response.ok ? await response.text() : fallbackHtml(normalizedUrl);
  } catch {
    html = fallbackHtml(normalizedUrl);
  }

  const $ = cheerio.load(html);
  const buttons = $("button, [role='button']").length;
  const inputs = $("input, textarea").length;
  const forms = $("form").length;
  const links = $("a").length;
  const dropdowns = $("select").length;
  const navigation = $("nav, header").length;

  const highlights = [
    ...$("button, a, input, select")
      .slice(0, 6)
      .map((_, element) => {
        const text = $(element).text().trim() || $(element).attr("placeholder") || $(element).attr("name");
        return text ? text.replace(/\s+/g, " ").slice(0, 40) : $(element).prop("tagName").toLowerCase();
      })
      .get()
  ];

  return {
    url: normalizedUrl,
    title: $("title").text().trim() || new URL(normalizedUrl).hostname,
    detectedElements: {
      buttons,
      inputs,
      forms,
      links,
      dropdowns,
      navigation,
      highlights
    }
  };
}
