/** @type {import('next').NextConfig} */
const pdfkitTraceIncludes = [
  './node_modules/pdfkit/js/standard-fonts/**',
  './node_modules/pdfkit/js/data/**',
]

const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@react-pdf/renderer'],
    outputFileTracingIncludes: {
      '/api/cron/planner': pdfkitTraceIncludes,
      '/api/agent-planner/sessions': pdfkitTraceIncludes,
      '/api/agent-planner/answers': pdfkitTraceIncludes,
      '/api/agent-planner/claim': pdfkitTraceIncludes,
    },
  },
  async headers() {
    return [
      {
        source: '/guides/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/mockup/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/agent-planner',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/internal/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/blog', destination: '/', statusCode: 301 },
      { source: '/blog/:slug', destination: '/', statusCode: 301 },
      { source: '/pricing', destination: '/contact', statusCode: 301 },
      { source: '/surfaceos', destination: '/', statusCode: 301 },
      { source: '/agentic-platform', destination: '/', statusCode: 301 },
      { source: '/options', destination: '/', statusCode: 301 },
      { source: '/leverage-board', destination: '/', statusCode: 301 },
      {
        source: '/offers/interaction-engine-design.pdf',
        destination: '/',
        statusCode: 301,
      },
      { source: '/client-capacity', destination: '/', statusCode: 301 },
      { source: '/client-capacity/:path*', destination: '/', statusCode: 301 },
      { source: '/profit-constraint-score', destination: '/contact', statusCode: 301 },
      { source: '/profit-engine', destination: '/', statusCode: 308 },
      { source: '/profit-engine/:path*', destination: '/', statusCode: 308 },
      { source: '/how-it-works', destination: '/#how', statusCode: 308 },
      { source: '/ways-we-work', destination: '/contact', statusCode: 308 },
      { source: '/ways-we-work/:path*', destination: '/contact', statusCode: 308 },
      { source: '/review', destination: '/contact', statusCode: 308 },
      { source: '/webinar', destination: '/', statusCode: 308 },
      { source: '/webinar/thanks', destination: '/', statusCode: 308 },
      { source: '/webinar/:path*', destination: '/', statusCode: 308 },
      { source: '/mockup/home', destination: '/', statusCode: 302 },
      { source: '/mockup/motion', destination: '/', statusCode: 308 },
      { source: '/mockup/:path*', destination: '/', statusCode: 308 },
      { source: '/about', destination: '/', statusCode: 301 },
      { source: '/about/:path*', destination: '/', statusCode: 301 },
    ]
  },
}

export default nextConfig
