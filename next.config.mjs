/** @type {import('next').NextConfig} */
const mobile = process.env.MOBILE_EXPORT === "1";
const nextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  ...(mobile ? { output: "export", trailingSlash: true } : {})
};
export default nextConfig;
