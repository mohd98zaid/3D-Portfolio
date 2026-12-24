export interface CareerItem {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  description?: string;
  pipeline?: string[];
  highlights?: string[];
  tools: string;
  image?: string;
  link: string;
}

export const portfolioData: {
  metrics: MetricItem[];
  career: CareerItem[];
  projects: ProjectItem[];
  certifications: string[];
} = {
  metrics: [
    { value: "5.8+ yrs", label: "Engineering at TCS" },
    { value: "3.5+ yrs", label: "Production GenAI systems" },
    { value: "~60%", label: "Less Java doc overhead" },
    { value: "~50%", label: "Less code-flow analysis time" },
  ],
  career: [
    {
      company: "TCS - Healthcare",
      role: "AI Engineer, GenAI Architect & Team Lead",
      period: "Sep 2023 – Present",
      achievements: [
        "Built a 3-agent LangGraph PR review system that analyses changes, posts inline GitHub comments, and scores every finding with an independent LLM judge.",
        "Built a Claude, LangChain, and RAG solution generating documentation from legacy Java, cutting documentation overhead by about 60%.",
        "Engineered a custom AST parser chunking code by class and method with OpenAI embeddings and FAISS retrieval over large codebases.",
        "Architected an app converting code-flow diagrams into business logic, cutting manual analysis time by about 50%.",
        "Built a Figma MCP-to-React pipeline with Claude, GPT, and Playwright validation reaching 80%+ design system compliance.",
        "Set up LangSmith evaluation and monitoring for faithfulness, relevance, unsupported claims, latency, and token cost, plus Copilot-based assistants and user story generation.",
        "Deployed containerized FastAPI services on Azure with retries, backoff, and output validation, leading 3 to 6 engineers across delivery and client sessions.",
      ],
    },
    {
      company: "TCS - BFSI",
      role: "Capital Markets Trade Surveillance · KDB+/q",
      period: "Mar 2022 – Aug 2023",
      achievements: [
        "Optimised real-time FICC trade surveillance on KDB+/q under FCA and MAR frameworks, improving alert precision and extending controls to DFSA and CBUAE requirements.",
        "Maintained high-throughput tick data pipelines, wrote time-series queries, and led root-cause analysis of production data issues.",
      ],
    },
    {
      company: "TCS - Aviation",
      role: "Database Management & Optimisation · SQL",
      period: "Apr 2021 – Mar 2022",
      achievements: [
        "Optimised relational databases and built SQL ETL pipelines with indexing and partitioning for analytics dashboards.",
      ],
    },
    {
      company: "Dweepi Infotech",
      role: "Systems & Data Intern",
      period: "Jul 2019 – Dec 2019",
      achievements: [
        "Worked on Linux kernel device drivers, interrupt handling, memory management, and patch testing.",
      ],
    },
  ],
  projects: [
    {
      title: "DataHunt",
      category: "Evidence-Backed Research Agent",
      description:
        "Research and job discovery system with custom agent orchestration that ties extracted claims to their sources, with SSRF protection, model failover, and automated tests.",
      pipeline: ["Query", "Agent", "Sources", "Verify"],
      highlights: [
        "Claim-to-source grounding across retrieved pages",
        "SSRF protection and multi-model failover",
        "Automated test suite covering extraction flows",
      ],
      tools: "Python, FastAPI, Gemini, SQLite",
      link: "https://github.com/mohd98zaid/DataHunt-Agent",
    },
    {
      title: "RepoPilot",
      category: "Local-First AI Code Assistant",
      description:
        "Plan, retrieve, analyse, and verify workflows over codebases using Tree-sitter and SQLite FTS5 hybrid retrieval, isolated Git worktrees, and Docker test sandboxes.",
      pipeline: ["Plan", "Retrieve", "Patch", "Sandbox"],
      highlights: [
        "Tree-sitter AST + SQLite FTS5 hybrid retrieval",
        "Patches isolated inside separate Git worktrees",
        "Test execution verified inside Docker sandboxes",
      ],
      tools: "LangGraph, FastAPI, React, Ollama, Docker",
      link: "https://github.com/mohd98zaid/RepoPilot---AI-Developer-OS",
    },
    {
      title: "QuoteXtract",
      category: "LLM Quotation Processing",
      description:
        "LLM pipeline extracting quotation PDFs into structured data with a tool-calling assistant, email intake, and a review and approval workflow.",
      pipeline: ["Email", "PDF Parse", "Validate", "Approve"],
      highlights: [
        "Structured extraction via local or OpenAI models",
        "Tool-calling assistant for quote and system status",
        "Email intake connected to human approval flow",
      ],
      tools: "TypeScript, Node.js, PostgreSQL, Docker",
      link: "https://github.com/mohd98zaid/QuoteXtract",
    },
    {
      title: "QuantDSS",
      category: "Trading Decision Support System",
      description:
        "Live market data pipeline with an 11-layer signal filter and a 17-rule risk engine for Indian equities.",
      tools: "FastAPI, TimescaleDB, Redis, Kafka, Next.js",
      image: "/images/quantdss.png",
      link: "https://github.com/mohd98zaid/QuantDSS",
    },
    {
      title: "FileForge",
      category: "Browser-Native AI File Toolkit",
      tools:
        "Next.js, TypeScript, ONNX Runtime Web, Tesseract.js, FFmpeg WASM, Tailwind",
      image: "/images/fileforge.png",
      link: "https://forgetech.vercel.app",
    },
    {
      title: "RepairDeskz",
      category: "Repair Shop Management",
      tools:
        "Next.js, FastAPI, PostgreSQL, Redis, WhatsApp Business API, Three.js, GSAP",
      image: "/images/repairdeskz.png",
      link: "https://repairdeskz.vercel.app",
    },
  ],
  certifications: [
    "LangChain for LLM Application Development",
    "Building Systems with the ChatGPT API",
    "Generative AI with Large Language Models (AWS)",
    "Microsoft Certified: Azure AI Fundamentals",
    "KX Advanced Course, Levels 1 to 3",
    "Data Analysis with Python (freeCodeCamp)",
  ],
};
