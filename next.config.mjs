/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/sales-unlocked/seminar",
        destination: "/sales-unlocked/masterclass",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
