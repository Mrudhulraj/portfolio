/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  basePath: '/portfolio', // remove this line if using a custom domain
  images: {
    unoptimized: true
  }
};

export default nextConfig;
