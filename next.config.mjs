/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: {
      agentUpgrade: false,
    },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dcfrapzcynqcwwybaesu.supabase.co',
        port: ''
      },
      {
        protocol: 'https',
        hostname: 'www.babyfoot-time.fr',
        port: ''
      }
    ]
  }
}

export default nextConfig
