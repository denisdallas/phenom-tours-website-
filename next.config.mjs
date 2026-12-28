/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/destinations/uganda/contact", destination: "/contact?destination=Uganda", permanent: true }, { source: "/booking-terms-and-conditions/tour-packages/:slug", destination: "/tour-packages/:slug", permanent: true }, { source: "/:path*", has: [{ type: "host", value: "www.phenomtoursandtravel.net" }], destination: "https://phenomtoursandtravel.net/:path*", permanent: true }]
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Strict-Transport-Security", value: "max-age=63072000" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }]
  },
}

export default nextConfig
