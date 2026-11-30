// The public URL decides the path prefix: https://host/ serves from the root, https://host/name/ from /name.
const publicUrl = process.env.PORTFOLIO_URL?.trim();
const basePath = publicUrl ? new URL(publicUrl).pathname.replace(/\/+$/, "") : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(basePath ? { basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { inlineCss: true, globalNotFound: true },
  poweredByHeader: false,
};
export default nextConfig;
