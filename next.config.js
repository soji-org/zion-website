import createNextIntlPlugin from 'next-intl/plugin'

// The deletion API loads the Cloudflare context asynchronously in getDB().
// No database or local Wrangler state is needed to build or preview the site.
const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const config = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
}

export default withNextIntl(config)
