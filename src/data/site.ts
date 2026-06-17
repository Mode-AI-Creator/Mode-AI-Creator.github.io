export const site = {
  name: "Mode Wang",
  nameEn: "Mode Wang",
  role: "AI Engineering",
  headline: "Building AI that sees, decides, and acts.",
  subtitle: "We shape our tools, then our tools shape us.",
  email: "why20010214@163.com",
  github: "https://github.com/Mode-AI-Creator",
  githubHandle: "Mode-AI-Creator",
};

// 纯技术向数字,不带业务/求职色彩
export const stats = [
  { value: "90", unit: "tps", label: "本地推理吞吐", sub: "vLLM · FP8 · MTP" },
  { value: "0.918", unit: "mAP", label: "货架检测精度", sub: "YOLO11 @0.5" },
  { value: "13", unit: "agents", label: "OPC 流水线阶段", sub: "multi-agent" },
  { value: "64", unit: "K ctx", label: "消费级显卡长上下文", sub: "RTX 3070 · llama.cpp" },
];

export const skills = [
  {
    group: "Algorithms",
    items: ["Transformer", "Stable Diffusion", "Diffusion Models", "TurboQuant", "MTP", "RoPE", "FP8 Quantization", "Flash Attention"],
  },
  {
    group: "AI Agent",
    items: ["Multi-Agent Orchestration", "Function Calling", "MCP", "AI Harness Engineering", "RAG", "Prompt Engineering", "vLLM", "llama.cpp", "PagedAttention"],
  },
  {
    group: "CV / ML",
    items: ["YOLO11 / YOLO-World", "DINOv2", "PyTorch", "Ultralytics", "RandomForest", "XGBoost", "Auto-labeling Pipeline"],
  },
  {
    group: "Engineering",
    items: ["TypeScript", "Python", "FastAPI", "Flask", "Node / Express", "React + Vite", "Docker", "Linux", "CUDA", "Git"],
  },
];
