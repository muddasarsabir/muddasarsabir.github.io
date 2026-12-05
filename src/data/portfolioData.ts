import type {
  BlogPost,
  CryptoWallet,
  EducationEntry,
  FreelancePlatform,
  IdeaItem,
  ProjectItem,
  ServiceOffering,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Muhammad Muddasar Sabir',
  shortName: 'Muddasar Sabir',
  handle: 'muddasarsabir',
  role: 'AI/ML & Software Engineer',
  portraitUrl: '/assets/aistudio/main_pro_15dc1ea2.webp',
  contactPortraitUrl: '/assets/aistudio/main_pro_for_cont_15dc1ea2.webp',
  profileVideoUrl: '/assets/aistudio/Untitled_video__11__3b0b06c8.mp4',
  logoUrl: '/assets/aistudio/logo_1cb069a4.webp',
  headline: 'Building scalable intelligence and production software.',
  lead: 'AI/ML Engineer and Software Engineer from Sahiwal, Pakistan. I design end-to-end machine learning pipelines, computer vision and LLM systems, and resilient web backends built to run reliably in production.',
  location: 'Sahiwal, Punjab, Pakistan',
  locationUrl: 'https://goo.gl/maps/rfBmiNuNhyMGb3GP8',
  email: 'mudasarsabir@gmail.com',
  phone: '+92 308 792 1962',
  phoneRaw: '+923087921962',
  whatsappUrl: 'https://wa.me/+923087921962?text=Hi%20There!',
  freeCallUrl:
    'https://p.freecallinc.com/voip/browser-phone/browser-phone.php?cid=85031&sid=85213&psp=12',
  university: 'COMSATS University Islamabad (CUI Sahiwal)',
  universityUrl: 'https://sahiwal.comsats.edu.pk',
  socials: [
    {
      name: 'GitHub',
      handle: '@muddasarsabir',
      url: 'https://github.com/muddasarsabir',
    },
    {
      name: 'LinkedIn',
      handle: 'muddasarsabir',
      url: 'https://www.linkedin.com/in/muddasarsabir/',
    },
    {
      name: 'Facebook',
      handle: 'm.muddasarsabir',
      url: 'https://www.facebook.com/m.muddasarsabir/',
    },
    {
      name: 'WhatsApp',
      handle: '+92 308 792 1962',
      url: 'https://wa.me/+923087921962?text=Hi%20There!',
    },
  ],
  partner: {
    name: "Jabbar Son's Soft Solutions",
    shortName: 'JSSOFTSOLUTIONS',
    tagline: 'Make the Impossible Possible',
    description:
      'Engineering partner supporting full-cycle web, mobile, and applied AI software delivery for regional and international clients.',
    url: 'https://www.jssoftsolutions.live/',
    secondaryUrl: 'https://www.jssoftsolutions.netlify.app',
  },
};

export const KEY_CAPABILITIES_STRIP = [
  {
    value: 'End-to-End',
    label: 'ML Lifecycle',
    detail: 'Data prep through Kubernetes serving',
  },
  {
    value: 'PyTorch & TF',
    label: 'Core Frameworks',
    detail: 'Vision, NLP, and transformer tuning',
  },
  {
    value: 'CUI Sahiwal',
    label: 'Software Engineering',
    detail: 'COMSATS University Islamabad alumni',
  },
  {
    value: 'Global Delivery',
    label: 'Freelance Systems',
    detail: 'Upwork, Fiverr, and direct engineering',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vision-defect-inspector',
    title: 'Real-Time Visual Defect & Object Inspection',
    category: 'Computer Vision',
    year: '2026',
    clientOrContext: 'Industrial Quality Pipeline',
    summary:
      'Low-latency object detection and multi-class surface classification pipeline optimized for edge camera streams.',
    challenge:
      'Raw inspection video feeds suffered from lighting shifts and high false-positive rates on legacy threshold heuristics.',
    architecture:
      'Trained a custom PyTorch detection backbone with domain-randomized augmentations, exported to ONNX Runtime, and wrapped in a containerized FastAPI inference service.',
    outcomeMetric: '96.4% mAP at 38 ms per frame on edge GPU',
    stack: ['PyTorch', 'ONNX Runtime', 'OpenCV', 'Docker', 'FastAPI'],
    artwork: 'vision',
    featured: true,
    repoUrl: 'https://github.com/muddasarsabir',
    liveUrl: 'https://muddasarsabir.netlify.app',
  },
  {
    id: 'llm-support-copilot',
    title: 'Grounded Enterprise Knowledge & LLM Assistant',
    category: 'NLP & LLMs',
    year: '2026',
    clientOrContext: 'Document Intelligence System',
    summary:
      'Retrieval-augmented NLP pipeline combining semantic chunking, hybrid BM25 + vector retrieval, and strict citation verification.',
    challenge:
      'Teams needed fast answers across thousands of technical manuals without hallucinated policies or unverified citations.',
    architecture:
      'Built an indexing pipeline using Hugging Face sentence embeddings, reranking cross-encoders, and MLflow evaluation harnesses tracking faithfulness across release candidates.',
    outcomeMetric: '42% faster ticket triage across 18,000 indexed docs',
    stack: ['Hugging Face', 'Transformers', 'Python', 'MLflow', 'PostgreSQL'],
    artwork: 'nlp',
    featured: false,
    repoUrl: 'https://github.com/muddasarsabir',
  },
  {
    id: 'demand-timeseries-engine',
    title: 'Multi-Horizon Time Series Demand Forecaster',
    category: 'Predictive ML',
    year: '2025',
    clientOrContext: 'Supply & Inventory Analytics',
    summary:
      'Automated forecasting workflow predicting weekly SKU demand with seasonal decomposition and drift alerting.',
    challenge:
      'Static moving-average spreadsheets routinely under-predicted promotional spikes and regional holiday demand shifts.',
    architecture:
      'Combined gradient-boosted lag features with temporal fusion models tracked in MLflow, scheduled via containerized batch retraining jobs.',
    outcomeMetric: '19.8% reduction in forecast MAPE over 12-week horizon',
    stack: ['Scikit-learn', 'PyTorch', 'Pandas', 'MLflow', 'Docker'],
    artwork: 'timeseries',
    featured: false,
    repoUrl: 'https://github.com/muddasarsabir',
  },
  {
    id: 'realtime-fraud-scoring',
    title: 'Streaming Transaction Fraud Detection System',
    category: 'MLOps & Systems',
    year: '2025',
    clientOrContext: 'Risk & Anomaly Scoring API',
    summary:
      'High-throughput anomaly scoring microservice scoring payment events with feature-store consistency and CI/CD shadow deploys.',
    challenge:
      'Imbalanced fraud labels (<0.4% positive rate) and training-serving skew degraded earlier rule-based risk engines.',
    architecture:
      'Engineered real-time sliding-window velocity features paired with calibrated ensemble scoring deployed on Kubernetes with automated drift monitors.',
    outcomeMetric: '99.94% API uptime at sub-25 ms p95 scoring latency',
    stack: ['Kubernetes', 'Docker', 'Scikit-learn', 'C++', 'Prometheus'],
    artwork: 'fraud',
    featured: false,
    repoUrl: 'https://github.com/muddasarsabir',
  },
  {
    id: 'generative-studio-pipeline',
    title: 'Domain-Adapted Generative Synthesis Studio',
    category: 'NLP & LLMs',
    year: '2025',
    clientOrContext: 'Applied Generative AI',
    summary:
      'Controllable generative pipeline for structured synthesis, prompt evaluation, and automated safety/quality guardrails.',
    challenge:
      'Creative and product teams struggled with inconsistent outputs and manual prompt iteration across workflows.',
    architecture:
      'Designed templated conditioning layers, automated rubric scoring, and reproducible experiment registries for side-by-side model comparison.',
    outcomeMetric: '3.2x faster iteration from prototype to production API',
    stack: ['PyTorch', 'TensorFlow', 'Hugging Face', 'TypeScript', 'Docker'],
    artwork: 'generative',
    featured: false,
    repoUrl: 'https://github.com/muddasarsabir',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    index: '01',
    title: 'Model Development & Optimization',
    summary:
      'Custom machine learning architectures engineered from exploratory data analysis through quantization and latency tuning.',
    deliverables: [
      'PyTorch & TensorFlow training pipelines',
      'Feature engineering & class-imbalance calibration',
      'ONNX / TensorRT inference optimization',
    ],
  },
  {
    index: '02',
    title: 'Computer Vision & NLP Pipelines',
    summary:
      'Production vision and language systems tailored for object detection, document understanding, and domain-specific LLMs.',
    deliverables: [
      'Object detection & defect classification',
      'RAG & Hugging Face transformer fine-tuning',
      'Structured extraction & semantic search',
    ],
  },
  {
    index: '03',
    title: 'End-to-End MLOps & Deployment',
    summary:
      'Reproducible experiment tracking, containerized model serving, and automated retraining triggers when data shifts.',
    deliverables: [
      'MLflow experiment & model registry setup',
      'Docker & Kubernetes microservice orchestration',
      'Data drift detection & CI/CD validation gates',
    ],
  },
  {
    index: '04',
    title: 'Full-Stack Software Engineering',
    summary:
      'Clean web applications, APIs, and interactive data interfaces connecting AI capabilities directly to end users.',
    deliverables: [
      'TypeScript, React & Node.js interfaces',
      'C++ & Python performance-critical services',
      'Relational databases & scalable REST APIs',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Systems performance paired with rapid ML prototyping',
    items: [
      { name: 'Python', context: 'Model training, data pipelines, FastAPI inference services' },
      { name: 'C++', context: 'Algorithmic foundations, memory-safe & low-latency modules' },
      { name: 'TypeScript & JavaScript', context: 'Modern React frontends, Node.js APIs, full-stack tooling' },
      { name: 'SQL', context: 'Analytical queries, schema design, feature aggregation' },
    ],
  },
  {
    id: 'ml-frameworks',
    title: 'AI, Deep Learning & NLP',
    subtitle: 'Training, fine-tuning, and evaluation toolchains',
    items: [
      { name: 'PyTorch & TensorFlow', context: 'Custom architectures, transfer learning, distributed training' },
      { name: 'Hugging Face Transformers', context: 'Fine-tuning LLMs, embeddings, tokenization pipelines' },
      { name: 'Scikit-learn', context: 'Tabular modeling, time-series baselines, anomaly detection' },
      { name: 'OpenCV', context: 'Image preprocessing, geometric calibration, frame streaming' },
    ],
  },
  {
    id: 'mlops-tools',
    title: 'MLOps, Databases & Infrastructure',
    subtitle: 'Containerization, tracking, and reliable deployment',
    items: [
      { name: 'MLflow', context: 'Experiment metrics, parameter versioning, model registry' },
      { name: 'Docker & Kubernetes', context: 'Reproducible builds, autoscaling inference pods, health probes' },
      { name: 'CI/CD Pipelines', context: 'Automated model evaluation gates and continuous delivery' },
      { name: 'PostgreSQL & Vector Stores', context: 'Structured application data and semantic retrieval indices' },
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'bachelor',
    level: 'Bachelor of Science in Software Engineering',
    institution: 'COMSATS University Islamabad — Sahiwal Campus (CUI Sahiwal)',
    location: 'Sahiwal, Punjab, Pakistan',
    period: 'Undergraduate Degree',
    focus:
      'Core computer science, algorithms and data structures in C++, software architecture, database systems, and applied machine intelligence.',
  },
  {
    id: 'college',
    level: 'Intermediate (Pre-Engineering / Computer Science)',
    institution: 'Higher Secondary College Education',
    location: 'Punjab, Pakistan',
    period: 'Higher Secondary',
    focus:
      'Applied mathematics, calculus, linear algebra, and foundational programming principles preparing for university software engineering.',
  },
  {
    id: 'school',
    level: 'Matriculation (Science)',
    institution: 'Secondary School Education',
    location: 'Punjab, Pakistan',
    period: 'Secondary',
    focus:
      'Strong grounding in mathematics, physics, and analytical problem solving.',
  },
];

export const FREELANCE_PLATFORMS: FreelancePlatform[] = [
  {
    id: 'upwork',
    platform: 'Upwork',
    handle: 'M. Muddasar Sabir',
    summary:
      'Long-term ML engineering, computer vision pipelines, and custom full-stack web deliverables for global teams.',
    focusAreas: 'ML Systems · APIs · Full-Stack',
    url: 'https://www.upwork.com/freelancers/~019de8ccc156c7b125?viewMode=1',
  },
  {
    id: 'fiverr',
    platform: 'Fiverr',
    handle: 'm_mudasar_sabir',
    summary:
      'Scoped AI prototypes, predictive models, data dashboards, and responsive web builds delivered with clean documentation.',
    focusAreas: 'AI Prototypes · Web Apps · Automation',
    url: 'https://www.fiverr.com/m_mudasar_sabir',
  },
  {
    id: 'freelancer',
    platform: 'Freelancer',
    handle: 'mudasarsabir',
    summary:
      'Fixed-milestone engineering engagements covering Python automation, model evaluation, and deployment workflows.',
    focusAreas: 'Python · Deployment · Advisory',
    url: 'https://www.freelancer.com/u/mudasarsabir',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'mlops-drift-pipelines',
    title: 'Designing Automated Data Drift Detection & Retraining Loops',
    topic: 'MLOps',
    publishedAt: 'November 2026',
    readTime: '6 min read',
    excerpt:
      'Why production models silently degrade after launch and how statistical distribution checks trigger safe, versioned retraining in MLflow and Kubernetes.',
    sections: [
      {
        heading: 'Silent decay after deployment',
        body: 'Most ML failures are not crashes—the endpoint keeps returning HTTP 200 while input distributions quietly shift away from training baselines. Tracking feature population stability index (PSI) and prediction confidence histograms catches drift days before business KPIs drop.',
      },
      {
        heading: 'Gated retraining over blind automation',
        body: 'Automatic retraining without validation gates can promote worse weights into production. Every candidate model logged in MLflow should pass slice-level regression checks and shadow traffic comparison before swapping the Kubernetes service weight.',
      },
    ],
    takeaways: [
      'Log feature summaries alongside inference predictions',
      'Separate drift alerting from automated weight promotion',
      'Keep rollback artifacts immutable inside container registries',
    ],
  },
  {
    id: 'edge-vision-latency',
    title: 'Cutting Computer Vision Inference Latency by 3x Without Accuracy Loss',
    topic: 'Computer Vision',
    publishedAt: 'October 2026',
    readTime: '5 min read',
    excerpt:
      'Practical notes on moving PyTorch object detectors into ONNX Runtime, eliminating Python preprocessing bottlenecks, and batching frame queues.',
    sections: [
      {
        heading: 'The hidden cost of CPU preprocessing',
        body: 'Teams often obsess over backbone FLOPs while spending 60% of frame time decoding JPEGs and resizing tensors on a single Python thread. Moving color conversion and normalization closer to the inference graph yields immediate latency gains.',
      },
      {
        heading: 'FP16 calibration and verification',
        body: 'Exporting to ONNX and benchmarking FP16 precision against a representative validation slice preserves mAP while cutting memory bandwidth requirements substantially on edge accelerators.',
      },
    ],
    takeaways: [
      'Profile preprocessing and post-processing separately from forward pass',
      'Validate quantized weights on edge-case lighting slices',
      'Pin container runtime versions for deterministic latency',
    ],
  },
  {
    id: 'rag-evaluation-discipline',
    title: 'Evaluating Enterprise LLM Applications Beyond Vibe Checks',
    topic: 'LLMs',
    publishedAt: 'September 2026',
    readTime: '7 min read',
    excerpt:
      'Building a repeatable evaluation suite measuring retrieval recall, citation faithfulness, and refusal accuracy before shipping prompt or chunking changes.',
    sections: [
      {
        heading: 'Decoupling retrieval from generation',
        body: 'When an assistant gives a wrong answer, you need to know whether the retriever missed the relevant passage or the generator ignored it. Measuring Recall@K independently prevents blind prompt-tweaking.',
      },
      {
        heading: 'Regression datasets from real failures',
        body: 'Every ambiguous edge case or hallucinated citation discovered in staging becomes a permanent test fixture evaluated in CI before any embedding model or prompt template update merges.',
      },
    ],
    takeaways: [
      'Score retriever recall separately from answer faithfulness',
      'Enforce explicit citation spans for factual claims',
      'Version prompt templates alongside model parameters',
    ],
  },
  {
    id: 'feature-consistency-sql',
    title: 'Eliminating Training-Serving Skew in Real-Time Risk Scoring',
    topic: 'Data Engineering',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'How shared feature definitions prevent subtle time-window leaks between offline training notebooks and low-latency online scoring APIs.',
    sections: [
      {
        heading: 'Why offline AUC lies',
        body: 'A single leaky aggregate window computed with future rows in pandas can inflate validation AUC while collapsing in production. Point-in-time joins ensure training features only see events strictly prior to the decision timestamp.',
      },
      {
        heading: 'Single-source transformations',
        body: 'Sharing normalization bounds and rolling-window definitions between batch backfill jobs and live API handlers eliminates silent discrepancies across environments.',
      },
    ],
    takeaways: [
      'Enforce strict point-in-time timestamps on all historical joins',
      'Unit-test feature parity between batch and online paths',
      'Monitor null rates as a first-class pipeline metric',
    ],
  },
];

export const INITIAL_IDEAS: IdeaItem[] = [
  {
    id: 'urdu-asr-edge',
    title: 'Compact Urdu & English Code-Switched Voice Transcriber',
    stage: 'Prototyping',
    domain: 'Speech & NLP',
    createdAt: '2026',
    summary:
      'Lightweight speech-to-text adapter fine-tuned for natural Urdu-English mixed technical conversations that runs locally on consumer laptops.',
    architectureNote:
      'Quantized encoder-decoder checkpoint paired with domain glossary biasing for engineering terms.',
    upvotes: 24,
  },
  {
    id: 'crop-leaf-triage',
    title: 'Offline-First Crop Health Diagnostic Aid for Sahiwal Farmers',
    stage: 'Exploring',
    domain: 'Computer Vision',
    createdAt: '2026',
    summary:
      'Mobile-ready vision model identifying early wheat and cotton leaf stress without requiring continuous rural cellular connectivity.',
    architectureNote:
      'MobileNet-class quantized classifier packaged with localized agronomic guidance cards.',
    upvotes: 31,
  },
  {
    id: 'mlflow-diff-cli',
    title: 'Zero-Config MLflow Experiment Diff & Drift CLI',
    stage: 'Open Source',
    domain: 'MLOps Tooling',
    createdAt: '2025',
    summary:
      'Terminal utility comparing two MLflow runs side-by-side across confusion matrices, latency percentiles, and dataset hashes in CI pull requests.',
    architectureNote:
      'Single-binary CLI outputting clean markdown regression tables directly onto GitHub PRs.',
    upvotes: 19,
  },
  {
    id: 'cpp-tensor-profiler',
    title: 'Lightweight C++ Inference Memory Profiler',
    stage: 'Exploring',
    domain: 'Systems & C++',
    createdAt: '2025',
    summary:
      'Deterministic memory allocation tracer for C++ / ONNX inference workers to catch buffer spikes before deploying to constrained edge nodes.',
    architectureNote:
      'Minimal LD_PRELOAD allocator hook emitting compact flamegraph traces.',
    upvotes: 14,
  },
];

export const CRYPTO_WALLETS: CryptoWallet[] = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin Mainnet',
    address: '1DXey6wgv6ibF7xZhKoL1XpUgc7EnZu2Sm',
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'ERC-20',
    address: '0x9c48c675e265038E982281427d6E4D09a87321D9',
  },
  {
    id: 'xmr',
    name: 'Monero',
    symbol: 'XMR',
    network: 'Monero Mainnet',
    address:
      '432YXDa71aRVf5Utf2qYHoik1wvwGEJQDKhK4iunQNh75Ew1aSTjqpdYoaEfHWMsapTpXhg2xDRdoSnd2KS8Lm9TM86JsQG',
  },
];
