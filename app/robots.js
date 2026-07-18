// Sinh /robots.txt — cho phép mọi bot, trỏ tới sitemap.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://kitcaaa.vercel.app/sitemap.xml",
  };
}
