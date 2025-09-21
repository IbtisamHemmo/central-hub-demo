/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: '/central-hub-demo',
  assetPrefix: '/central-hub-demo/',
}

module.exports = nextConfig