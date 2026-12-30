import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // 상위 폴더에도 package-lock.json이 있어 Next가 루트를 잘못 추측한다. 이 폴더로 고정한다.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
}

export default nextConfig
