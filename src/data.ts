import { Project, Testimonial, ServiceItem, TeamMember } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-01',
    title: 'Virtual Spaces',
    subtitle: 'VR Experience',
    category: 'Virtual Spaces',
    description: 'Immersive virtual simulations crafted with Unreal Engine for architectural exploration and spatial design.',
    detailedDescription: 'Virtual Spaces represents our flagship design series—allowing enterprises and architectural firms to prototype massive structural plans in a high-fidelity 3D workspace. Featuring realistic ray-traced lighting, material swappers, and multi-user spatial audio, clients can walk through blueprints before laying a single physical brick.',
    client: 'Apex Global Real Estate',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=600&auto=format&fit=crop',
    tags: ['Unreal Engine', 'Meta Quest 3', 'Ray Tracing', 'Multiplayer'],
    challenge: 'Enabling remote teams to interactively review massive corporate offices with millimetric precision and real-time shadows, without high-end PC rigs.',
    solution: 'Built a specialized WebXR rendering bridge that compiles real-time textures, optimization algorithms, and level-of-detail triggers to stream 120 FPS assets directly to standalone VR headsets.',
    stats: {
      platform: 'Cross-platform WebXR & Native',
      timeline: '4 Months Development',
      engine: 'Unreal Engine 5 / WebGL'
    }
  },
  {
    id: 'proj-02',
    title: 'Custom Solutions',
    subtitle: 'Tailored Experiences',
    category: 'Custom Solutions',
    description: 'Bespoke corporate virtualization, training simulators, and precision workflows engineered for complex operational needs.',
    detailedDescription: 'Our Custom Solutions module provides hyper-realistic simulator training software. We collaborate closely with medical, heavy machinery, and aerospace teams to map real-world tactical operations into safe, infinitely repeatable VR sandboxes with active haptic and behavioral analysis models.',
    client: 'Novatech Aerospace',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=600&auto=format&fit=crop',
    tags: ['HTC Vive Pro', 'Haptics', 'Simulators', 'Analytics'],
    challenge: 'Replicating cockpit procedures and engine emergencies with tactile correctness and real-time feedback loops.',
    solution: 'Engineered specialized hardware-software integration adapters that map precise custom haptic glove inputs to sub-millisecond game state updates.',
    stats: {
      platform: 'SteamVR / Custom Sim Rig',
      timeline: '6 Months Engineering',
      engine: 'Unity Pro / C++ SDKs'
    }
  },
  {
    id: 'proj-03',
    title: 'Interactive Designs',
    subtitle: 'Immersive Interactions',
    category: 'Interactive Designs',
    description: 'Dynamic browser-based WebGL & WebXR portfolios loaded with high-fidelity mechanics, animations, and custom UI.',
    detailedDescription: 'Interactive Designs bridges standard flat layouts with deep volumetric spatial computing. By deploying advanced custom shaders, WebGL performance wrappers, and highly responsive audio triggers, we elevate basic web browsers into fully interactive 3D digital lounges.',
    client: 'Hexa Fashion Interactive',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=600&auto=format&fit=crop',
    tags: ['React Three Fiber', 'Shaders', 'WebGL', 'E-commerce'],
    challenge: 'Creating a zero-install 3D shopping lounge that loads on mobile web configurations in under three seconds with perfect lighting.',
    solution: 'Designed robust asset compression pipelines using WebP, Draco geometry loaders, and custom glTF exporters paired with edge CDN proxies.',
    stats: {
      platform: 'Mobile & Desktop Browsers',
      timeline: '2.5 Months Build',
      engine: 'Three.js / React Three Fiber'
    }
  },
  {
    id: 'proj-04',
    title: 'Ethereal Architecture',
    subtitle: 'Neo-Conceptual Portal',
    category: 'Conceptual',
    description: 'Speculative cosmic landscapes exploring the outer limits of digital physics, scale, and multi-dimensional navigation.',
    detailedDescription: 'Ethereal Architecture is an ongoing internal lab experiment pushing the boundaries of what geometry and physical logic look like when gravity, scaling index, and time flows are adjustable sliders. A beautiful sandbox built to inspire next-gen UI designers.',
    client: 'Vervia Internal Labs',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop',
    tags: ['Procedural Shaders', 'Liquid Geometry', 'Soundscapes', 'Creative Coding'],
    challenge: 'Rendering infinite, flowing fractal geometry seamlessly on commercial hardware without memory leaks or crashes.',
    solution: 'Implemented mathematically driven raymarched shaders running entirely inside GPU fragment buffers, bypassing CPU draw-call limits.',
    stats: {
      platform: 'Standalone VR Web App',
      timeline: 'Ongoing Exploration',
      engine: 'GLSL Shaders / Custom Engine'
    }
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-01',
    author: 'Daniel Reed',
    role: 'VP of Product at Apex Global',
    text: 'Vervia brought our vision to life—sleek, immersive, and unlike anything we\'ve seen before. The WebXR bridge reduced our prototype approval cycle from twelve weeks to nine days.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'test-02',
    author: 'Alina Torres',
    role: 'Creative Director, Hexa Interactive',
    text: 'Working with Vervia felt like co-creating the future. Their team truly understands immersive design and optimizes asset packages so that they work flawlessly on general mobile devices.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'test-03',
    author: 'Marcus Lin',
    role: 'Lead Systems Architect at Novatech',
    text: 'From concept to launch, everything was seamless. Their custom hardware bindings match haptic registers under 5ms, meaning our simulation fidelity is remarkably precise.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-01',
    title: 'Spatial Architecture & Prototyping',
    shortDesc: 'Stunning virtual layouts engineered for commercial exploration.',
    detailedDesc: 'We construct highly detailed spatial blueprints. We take corporate offices, exhibition halls, and event setups from traditional architectural drawings and turn them into navigable 3D experiences. Users can swap furniture layouts, test acoustics, alter times of day, and approve structures with realistic confidence.',
    iconName: 'Layout',
    features: ['Real-time Lighting Simulation', 'BIM File Conversions (Revit/CAD)', 'Asset Optimisation Pipelines', 'Interactive Walkthrough Modes'],
    colorTheme: 'cyan',
    badgeNumber: 'Service 01'
  },
  {
    id: 'srv-02',
    title: 'Immersive Simulator Engineering',
    shortDesc: 'Bespoke tactical simulators utilizing tactile hardware and custom C++ bindings.',
    detailedDesc: 'Our simulators bridge virtual immersion with physical safety. Perfect for pilot training, heavy-duty industrial exercises, and complex medical procedures. We configure exact custom SDK controllers, track biometric telemetry, and provide real-time performance score analytics portals.',
    iconName: 'Cpu',
    features: ['Low-latency Telemetry Tracking', 'Custom Hardware Device Inputs', 'Dynamic Threat & Emergency Logic', 'Haptic Response Synchronization'],
    colorTheme: 'purple',
    badgeNumber: 'Service 02'
  },
  {
    id: 'srv-03',
    title: 'WebXR Portals & Custom Shaders',
    shortDesc: 'No-install instant volumetric web experiences compatible with any smartphone.',
    detailedDesc: 'Reach users anywhere in the world on a standard mobile browser. Using compiled WebGL packages, compressed gLTF trees, and procedurally drawn shaders, we build e-commerce showrooms, product models, and visual art spaces that load immediately without needing app store downloads.',
    iconName: 'Globe',
    features: ['Draco Geometry Compression', 'Responsive WebGL Render Tree', 'Custom GLSL Shader Design', 'Social Media Share Embeds'],
    colorTheme: 'blue',
    badgeNumber: 'Service 03'
  },
  {
    id: 'srv-04',
    title: 'Spatial UX Consulting & Auditing',
    shortDesc: 'Strategic feedback on ergonomics, cognitive load, and visual design inside VR overlays.',
    detailedDesc: 'Spatial user experience operates in completely different dimensions than traditional 2D monitors. We review existing headsets interface frameworks, run eye-tracking studies, gauge motion comfort thresholds, and design premium volumetric UI designs that minimize spatial fatigue and improve interaction speed.',
    iconName: 'Eye',
    features: ['Cognitive Fatigue Auditing', 'Unambiguous Spatial Hierarchy', 'Hover & Select Micro-Soundscapes', 'Motion Sickness Prevention Guides'],
    colorTheme: 'cyan',
    badgeNumber: 'Service 04'
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: 'tm-01',
    name: 'Elena Rostova',
    role: 'Founder & Principal Spatial Architect',
    bio: 'Formerly a traditional concept architect, Elena transitioned to spatial volumetric computing in 2019 to unlock infinite digital canvases. She oversees all design frameworks at Vervia.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    specialty: 'Conceptual Physics & Spatial Ratios'
  },
  {
    id: 'tm-02',
    name: 'Kenji Takahashi',
    role: 'Lead Graphics Programmer',
    bio: 'A shader wizard obsessed with drawing math at 120 FPS. Kenji spends active hours writing raw WebGL algorithms, compression bridges, and customizing physics matrices.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    specialty: 'GLSL Shaders & Asset Web Pipelines'
  },
  {
    id: 'tm-03',
    name: 'Marcus Vance',
    role: 'Head of Simulator UX',
    bio: 'With over ten years of expertise in aeronautical ergonomics, Marcus defines the training logic, haptic response systems, and behavioral analytics loops for all simulator rigs.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    specialty: 'Ergonomic Calibration & Low latency feedback'
  }
];
