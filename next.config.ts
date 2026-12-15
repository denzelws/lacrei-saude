import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
