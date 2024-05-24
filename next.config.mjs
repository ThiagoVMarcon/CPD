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
  webpack: (config, options) =>
    {
        config.module.rules.push({
            test: /\.pdf$/i,
            type: 'asset/source'
        })

        return config
    },
};

export default nextConfig;
