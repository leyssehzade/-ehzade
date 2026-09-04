import type { NextConfig } from "next"
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare"

initOpenNextCloudflareForDev()

const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
} satisfies NextConfig

export default nextConfig
