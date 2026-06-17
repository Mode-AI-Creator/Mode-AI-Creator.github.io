export type ProjectKind = "oss" | "work";

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  kind: ProjectKind;
  stack: string[];
  blurb: string;
  /** 几个字的项目特点,不放量化指标 */
  highlights?: string[];
  repo?: string;
  caseStudy?: string;
  status?: string;
  termLine: string;
}

export const projects: Project[] = [
  {
    id: "bugbounty",
    index: "01",
    title: "DeepSeek BugBounty Hunter",
    subtitle: "LLM 驱动的授权渗透测试助手",
    kind: "oss",
    stack: ["Python", "DeepSeek", "Security"],
    blurb:
      "强调「顶级猎手思维」而非「自动化扫描器堆叠」的 LLM 渗透测试助手。仅供合法授权场景(自有靶场 / 赏金 scope / 书面合同 / CTF),内置明确合规免责。",
    highlights: ["猎手思维而非扫描器", "合规授权优先"],
    repo: "https://github.com/Mode-AI-Creator/deepseek_bugbounty_hunter",
    termLine: "authorized pentest assistant · compliance-first",
  },
  {
    id: "agent-trading",
    index: "02",
    title: "Crypto Trading Agent",
    subtitle: "加密自动交易 Agent · OKX 实盘",
    kind: "oss",
    stack: ["Python", "FastAPI", "React", "DeepSeek", "OKX"],
    blurb:
      "alt-data 驱动的 LLM 决策交易系统,Function Calling 包装下单 / 查仓工具,把行情、资讯、信号融进 prompt 由模型判断,实盘小资金跑过。",
    highlights: ["alt-data 驱动决策", "OKX 实盘验证"],
    repo: "https://github.com/Mode-AI-Creator/agent_trading",
    termLine: "crypto trading agent · LLM decisions · live",
  },
  {
    id: "autokol",
    index: "03",
    title: "autokol",
    subtitle: "加密 KOL 自动内容引擎",
    kind: "oss",
    stack: ["Python", "FastAPI", "React", "DeepSeek"],
    blurb:
      "面向加密领域的 KOL 内容自动生成引擎:抓行情 / 资讯 → LLM 生成结构化观点与文案 → 多平台分发。和交易 Agent 共用一套数据与基础设施思路。",
    highlights: ["自动选题到分发", "LLM 内容引擎"],
    repo: "https://github.com/Mode-AI-Creator/autokol",
    termLine: "crypto KOL content engine · auto-publish",
  },
  {
    id: "opc",
    index: "04",
    title: "OPC",
    subtitle: "多 Agent 多模态内容生产流水线",
    kind: "work",
    stack: ["TypeScript", "DeepSeek-V4", "火山引擎方舟", "Zod"],
    blurb:
      "把一份市场调研报告,端到端跑成可投放的产品策略卡 + 主图 + 双平台文案 + 短视频。多个分工明确的 LLM agent 协作,产物全程落库、可追溯、可「抽卡」重生成。",
    highlights: ["多模态内容流水线", "可抽卡重生成"],
    repo: "https://github.com/Mode-AI-Creator/opc",
    caseStudy: "opc",
    termLine: "multi-agent content pipeline · 13 stages · TS",
  },
  {
    id: "llm-infra",
    index: "05",
    title: "LLM 推理栈优化",
    subtitle: "本地化大模型 · 生产环境",
    kind: "work",
    stack: ["vLLM", "Qwen FP8", "MTP", "PagedAttention"],
    blurb:
      "敏感数据不出域的本地化大模型部署。从消费级显卡验证量化方案,到生产集群放大,把一个跑不动的本地服务调到真正能扛业务流。",
    highlights: ["敏感数据不出域", "消费级显卡先验证"],
    caseStudy: "llm-infra",
    termLine: "vLLM serving stack · local · FP8 KV",
  },
  {
    id: "cv-shelf",
    index: "06",
    title: "货架商品识别 CV",
    subtitle: "自动 share-of-shelf 盘点",
    kind: "work",
    stack: ["YOLO11", "DINOv2", "PyTorch", "FastAPI"],
    blurb:
      "识别货架上的商品并区分品牌,统计铺货率。三段式架构:检测 → 品牌分类 → VLM 语义兜底,配 AI 辅助标注 pipeline 压低标注成本。",
    highlights: ["三段式架构", "AI 辅助标注"],
    caseStudy: "cv-shelf",
    termLine: "shelf product recognition · YOLO11 + DINOv2",
  },
];
