import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/', destination: '/fa', permanent: false }]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
