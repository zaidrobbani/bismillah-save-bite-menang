import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

    images: {
      remotePatterns: [new URL('https://usatttkpynkxahrcpqjw.supabase.co/storage/v1/object/public/analysis-images/**')],
    },

};

export default nextConfig;
