import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    //deviceSizes: [''],
    //remotePatterns: [],
    //imageSizes
    //path
    //dangerouslyAllowSVG
    //disableStaticImages
    //loaderFile
    localPatterns: [
      {
        pathname: './src/shared/assets/images/**'
      }
    ]
    //contentDispositionType
    //contentSecurityPolicy
  },
  //output: 'standalone',
};

export default nextConfig;
