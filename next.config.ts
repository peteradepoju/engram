import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// Engram is published as static files on GitHub Pages: no server at run time, nothing to pay for
// and nothing to keep awake. BASE_PATH is "/engram" for the project site at
// peteradepoju.github.io/engram, and empty behind a domain of our own.
//
// Two consequences of the static export, both deliberate:
// - No middleware and no server routes. Sign-in, the tutor and all personal data run in the browser.
// - No custom headers. Pages serves sw.js with its own short cache, so the worker updates within
//   minutes rather than instantly; `VERSION` in public/sw.js still forces the swap when it changes.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "mdx"],
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Keep taking Next's security upgrades.
  experimental: { agentUpgrade: "security" },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm", "remark-math"],
    rehypePlugins: [["rehype-katex", { strict: false }]],
  },
});

export default withMDX(nextConfig);
