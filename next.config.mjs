/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "swiperjs.com",
      },
      {
        protocol: 'http',
        hostname: "vps53028.publiccloud.com.br",
      }
    ],
    unoptimized: true,
  },
};

export default nextConfig;
