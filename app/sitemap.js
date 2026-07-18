// Sinh /sitemap.xml cho 5 trang của site.
const BASE = "https://kitcaaa.vercel.app";

export default function sitemap() {
  return [
    { url: `${BASE}/`, priority: 1 },
    { url: `${BASE}/feelandplay`, priority: 0.8 },
    { url: `${BASE}/craftanddesign`, priority: 0.8 },
    { url: `${BASE}/techandspec`, priority: 0.8 },
    { url: `${BASE}/contact`, priority: 0.5 },
  ];
}
