/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'tierragamer.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'erikstore.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'a-static.besthdwallpaper.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig; 