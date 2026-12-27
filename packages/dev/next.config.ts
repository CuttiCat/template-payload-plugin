import { withPayload } from "@payloadcms/next/withPayload"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Keep project docs in documents/; don't auto-write AGENTS.md/CLAUDE.md
  agentRules: false,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
