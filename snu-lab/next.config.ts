import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
];

const nextConfig: NextConfig = {
  // CSP nonce 적용으로 페이지가 요청마다 렌더링된다. 런타임에 읽는 콘텐츠와
  // 데이터 파일도 서버 함수에 포함해 Vercel에서 접근할 수 있게 한다.
  outputFileTracingIncludes: {
    '/*': ['./src/data/**/*', './src/content/**/*']
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders
      }
    ];
  },
  poweredByHeader: false,
  turbopack: {
    root: __dirname
  }
};

export default nextConfig;
