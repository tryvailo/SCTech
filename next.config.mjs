/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [{ source: "/about/alex-tryvailo", destination: "/insights", permanent: true }]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
