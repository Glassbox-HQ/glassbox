/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode catches bugs early
  reactStrictMode: true,

  // Disable x-powered-by header
  poweredByHeader: false,

  // Keep builds reproducible
  generateBuildId: async () => {
    return process.env.VERCEL_GIT_COMMIT_SHA || 'local-build'
  },

  // Silence the turbopack workspace root warning
  experimental: {},
}

export default nextConfig
