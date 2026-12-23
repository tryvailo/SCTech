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
        // Merged into the agency guide in December 2026.
        source: "/insights/ai-workflow-automation-services",
        destination: "/insights/ai-automation-agency-vs-consultant",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
