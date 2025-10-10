import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  experimental: {
    webpackMemoryOptimizations: true,
    // mdxRs: true,
  },
  pageExtensions: ["md", "mdx", "ts", "tsx"],
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: ["remark-frontmatter", ["remark-mdx-frontmatter"]],
    rehypePlugins: [["rehype-expressive-code"]],
  },
});

export default withMDX(nextConfig);
