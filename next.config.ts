import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Temporary redirects for the three private folders in the practice group.
    return ["/thinking", "/focus", "/concentration"].map(source => ({
      source, destination: "/", permanent: false,
    }));
  },
};

export default nextConfig;

// added by create cloudflare to enable calling `getCloudflareContext()` in `next dev`
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
