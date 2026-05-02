/** @type {import('next').NextConfig} */
const nextConfig = {
  // trailingSlash: true, // Comment out to fix GitHub Pages issue
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'personalweb-roy.web.app',
        pathname: '/**',
      },
    ],
  },
  // Tambahkan baris ini untuk mematikan indikator Turbopack (tanda N)
  devIndicators: {
    buildActivity: false,
    appIsrStatus: false,
  },
}

export default nextConfig