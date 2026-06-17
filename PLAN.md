# 个人站 / 作品集 规划

> 王浩阳 · AI Agent / Application Engineer · 2026-06
> GitHub: https://github.com/Mode-AI-Creator

---

## 0. 这个站要解决什么问题

简历是「一页纸的静态证据」,个人站是「可点进去的活证据」。两个核心受众,和简历一致的双轨逻辑:

| 受众 | 来你站上想确认什么 | 站要给的东西 |
|---|---|---|
| HR / 猎头(非技术) | 这人靠不靠谱、能不能联系上、项目像不像真的 | 清晰的一句话定位 + 项目卡片 + 简历 PDF 下载 + 联系方式 |
| 技术面试官 | 代码功底、架构能力、是不是真懂 | 可点进 GitHub 的活项目 + 有深度的 case study + 能 defend 的细节 |

**一个隐形但关键的约束:中国可访问性。** 你目标公司一半在国内(招行金科 / 网易 / 平安 / 字节),站必须在国内能打开、能秒开。这直接决定托管方案(见 §5),很多人忽略这点导致 HR 打不开 = 白做。

---

## 1. 内容架构(信息架构)

单页滚动 + 少量子页。从上到下:

```
┌─ Hero ──────────────────────────────────────┐
│  王浩阳 / Haoyang Wang                        │
│  AI Agent & Application Engineer              │
│  一句话定位 + [简历PDF] [GitHub] [Email]      │
├─ Stats / 战绩条 ─────────────────────────────┤
│  90 tps · mAP 0.918 · 精简3岗位 · 5000+用户   │  ← 可量化成果做成数字条
├─ Featured Projects ──────────────────────────┤
│  项目卡片网格:                                │
│  · OPC (TS, 公开repo, 旗舰)                   │
│  · Crypto Trading Agent (公开repo)            │
│  · autokol (公开repo)                         │
│  · LLM 推理优化 (工作项目, 脱敏case study)     │
│  · 货架识别 CV (工作项目, 脱敏case study)      │
│  · DeepSeek BugBounty (公开repo, 注明合规)     │
├─ Case Study 深挖(可选子页)───────────────────┤
│  每个旗舰项目一篇:背景→架构图→决策→结果        │
├─ Skills / Stack ─────────────────────────────┤
│  技能矩阵(对齐简历技能栈)                      │
├─ About ──────────────────────────────────────┤
│  UCI 数学 3.96 · 1.5年 · 一段真人介绍          │
└─ Footer ─────────────────────────────────────┘
   Email · GitHub · 简历下载 · (可选)RSS/Blog
```

**两类项目分开处理(和简历同逻辑):**
- **公开 repo 项目**(opc / agent_trading / autokol / bugbounty):卡片直接链到 GitHub,有 live 证据
- **工作项目**(LLM 推理 / 货架 CV / 海外业务 / Power Platform):脱敏 case study,不放代码,放架构图 + 量化结果 + 设计决策叙事

---

## 2. 设计方向(geek 风,见末尾选项卡)

候选方向在对话里用预览给你看,这里先记结论位。**我的推荐:混合风**——
- 默认:等宽字体(JetBrains Mono / Geist Mono)+ 大量留白 + 暗色为主 + 单一强调色,专业、HR 看得懂、技术味足
- 彩蛋:一个 `terminal mode` 开关,切到 CLI 交互界面(`$ ls projects/`、boot 动画),给技术面试官惊喜,但不挡 HR 主路径

逻辑和简历一样:**主路径服务非技术 HR,深层彩蛋服务技术面试官**。

---

## 3. 技术栈(推荐 Astro)

| 方案 | 适配度 | 理由 |
|---|---|---|
| **Astro ⭐ 推荐** | ★★★★★ | 静态输出最快、MDX 写 case study 爽、几乎零 JS、部署一键、geek-cred 高;你会 TS(opc 就是) |
| Next.js | ★★★★ | 你 trading 项目用过 React,但对纯作品集偏重 |
| 纯 HTML/CSS + 一点 JS | ★★★ | 最 geek 最轻,但 case study 多了难维护 |

**推荐:Astro + Tailwind + MDX。** 内容用 Markdown 写,改起来跟改简历一样快。

---

## 4. 域名

- 买一个便宜域名,`haoyangwang.dev` / `wanghaoyang.me` / `why.engineering` 之类(~¥70-90/年)
- `.dev` / `.engineering` 自带 geek 味,比 github.io 子域专业
- 不买也行 → 用 `mode-ai-creator.github.io`,但自定义域显著加分

---

## 5. 托管 + 中国可访问性(最关键决策)

这是最容易翻车的地方。各方案在中国大陆的真实表现:

| 方案 | 海外 | 中国大陆 | 备案要求 | 成本 |
|---|---|---|---|---|
| Vercel (`.vercel.app`) | ✅ | ❌ **被墙** | — | 免费 |
| Cloudflare Pages (`.pages.dev`) | ✅ | ⚠️ 子域常被墙/不稳 | — | 免费 |
| **Cloudflare Pages + 自定义域** | ✅ | ⚠️ 能通但偶尔慢 | 无需备案 | 域名钱 |
| GitHub Pages (`.github.io`) | ✅ | ⚠️ 慢/偶尔抽风 | — | 免费 |
| **GitHub Pages + 自定义域** | ✅ | ⚠️ 比裸 github.io 稳一点 | 无需备案 | 域名钱 |
| 国内云 OSS + CDN(阿里/腾讯) | ✅ | ✅ **秒开** | **需 ICP 备案**(几周,要国内主体) | ¥几十/年 |

**现实建议(性价比 + 不折腾):自定义域 + Cloudflare Pages。** 不用备案,海外满速,国内基本能开(偶尔慢但不至于打不开)。如果后期发现国内 HR 反馈打不开,再加国内 CDN 兜底。

> ICP 备案能让国内秒开,但要国内公司/个人主体 + 几周审核,对一个求职作品集太重。先不做。

---

## 6. 前置工作:先把 GitHub 门面补好(半天,ROI 极高)

站会大量链回 GitHub,所以 GitHub 本身得能看。当前问题:profile 空白、仓库无描述。要做:

- [ ] **Profile README**:建一个叫 `Mode-AI-Creator` 的同名 repo,加 `README.md` → 显示在 GitHub 主页顶部(一段自我介绍 + 技能 + 项目导航 + 联系方式)
- [ ] **头像 + name + bio**:设置里补上(头像哪怕用一个几何/字母图也行,空白头像减分)
- [ ] **每个 repo 加 description + topics**:opc 加 `multi-agent` `llm` `content-generation`,agent_trading 加 `trading-bot` `llm-agent` 等,topics 让仓库被搜到也显专业
- [ ] **repo homepage 字段**:站做好后填上个人站链接
- [ ] **检查 4 个 repo 的敏感信息**:bugbounty 那个已有合规免责声明很好;trading 确认 .env / API key 没泄漏(投递前 security 扫一遍)

---

## 7. 内容素材清单(写站前要备齐)

- [ ] Hero 一句话定位(可复用简历概述)
- [ ] Stats 数字条:90 tps / mAP 0.918 / 精简 3 岗位 / 5000+ 用户 / 64K 上下文
- [ ] 每个项目:一句话简介 + 技术栈标签 + 链接(GitHub or case study)
- [ ] 工作项目架构图:OPC 那张 SOP 图、货架识别 drawio 图(脱敏后)
- [ ] OPC 真实产出样例(洗发水那套图文,脱敏)
- [ ] Korea BI 看板 demo 链接(已有公开链接)
- [ ] 简历 PDF(放 `/resume.pdf` 供下载)
- [ ] 一张职业头像(可选但加分)

---

## 8. 构建阶段(建议节奏)

| 阶段 | 内容 | 预估 |
|---|---|---|
| P0 GitHub 门面 | Profile README + 头像 + repo 描述/topics | 半天 |
| P1 脚手架 | Astro 项目 + Tailwind + 选定设计方向骨架 | 半天 |
| P2 主页 | Hero + Stats + 项目卡片网格 + About + Footer | 1-2 天 |
| P3 Case Study | 2-3 篇旗舰项目深挖(MDX) | 1-2 天 |
| P4 彩蛋 | terminal mode(可选,做不完不影响上线) | 1 天 |
| P5 部署 | 域名 + Cloudflare Pages + 国内验证 | 半天 |

**MVP = P0+P1+P2+P5**,2-3 天能上线一个能投的版本。Case study 和彩蛋后续迭代。

---

## 9. 已锁定决策 (2026-06-16)

1. **设计方向:混合风** ✅ — 等宽极简为默认(HR 路径)+ `>_ terminal` 模式开关(技术面试官彩蛋)
2. **托管:先 GitHub Pages 探路** ✅ — 零成本上线测国内速度;后续可加免费 `is-a.dev`/`js.org` 子域提升专业度;马来服务器留作国内访问兜底(反代/镜像),暂不买域名、不备案
3. **范围:一次做全套** ✅ — 主页 + 2-3 篇 case study + terminal 彩蛋模式

## 10. 技术栈最终确认

- **Astro 5 + Tailwind 4 + MDX** — 静态输出,GitHub Pages 友好
- 等宽字体:Geist Mono / JetBrains Mono(本地 self-host woff2,不依赖 Google Fonts 避免国内加载慢)
- terminal mode:轻量 vanilla JS / Astro island,命令解析 + 打字动画
- 部署:GitHub Actions → GitHub Pages
- 环境:Node 25 / pnpm 10 (已确认可用)
