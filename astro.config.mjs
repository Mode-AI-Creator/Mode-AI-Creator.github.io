// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// 部署到 GitHub Pages user-site (Mode-AI-Creator.github.io) → 根路径, 无需 base。
// 若改用 project-site (github.com/Mode-AI-Creator/portfolio) → 取消下面 base 注释。
export default defineConfig({
  site: 'https://mode-ai-creator.github.io',
  // base: '/portfolio',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
