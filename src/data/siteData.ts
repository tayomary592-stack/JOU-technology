export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export type ServiceCategory =
  | 'all'
  | 'software-ai'
  | 'cloud-security'
  | 'infrastructure-support';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  variant: 'blue' | 'green' | 'green-solid';
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  variant: 'green' | 'blue';
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  icon: string;
  variant: 'blue' | 'green';
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCcyrwTQFyJ7gdYqos9sSw7GJLuSBvevGce3-ni-FX-h-C25BgfBDOFaF4HEvvu3xC-8H4xTRWGfx0o0AVABhL1tCSAu4rb9MmL8B3820xhD9yead4aXpx-Il0rQsi-PrunpLBFCNq2yMUpFIIkHw5zab1EQ7KiZ3ZPo1TLE_e7KbHa_vgYtSaPWjI3aR1L9u1AXIhMkfF0jizGbxoLrfGSZ1ZwG5UVUOyGauwiiaEcHuRnGqIoii9E3n4';

export const CONTACT_EMAIL = 'tayomary592@gmail.com';

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'mission-vision', label: 'Mission & Vision', href: '#mission-vision' },
  { id: 'why-choose-us', label: 'Why Choose Us', href: '#why-choose-us' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_PILLARS = [
  { label: 'Global Reach', colorClass: 'bg-brand-green-bright' },
  { label: 'Innovative Solutions', colorClass: 'bg-sky-accent' },
  { label: 'A Smarter Tomorrow', colorClass: 'bg-brand-green-bright' },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'software-ai', label: 'Software & AI' },
  { id: 'cloud-security', label: 'Cloud & Security' },
  { id: 'infrastructure-support', label: 'Infrastructure & Support' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    title: 'Software Development',
    description:
      'Custom enterprise applications, core APIs, and scalable backend systems engineered for reliability.',
    icon: 'code_blocks',
    variant: 'blue',
    category: 'software-ai',
    categoryLabel: 'Software & AI',
    timeline: '6–16 weeks · Agile sprint delivery',
    idealFor:
      'Organizations replacing fragmented spreadsheets or building proprietary core platforms.',
    deliverables: [
      'System architecture blueprint and API contract specification',
      'Full-stack production application with automated test coverage',
      'CI/CD deployment pipeline and technical documentation',
      'Post-launch handover and engineering warranty support',
    ],
  },
  {
    id: 'web-design-development',
    title: 'Web Design and Development',
    description:
      'Responsive, accessible, and high-converting web platforms built with modern front-end architectures.',
    icon: 'web',
    variant: 'green',
    category: 'software-ai',
    categoryLabel: 'Software & AI',
    timeline: '3–8 weeks · Design & build',
    idealFor:
      'Brands and B2B teams needing fast, accessible corporate sites and customer portals.',
    deliverables: [
      'Responsive UI/UX design system tailored to brand guidelines',
      'WCAG-accessible frontend engineered for Core Web Vitals',
      'SEO metadata, structured data, and analytics integration',
      'CMS or API-backed content publishing workflow',
    ],
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description:
      'Intelligent automation, predictive modeling, and custom machine learning workflows for business efficiency.',
    icon: 'psychology',
    variant: 'blue',
    category: 'software-ai',
    categoryLabel: 'Software & AI',
    timeline: '4–12 weeks · Prototype to production',
    idealFor:
      'Teams automating document processing, customer triage, forecasting, and internal knowledge search.',
    deliverables: [
      'Use-case feasibility audit and data readiness assessment',
      'Custom LLM or predictive ML workflow with guardrails',
      'Evaluation benchmarks measuring accuracy and latency',
      'Secure API integration into existing business tools',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description:
      'Zero-trust security posture, vulnerability assessments, threat monitoring, and compliance readiness.',
    icon: 'verified_user',
    variant: 'green',
    category: 'cloud-security',
    categoryLabel: 'Cloud & Security',
    timeline: '2–6 weeks · Audit & hardening',
    idealFor:
      'Regulated businesses and growing platforms protecting customer data and critical networks.',
    deliverables: [
      'Comprehensive vulnerability scan and penetration test report',
      'Zero-trust access control and MFA policy rollout',
      'Endpoint and cloud threat-monitoring configuration',
      'Incident response playbook and compliance checklist',
    ],
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description:
      'Resilient multi-cloud architecture, seamless migrations, container orchestration, and disaster recovery.',
    icon: 'cloud_done',
    variant: 'blue',
    category: 'cloud-security',
    categoryLabel: 'Cloud & Security',
    timeline: '4–10 weeks · Migration & DevOps',
    idealFor:
      'Companies moving off single servers or optimizing AWS, Google Cloud, and Azure spend.',
    deliverables: [
      'Infrastructure-as-Code templates (Terraform / containers)',
      'Zero-downtime workload migration and load balancing',
      'Automated cross-region backup and disaster recovery drills',
      'Cloud cost optimization and observability dashboards',
    ],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Native and cross-platform iOS and Android applications designed for performance and daily usability.',
    icon: 'smartphone',
    variant: 'green',
    category: 'software-ai',
    categoryLabel: 'Software & AI',
    timeline: '8–16 weeks · iOS & Android',
    idealFor:
      'Customer-facing products, field service teams, and fintech or logistics workflows.',
    deliverables: [
      'Interactive mobile prototypes and platform-native UI flows',
      'iOS and Android builds with offline-resilient sync',
      'Push notifications, biometrics, and secure API auth',
      'App Store and Google Play release management',
    ],
  },
  {
    id: 'it-infrastructure-networking',
    title: 'IT Infrastructure and Networking',
    description:
      'Enterprise network design, SD-WAN, structured cabling, and high-availability server environments.',
    icon: 'hub',
    variant: 'blue',
    category: 'infrastructure-support',
    categoryLabel: 'Infrastructure & Support',
    timeline: '2–8 weeks · Site & network rollout',
    idealFor:
      'Multi-office enterprises and facilities requiring fast, redundant internal connectivity.',
    deliverables: [
      'Network topology diagram and bandwidth capacity plan',
      'Enterprise firewall, VLAN segmentation, and Wi-Fi coverage',
      'Redundant server rack and failover routing setup',
      'As-built network documentation and asset inventory',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description:
      'Modern data pipelines, warehousing, and executive BI dashboards that turn raw data into decisions.',
    icon: 'analytics',
    variant: 'green',
    category: 'software-ai',
    categoryLabel: 'Software & AI',
    timeline: '4–10 weeks · Pipelines & BI',
    idealFor:
      'Leadership teams unifying sales, finance, and operations metrics into one trusted view.',
    deliverables: [
      'Automated ETL/ELT pipelines across core business tools',
      'Centralized cloud data warehouse schema and governance',
      'Interactive executive KPI dashboards with drill-downs',
      'Scheduled reporting and anomaly alerting rules',
    ],
  },
  {
    id: 'it-training-consultancy',
    title: 'IT Training and Consultancy',
    description:
      'Strategic technology advisory, architecture reviews, and hands-on upskilling for internal teams.',
    icon: 'school',
    variant: 'blue',
    category: 'infrastructure-support',
    categoryLabel: 'Infrastructure & Support',
    timeline: '1–4 weeks · Workshops & advisory',
    idealFor:
      'Teams adopting cloud tools, AI workflows, or stronger cybersecurity habits.',
    deliverables: [
      'Technology roadmap and vendor evaluation briefing',
      'Role-specific live training workshops and labs',
      'Security awareness and operational runbooks',
      'Recorded reference materials for onboarding new staff',
    ],
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    description:
      'Modernizing legacy workflows, automating operations, and unifying disconnected business systems.',
    icon: 'autorenew',
    variant: 'green',
    category: 'cloud-security',
    categoryLabel: 'Cloud & Security',
    timeline: '6–14 weeks · Phased rollout',
    idealFor:
      'Established organizations eliminating manual handoffs and legacy bottlenecks.',
    deliverables: [
      'End-to-end operational workflow audit and gap map',
      'ERP, CRM, and accounting system integrations',
      'Automated approval and reporting workflows',
      'Change-management support and staff adoption metrics',
    ],
  },
  {
    id: 'database-management',
    title: 'Database Management',
    description:
      'High-availability database administration, performance tuning, replication, and encrypted backups.',
    icon: 'storage',
    variant: 'blue',
    category: 'cloud-security',
    categoryLabel: 'Cloud & Security',
    timeline: 'Ongoing or 2–4 week optimization',
    idealFor:
      'Data-heavy applications needing sub-second queries, zero data loss, and strict uptime.',
    deliverables: [
      'Query indexing audit and slow-bottleneck remediation',
      'Primary-replica high-availability cluster configuration',
      'Automated point-in-time encrypted backup verification',
      '24/7 storage, connection-pool, and lock monitoring',
    ],
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    description:
      'Scalable online storefronts, secure payment gateway integrations, and inventory synchronization.',
    icon: 'shopping_cart',
    variant: 'green',
    category: 'software-ai',
    categoryLabel: 'Software & AI',
    timeline: '4–10 weeks · Storefront & checkout',
    idealFor:
      'Retailers and B2B distributors selling across borders with multi-currency checkout.',
    deliverables: [
      'High-speed storefront with mobile-optimized checkout',
      'PCI-compliant payment gateway and tax integrations',
      'Real-time inventory, shipping, and order-tracking sync',
      'Admin catalog management and conversion analytics',
    ],
  },
  {
    id: 'telecommunications',
    title: 'Telecommunications',
    description:
      'Enterprise VoIP, unified communications, and resilient multi-site connectivity infrastructure.',
    icon: 'cell_tower',
    variant: 'blue',
    category: 'infrastructure-support',
    categoryLabel: 'Infrastructure & Support',
    timeline: '2–6 weeks · Voice & connectivity',
    idealFor:
      'Distributed teams and call-intensive operations upgrading legacy phone lines.',
    deliverables: [
      'Cloud VoIP and SIP trunking deployment across offices',
      'IVR call routing, call recording, and CRM integration',
      'QoS traffic prioritization for crystal-clear voice/video',
      'Redundant failover lines for uninterrupted operations',
    ],
  },
  {
    id: 'technical-support',
    title: 'Technical Support',
    description:
      'Responsive 24/7 helpdesk, proactive system monitoring, and dedicated SLA-backed maintenance.',
    icon: 'support_agent',
    variant: 'green-solid',
    category: 'infrastructure-support',
    categoryLabel: 'Infrastructure & Support',
    timeline: 'Ongoing · Monthly SLA retainer',
    idealFor:
      'Businesses wanting dependable day-to-day IT care without building a large in-house team.',
    deliverables: [
      'Multi-channel L1–L3 helpdesk with clear SLA response times',
      'Proactive uptime, patch, and security health monitoring',
      'Monthly system performance and ticket trend reports',
      'Dedicated escalation engineer for urgent incidents',
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    title: 'Innovative Technology Solutions',
    description:
      'Modern architectures and practical automation tailored to solve real operational challenges.',
    variant: 'green',
  },
  {
    title: 'Customer-Focused Approach',
    description:
      'Every solution is shaped around your business goals, workflows, and users.',
    variant: 'blue',
  },
  {
    title: 'Professional Expertise',
    description:
      'Experienced engineers, security specialists, and cloud architects across disciplines.',
    variant: 'green',
  },
  {
    title: 'Reliable Technical Support',
    description:
      'Responsive ongoing maintenance, monitoring, and fast issue resolution.',
    variant: 'blue',
  },
  {
    title: 'Scalable Digital Solutions',
    description:
      'Systems designed to grow smoothly alongside expanding teams and customer demand.',
    variant: 'green',
  },
  {
    title: 'Commitment to Quality',
    description:
      'Rigorous testing, security best practices, and transparent delivery milestones.',
    variant: 'blue',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: 'STEP 1',
    title: 'Understand Your Needs.',
    description:
      'We assess your goals, technical environment, and operational bottlenecks.',
    icon: 'search_insights',
    variant: 'blue',
  },
  {
    step: 'STEP 2',
    title: 'Plan the Right Solution.',
    description:
      'We design a secure, cost-effective architecture and clear implementation roadmap.',
    icon: 'architecture',
    variant: 'green',
  },
  {
    step: 'STEP 3',
    title: 'Develop and Implement.',
    description:
      'Our engineers build, test, and deploy your systems with minimal disruption.',
    icon: 'rocket_launch',
    variant: 'blue',
  },
  {
    step: 'STEP 4',
    title: 'Support and Improve.',
    description:
      'We provide ongoing monitoring, technical support, and continuous optimization.',
    icon: 'trending_up',
    variant: 'green',
  },
];

export const FOOTER_SERVICES_LINKS = [
  { label: 'Software Development', serviceTitle: 'Software Development' },
  { label: 'AI Solutions & Analytics', serviceTitle: 'AI Solutions' },
  { label: 'Cybersecurity & Cloud', serviceTitle: 'Cybersecurity' },
  { label: 'IT Infrastructure', serviceTitle: 'IT Infrastructure and Networking' },
  { label: 'Digital Transformation', serviceTitle: 'Digital Transformation' },
  { label: 'Technical Support', serviceTitle: 'Technical Support' },
];
