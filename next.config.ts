import type { NextConfig } from "next";

const s3PublicUrl = process.env.NEXT_PUBLIC_S3_URL;
const s3Pattern = (() => {
  if (!s3PublicUrl) {
    return null;
  }

  try {
    const url = new URL(
      /^https?:\/\//i.test(s3PublicUrl) ? s3PublicUrl : `https://${s3PublicUrl}`,
    );

    return {
      protocol: url.protocol.replace(":", ""),
      hostname: url.hostname,
      port: url.port,
      pathname: `${url.pathname.replace(/\/+$/, "")}/**`,
      search: "",
    };
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
        search: "",
      },
      ...(s3Pattern ? [s3Pattern] : []),
    ],
  },
};

export default nextConfig;
