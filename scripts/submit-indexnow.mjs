const SITE_URL = "https://sandybudiwirawan.tech";
const INDEXNOW_KEY = "26999f7ffff2417999c2d0605b8fca78";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

function normalizeUrl(value) {
  const url = new URL(value, SITE_URL);

  if (url.origin !== SITE_URL) {
    throw new Error(`URL must belong to ${SITE_URL}: ${url.href}`);
  }

  url.hash = "";
  return url.href;
}

async function getSitemapUrls() {
  const response = await fetch(`${SITE_URL}/sitemap.xml`);

  if (!response.ok) {
    throw new Error(`Unable to read sitemap: HTTP ${response.status}`);
  }

  const sitemap = await response.text();
  return [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => normalizeUrl(match[1]));
}

async function main() {
  const requestedUrls = process.argv.slice(2);
  const urlList = [...new Set(requestedUrls.length > 0
    ? requestedUrls.map(normalizeUrl)
    : await getSitemapUrls())];

  if (urlList.length === 0) {
    throw new Error("No URLs found to submit.");
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).hostname,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  if (!response.ok) {
    const responseBody = await response.text();
    throw new Error(`IndexNow submission failed: HTTP ${response.status}${responseBody ? ` - ${responseBody}` : ""}`);
  }

  console.log(`IndexNow accepted ${urlList.length} URL${urlList.length === 1 ? "" : "s"} (HTTP ${response.status}).`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
