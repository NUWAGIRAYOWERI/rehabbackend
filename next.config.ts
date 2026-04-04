import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["rehabserver.onrender.com"],
  },
};

// const nextConfig: NextConfig = {
//   typescript: {
//     ignoreBuildErrors: true,
//   },
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: {
//     domains: ["rehabserver.onrender.com"],
//     remotePatterns: [
//       // ✅ Existing remote image domains
//       {
//         protocol: "https",
//         hostname: "placehold.co",
//         port: "",
//         pathname: "/**",
//       },
//       {
//         protocol: "https",
//         hostname: "images.unsplash.com",
//         port: "",
//         pathname: "/**",
//       },
//       {
//         protocol: "https",
//         hostname: "picsum.photos",
//         port: "",
//         pathname: "/**",
//       },
//       {
//         protocol: "https",
//         hostname: "storage.googleapis.com",
//         port: "",
//         pathname: "/**",
//       },
//       // ✅ Add local backend (for uploaded service images)
//       {
//         protocol: "https",
//         hostname: "rehabserver.onrender.com",
//         port: "",
//         pathname: "/uploads/**",
//       },
//     ],
//   },
// };

export default nextConfig;
