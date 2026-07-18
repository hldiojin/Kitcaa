/** @type {import('next').NextConfig} */
const nextConfig = {
  // The WebGL canvas must mount exactly once; StrictMode double-invokes
  // effects in dev, which would create two renderers on the same canvas.
  reactStrictMode: false,
};

export default nextConfig;
