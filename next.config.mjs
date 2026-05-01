/** @type {import('next').NextConfig} */
const nextConfig = {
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
  trailingSlash: true,
  // Tambahkan baris ini untuk mematikan indikator Turbopack (tanda N)
  devIndicators: {
    buildActivity: false,
    appIsrStatus: false,
  },
}

export default nextConfig