# haoyang.dev — 个人作品集

> 王浩阳 · AI Agent & Application Engineer
> 设计方向:**Engineered Terminal**(暗色 · 等宽 · 蓝图 hairline · 磷光绿)+ `>_ terminal` CLI 彩蛋模式

## 技术栈

- **Astro 5** + **Tailwind 4** + **MDX**
- 字体自托管(`@fontsource-variable`,不依赖 Google Fonts,国内不卡)
- 静态输出 → **GitHub Pages**

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 产物在 dist/
pnpm preview    # 预览构建产物
```

## 内容怎么改

| 改什么 | 改哪里 |
|---|---|
| 个人信息 / stats / 技能 | `src/data/site.ts` |
| 项目卡片 | `src/data/projects.ts` |
| case study 正文 | `src/content/case/*.mdx` |
| 终端命令 | `src/components/Terminal.astro`(script 段) |
| 配色 / 字体 / 设计令牌 | `src/styles/global.css`(`@theme` 块) |
| 简历 PDF | 覆盖 `public/resume.pdf`(⚠️ 当前是 ZW 批注前版本,记得换成最新) |

## 部署到 GitHub Pages

**方式一:user-site(推荐,根域名 `mode-ai-creator.github.io`)**

1. 在 GitHub 新建仓库,命名为 **`Mode-AI-Creator.github.io`**(必须是这个名字)
2. 把本目录 push 上去(`main` 分支)
3. 仓库 Settings → Pages → Source 选 **GitHub Actions**
4. push 后 `.github/workflows/deploy.yml` 自动构建部署
5. 访问 `https://mode-ai-creator.github.io`

**方式二:project-site(`mode-ai-creator.github.io/portfolio`)**

- 仓库随便命名(如 `portfolio`)
- 取消 `astro.config.mjs` 里 `base: '/portfolio'` 的注释,并把 `site` 改成对应地址
- 其余同上

## 国内访问优化(后续按需)

1. 先用 github.io 测国内速度
2. 不够快 → 免费 `is-a.dev` / `js.org` 子域 CNAME 到 GitHub Pages
3. 还不够 → 马来服务器做反代 / 镜像兜底

## 上线前 checklist

- [ ] 换上 ZW 批注后的最新简历 PDF → `public/resume.pdf`
- [ ] 4 个公开 repo 加 description + topics + homepage 链接(指向本站)
- [ ] GitHub Profile README(见 `PROFILE_README.md`)
- [ ] 确认 trading repo 没泄漏 .env / API key
- [ ] 真机测移动端
