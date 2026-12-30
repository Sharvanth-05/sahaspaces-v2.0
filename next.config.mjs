/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "10.63.22.7",
    "192.168.1.8",
    "192.168.1.2",
    "192.168.1.3",
    "192.168.1.12",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "drive.google.com",
      },
    ],
  },
};

export default nextConfig;
