export type ServiceOption =
  | 'Android App Development'
  | 'Website Development'
  | '3D Animation'
  | '3D Product Modeling'
  | 'AI Agents & Automation'
  | 'General Inquiry';

export interface CapabilityGroup {
  area: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  title: ServiceOption;
  icon: 'smartphone' | 'globe' | 'film' | 'box' | 'bot';
  description: string;
  deliverables: string;
}

export type ProjectCategory = 'Android' | 'Web' | '3D & Spatial' | 'AI Systems';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  stack: string;
  summary: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  serviceTarget: ServiceOption;
  deliverables: string[];
  liveUrl?: string;
}

export interface Studio3DItem {
  id: string;
  title: string;
  discipline: '3D Product Modeling' | '3D Animation';
  year: string;
  renderer: string;
  durationOrSpec: string;
  summary: string;
  image: string;
  imageAlt: string;
  lightingNotes: string;
  deliverables: string[];
}

export interface AIWorkflowStep {
  step: string;
  label: string;
  detail: string;
}

export interface AISolutionItem {
  id: string;
  title: string;
  domain: string;
  latencyTarget: string;
  summary: string;
  steps: AIWorkflowStep[];
}

export interface StudioUpdateItem {
  id: string;
  date: string;
  topic: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_studio_showcase_1796972671799.jpg',
  alt: 'Minimalist studio composition showing matte black precision hardware, optical glass prism, and lime anodized aluminum ring on stone.',
};

export const AI_FEATURE_MEDIA = {
  image: '/src/assets/images/ai_agent_architecture_1796972674153.jpg',
  alt: 'Isometric 3D visualization of matte graphite and frosted glass compute modules linked by lime-green optical signal paths.',
};

export const STUDIO_METRICS = [
  { label: 'Core Disciplines', value: '05', detail: 'Mobile, Web, 3D, Motion & AI' },
  { label: 'Android & Web Builds', value: '24+', detail: 'Production apps & platforms shipped' },
  { label: '3D Assets & Reels', value: '40+', detail: 'Physically accurate product renders' },
  { label: 'Response Time', value: '< 24h', detail: 'Direct founder communication' },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    area: 'Mobile & Web Engineering',
    items: ['Kotlin', 'Jetpack Compose', 'React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  {
    area: '3D & Real-Time Spatial',
    items: ['Blender', 'Cycles / Octane', 'Substance Painter', 'Three.js', 'GLTF / WebGL'],
  },
  {
    area: 'AI Agents & Backend',
    items: ['Gemini Tool Calling', 'Python / FastAPI', 'Node.js', 'PostgreSQL', 'Automated Pipelines'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'android',
    title: 'Android App Development',
    icon: 'smartphone',
    description:
      'Native Android applications built for speed, offline resilience, and intuitive mobile UX.',
    deliverables: 'Kotlin · Jetpack Compose · Play Store Release',
  },
  {
    id: 'web',
    title: 'Website Development',
    icon: 'globe',
    description:
      'Fast, responsive, standards-compliant websites and web applications tailored to your brand.',
    deliverables: 'React · TypeScript · Accessible UI Systems',
  },
  {
    id: '3d-animation',
    title: '3D Animation',
    icon: 'film',
    description:
      'Studio-lit motion sequences, product reveals, and technical storytelling in 3D space.',
    deliverables: '4K Motion Reels · Camera Choreography · Compositing',
  },
  {
    id: '3d-modeling',
    title: '3D Product Modeling',
    icon: 'box',
    description:
      'Clean, physically accurate 3D assets, shaders, and renders ready for web, print, or AR.',
    deliverables: 'CAD Cleanup · PBR Texturing · Interactive GLTF',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents & Automation',
    icon: 'bot',
    description:
      'Practical AI workflows, tool-calling agents, and automated pipelines that remove repetitive work.',
    deliverables: 'Structured Tool Calls · API Orchestration · Guardrails',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fieldpulse-android',
    title: 'FieldPulse Telemetry Companion',
    category: 'Android',
    year: '2026',
    stack: 'Kotlin · Jetpack Compose · BLE',
    summary:
      'Offline-first Android companion app for industrial site engineers to inspect live sensor logs, annotate faults, and sync diagnostics over intermittent cellular links.',
    outcome: 'Reduced manual site inspection reporting time by 42% across 18 field crews.',
    image: '/src/assets/images/project_android_telemetry_1796972672815.jpg',
    imageAlt: 'Matte black Android phone displaying FieldPulse site telemetry chart on a stone surface.',
    serviceTarget: 'Android App Development',
    deliverables: [
      'Material 3 dark & daylight field-legible interface',
      'Local Room persistence queue with automatic background sync',
      'Real-time Bluetooth Low Energy diagnostic waveform charts',
    ],
  },
  {
    id: 'monolith-web-system',
    title: 'Atelier Grid Architectural Platform',
    category: 'Web',
    year: '2026',
    stack: 'React · TypeScript · Tailwind CSS',
    summary:
      'High-speed portfolio and project archive engineered for an architectural practice, featuring strict grid pacing, keyboard-accessible filtering, and sub-second page transitions.',
    outcome: 'Achieved 99 Lighthouse performance score and doubled qualified studio inquiries in 90 days.',
    image: '/src/assets/images/project_web_platform_1796972673267.jpg',
    imageAlt: 'Minimalist studio monitor showing monochrome architectural web layout with lime action button.',
    serviceTarget: 'Website Development',
    deliverables: [
      'Custom responsive typographic scale and modular grid layout',
      'Instant client-side discipline and year filtering',
      'Optimized image pipeline with responsive aspect preservation',
    ],
  },
  {
    id: 'kinetix-rotary-launch',
    title: 'Kinetix R1 Hardware Launch Suite',
    category: '3D & Spatial',
    year: '2025',
    stack: 'Blender Cycles · Substance · WebGL',
    summary:
      'Full 3D product modeling and interactive launch visuals for a machined desktop audio controller, covering knurled metal shaders, exploded CAD assembly, and studio stills.',
    outcome: 'Delivered 14 print-resolution hero stills and a 60fps interactive web product reel.',
    image: '/src/assets/images/studio_3d_rotary_controller_1796972673548.jpg',
    imageAlt: 'Studio 3D render of charcoal anodized rotary dial with lime calibration ring.',
    serviceTarget: '3D Product Modeling',
    deliverables: [
      'Sub-millimeter bevel modeling from engineering STEP files',
      'Anodized aluminum & micro-knurl procedural PBR shaders',
      '4K studio turntable and close-up macro lighting passes',
    ],
  },
  {
    id: 'triage-dispatch-agent',
    title: 'OpsDesk Intake & Routing Agent',
    category: 'AI Systems',
    year: '2026',
    stack: 'TypeScript · Tool Calling · Webhooks',
    summary:
      'Structured AI intake pipeline that classifies incoming technical support tickets, extracts hardware serial numbers, checks warranty status, and drafts verified operator responses.',
    outcome: 'Automated 68% of tier-1 ticket classification with deterministic schema validation.',
    image: '/src/assets/images/ai_agent_architecture_1796972674153.jpg',
    imageAlt: 'Isometric 3D compute nodes connected by lime optical signal pathways.',
    serviceTarget: 'AI Agents & Automation',
    deliverables: [
      'Strict JSON schema validation before downstream CRM writes',
      'Human-in-the-loop escalation threshold for ambiguous cases',
      'Audit log of every tool call and source document reference',
    ],
  },
];

export const STUDIO_3D_ITEMS: Studio3DItem[] = [
  {
    id: 'rotary-controller-study',
    title: 'Precision Rotary Controller — Material & Rim Study',
    discipline: '3D Product Modeling',
    year: '2026',
    renderer: 'Blender Cycles · 4K EXR',
    durationOrSpec: '142K Quads · PBR 4K Maps',
    summary:
      'Machined charcoal aluminum enclosure paired with micro-diamond knurling and an emissive calibration ring calibrated for physical light falloff.',
    image: '/src/assets/images/studio_3d_rotary_controller_1796972673548.jpg',
    imageAlt: '3D render of matte charcoal desktop rotary audio dial with lime ring.',
    lightingNotes: 'Three-point softbox cyclorama rig with subtle cool rim separation.',
    deliverables: [
      'Clean quad topology ready for subdivision and close-up macro shots',
      'Custom anisotropic brushed metal and knurl normal maps',
      'Color-managed ACEScg compositing passes',
    ],
  },
  {
    id: 'optics-exploded-reel',
    title: 'Prime Cinema Lens — Exploded Mechanical Sequence',
    discipline: '3D Animation',
    year: '2025',
    renderer: 'Blender Cycles · 60fps',
    durationOrSpec: '00:28 Launch Reel · 3840x2160',
    summary:
      'Synchronized exploded-view animation revealing multi-coated glass elements, aperture blades, and anodized lens barrels in crisp axial alignment.',
    image: '/src/assets/images/studio_3d_optics_exploded_1796972674288.jpg',
    imageAlt: 'Exploded 3D render of black anodized camera lens barrels and glass elements.',
    lightingNotes: 'Overhead diffused strip light with refractive caustics enabled.',
    deliverables: [
      '28-second choreographed mechanical reveal at 60 frames per second',
      'Physically accurate dispersion and anti-reflective glass shaders',
      'Isolated alpha-channel passes for web hero integration',
    ],
  },
];

export const AI_SOLUTIONS: AISolutionItem[] = [
  {
    id: 'support-triage',
    title: 'Inbound Lead & Support Triage Agent',
    domain: 'Operations Automation',
    latencyTarget: '1.8s median response',
    summary:
      'Reads incoming project briefs or customer tickets, validates required fields, enriches company context, and routes structured summaries directly to team queues.',
    steps: [
      {
        step: '01',
        label: 'Signal Intake',
        detail: 'Ingests form submissions, emails, or webhook events and normalizes attachments.',
      },
      {
        step: '02',
        label: 'Schema Extraction',
        detail: 'Maps unstructured prose into strict scope, budget range, urgency, and product line fields.',
      },
      {
        step: '03',
        label: 'Tool Verification',
        detail: 'Queries internal knowledge base and CRM records via read-only typed tool calls.',
      },
      {
        step: '04',
        label: 'Action & Handoff',
        detail: 'Creates a prioritized brief with confidence flags and drafts a clear reply for review.',
      },
    ],
  },
  {
    id: 'document-pipeline',
    title: 'Technical Spec & Document Extraction Pipeline',
    domain: 'Document Intelligence',
    latencyTarget: 'Batch & Real-time',
    summary:
      'Converts dense PDFs, BOM spreadsheets, and vendor quotes into clean relational records with line-item verification and discrepancy alerts.',
    steps: [
      {
        step: '01',
        label: 'Document Parsing',
        detail: 'Splits multi-page specifications and tables while preserving unit headers and footnotes.',
      },
      {
        step: '02',
        label: 'Normalized Mapping',
        detail: 'Standardizes part numbers, tolerances, currencies, and delivery lead times.',
      },
      {
        step: '03',
        label: 'Cross-Check Rules',
        detail: 'Flags missing tolerances, duplicate SKUs, or arithmetic mismatches automatically.',
      },
      {
        step: '04',
        label: 'Clean Export',
        detail: 'Outputs verified JSON, CSV, or direct database inserts with page-level citations.',
      },
    ],
  },
  {
    id: 'release-copilot',
    title: 'Engineering Release & Changelog Orchestrator',
    domain: 'Developer Workflows',
    latencyTarget: 'CI-triggered',
    summary:
      'Synthesizes merged pull requests, Android build artifacts, and QA notes into concise human-readable release summaries and stakeholder dispatches.',
    steps: [
      {
        step: '01',
        label: 'Commit Aggregation',
        detail: 'Collects merged diffs, ticket references, and build tags at release cut.',
      },
      {
        step: '02',
        label: 'Impact Grouping',
        detail: 'Categorizes changes into user-facing improvements, fixes, and breaking migrations.',
      },
      {
        step: '03',
        label: 'Tone Calibration',
        detail: 'Formats concise notes for internal QA teams and clean summaries for public changelogs.',
      },
      {
        step: '04',
        label: 'Scheduled Dispatch',
        detail: 'Publishes approved notes to studio channels and archives versioned documentation.',
      },
    ],
  },
];

export const STUDIO_UPDATES: StudioUpdateItem[] = [
  {
    id: 'android-compose-architecture-2026',
    date: '2026-11-18',
    topic: 'Android Engineering',
    readTime: '3 min read',
    title: 'Offline-first state synchronization patterns for Jetpack Compose field apps',
    summary:
      'How we structure deterministic local queues, conflict resolution, and daylight-contrast Material 3 themes for mobile tools used outside reliable Wi-Fi.',
    body: [
      'Field applications fail most often at the boundary between local persistence and intermittent connectivity. Rather than treating offline mode as an error state, our Android builds treat the local database as the single source of truth for every screen.',
      'User actions write immediately to a typed mutation queue with optimistic UI feedback, while background WorkManager jobs reconcile pending records cleanly when network reachability returns.',
      'Combined with high-contrast typography and deliberate touch targets, operators can complete workflows outdoors without waiting on spinning indicators.',
    ],
  },
  {
    id: 'pbr-shader-pipeline-notes',
    date: '2026-10-04',
    topic: '3D Studio',
    readTime: '4 min read',
    title: 'Bridging CAD engineering exports to lightweight WebGL and 4K product reels',
    summary:
      'Notes on retopology budgets, brushed-metal roughness calibration, and keeping interactive 3D product viewers crisp under 3 MB.',
    body: [
      'Raw industrial CAD exports routinely arrive with millions of dense triangles that stall real-time browsers and complicate clean UV unwrapping. Our 3D pipeline separates hero macro renders from real-time web delivery while sharing a unified material language.',
      'By baking micro-surface normals and anodized grain into compact texture atlases, we preserve sharp specular highlights in both Cycles stills and real-time Three.js viewports.',
      'The result is a consistent visual identity across launch films, print packaging, and interactive product pages.',
    ],
  },
];
