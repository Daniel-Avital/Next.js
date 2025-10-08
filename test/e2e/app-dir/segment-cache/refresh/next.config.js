/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  experimental: {
    cacheComponents: true,
    clientSegmentCache: true,
  },
  productionBrowserSourceMaps: true,
}

module.exports = nextConfig
