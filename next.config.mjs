import mdx from '@next/mdx'
import bundleAnalyzer from '@next/bundle-analyzer'

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
})

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: false,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        hostname: 'cdn-images-1.medium.com',
        protocol: 'https',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['react-icons'],
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.sandybudiwirawan.tech' }],
        destination: 'https://sandybudiwirawan.tech/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'sandybudiwirawan.vercel.app' }],
        destination: 'https://sandybudiwirawan.tech/:path*',
        permanent: true,
      },
    ]
  },
}

export default withBundleAnalyzer(withMDX(nextConfig))
