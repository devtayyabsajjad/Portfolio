/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ]
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "media.licdn.com" },
      { protocol: "https", hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "cdn.leonardo.ai" },
      { protocol: "https", hostname: "lablab.ai" },
      { protocol: "https", hostname: "d2dmyh35ffsxbl.cloudfront.net" },
      { protocol: "https", hostname: "icode.guru" },
      { protocol: "https", hostname: "static.vecteezy.com" },
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "hassanmehmood1.com" },
      { protocol: "https", hostname: "cdn.gamma.app" },
    ],
  },
}

export default nextConfig