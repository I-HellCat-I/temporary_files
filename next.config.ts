import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
    basePath: '/~s409016/fundex',
    images: {
        unoptimized: true
    },
    trailingSlash: true,
    async rewrites() {return [
        {
            source: '/api/:path*',
            destination: 'http://gateway:80/api/:path*'
        }
    ]}
};

export default nextConfig;
