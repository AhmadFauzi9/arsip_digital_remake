/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build pemeriksaan dapat berjalan tanpa menimpa cache server dev pengguna.
  distDir: process.env.ARSIP_VERIFY_BUILD === "1" ? ".next-verify" : ".next",
};

export default nextConfig;
