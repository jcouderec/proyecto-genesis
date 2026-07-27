import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Surface unsafe lifecycles and double-invoke renders during development.
  reactStrictMode: true,

  // Do not advertise the framework in response headers.
  poweredByHeader: false,

  // Compile-time checking of `href` values against the real route tree.
  typedRoutes: true,

  experimental: {
    // `radix-ui` and `lucide-react` are barrel packages. Without this, a
    // single named import pulls the whole barrel into the client bundle.
    optimizePackageImports: ['radix-ui', 'lucide-react'],
  },
};

export default nextConfig;
