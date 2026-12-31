export interface DivisionItem {
  id: string
  index: string
  name: string
  shortName: string
  tagline: string
  description: string
  highlights: string[]
  targetId: string
  metricLabel: string
}

export interface CompetencyItem {
  id: string
  number: string
  title: string
  summary: string
  detail: string
  iconName:
    | 'Cpu'
    | 'ShieldCheck'
    | 'TrendingUp'
    | 'Zap'
    | 'GitBranch'
    | 'Building2'
    | 'SlidersHorizontal'
  tag: string
}

export interface ValuePropItem {
  number: string
  title: string
  description: string
  highlight?: boolean
}

export interface StrategyPair {
  number: string
  strategy: string
  result: string
  detail: string
}

export interface SectorItem {
  id: string
  number: string
  title: string
  shortTitle: string
  description: string
  capabilities: string[]
  image: string
  imageAlt: string
  specLabel: string
}

export interface CaseStudyItem {
  id: string
  number: string
  title: string
  clientType: string
  baselineSpend: string
  reductionDisplay: string
  reductionPct: number
  savingsNumeric: number
  savingsUnit: string
  savingsPrefix: string
  savingsSuffix: string
  description: string
  intervention: string
  category: string
}

export interface OfferingItem {
  id: string
  number: string
  title: string
  category: string
  summary: string
  scope: string[]
  image: string
  imageAlt: string
  iconName:
    | 'Zap'
    | 'BatteryCharging'
    | 'Power'
    | 'BatteryFull'
    | 'Battery'
    | 'Wind'
    | 'Shield'
    | 'Server'
    | 'Flame'
    | 'Gauge'
    | 'Briefcase'
    | 'FolderKanban'
}

export interface ClientLogo {
  name: string
  file: string
}

export interface FoundationPhoto {
  src: string
  alt: string
  category: 'walkathon' | 'books'
  caption: string
}

export const BRAND = {
  name: 'DRS Group of Companies',
  shortName: 'DRS Group',
  tagline: 'Empowering Businesses, Driving Success',
  subtitle: 'Intelligent Consultancy. Smart Solutions. Sustainable Impact.',
  website: 'https://www.drsss.net',
  websiteDisplay: 'www.drsss.net',
  phone: '+91 7710002293',
  phoneHref: 'tel:+917710002293',
  whatsappHref:
    'https://wa.me/917710002293?text=Hello%20DRS%20Group%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  email: 'info@drsss.net',
  emailHref: 'mailto:info@drsss.net',
  location: 'Anywhere at your office · Pan-India',
  logoDark: '/assets/brand/drs-logo-dark.png',
  logoWhite: '/assets/brand/drs-logo-white.png',
  logoOriginal: '/assets/brand/drs-logo-original.png',
  teamPhoto: '/assets/brand/team-workshop.jpg',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Breakdown', href: '#story', id: 'story' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Consultancy', href: '#consultancy', id: 'consultancy' },
  { label: 'Industries', href: '#industries', id: 'industries' },
  { label: 'Solutions', href: '#smart-solutions', id: 'smart-solutions' },
  { label: 'Clients', href: '#clients', id: 'clients' },
  { label: 'Foundation', href: '#foundation', id: 'foundation' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'consultancy',
    index: '01',
    name: 'DRS Consultancy Services',
    shortName: 'Consultancy Services',
    tagline: 'Strategic FM transformation & cost governance',
    description:
      'Technical cost-consulting, administrative restructuring, and nationwide facilities management standardization designed to deliver measurable savings without compromising service continuity.',
    highlights: [
      'Zero-additional-cost business model',
      'OPEX & CAPEX cost optimization',
      'ROI-based investment planning',
    ],
    targetId: '#consultancy',
    metricLabel: '07 Core Competencies',
  },
  {
    id: 'solutions',
    index: '02',
    name: 'DRS Smart Solutions',
    shortName: 'Smart Solutions',
    tagline: 'Engineering reliability & critical infrastructure',
    description:
      'End-to-end electrical, UPS, power backup, HVAC, data centre, security, fire safety, and power audit execution backed by a Pan-India engineering service network.',
    highlights: [
      '12 infrastructure & technology offerings',
      'Zero-downtime proactive approach',
      'Pan-India engineering support network',
    ],
    targetId: '#smart-solutions',
    metricLabel: '12 Core Offerings',
  },
  {
    id: 'foundation',
    index: '03',
    name: 'DRS Foundation',
    shortName: 'DRS Foundation',
    tagline: 'Positive impact for people and the planet',
    description:
      'Our social responsibility arm translating operational success into tangible community support through health-focused Walkathon initiatives and school Bags & Books distribution drives.',
    highlights: [
      'Community Walkathon initiatives',
      'School Bags & Books distribution',
      'Sustained people-first engagement',
    ],
    targetId: '#foundation',
    metricLabel: '02 Active Drives',
  },
]

export const VISION_MISSION = {
  vision:
    'To be a trusted partner in delivering intelligent and sustainable facilities management transformations that achieve cost optimization and superior service performance across diverse industries.',
  mission:
    'To deliver client-centric, customized solutions that strengthen operational performance, empower organizations with proven strategies and insights, cultivate trusted partnerships, and enable continuous improvement and sustainable growth.',
}

export const CORE_COMPETENCIES: CompetencyItem[] = [
  {
    id: 'tech-fm',
    number: '01',
    title: 'Technology-driven FM improvements',
    summary: 'Digital tools and structured automation across everyday facility operations.',
    detail:
      'Introducing modern tracking, automated workflows, and technology-led service protocols that reduce manual friction and increase asset visibility across distributed branch networks.',
    iconName: 'Cpu',
    tag: 'Digital Operations',
  },
  {
    id: 'compliance',
    number: '02',
    title: 'Performance compliance and monitoring',
    summary: 'Real-time oversight, SLA governance, and detailed reporting.',
    detail:
      'Establishing disciplined audit trails, preventive maintenance tracking, and transparent performance scorecards so leadership can verify service levels continuously.',
    iconName: 'ShieldCheck',
    tag: 'Governance & SLA',
  },
  {
    id: 'roi-planning',
    number: '03',
    title: 'ROI-based investment planning',
    summary: 'Data-backed capital decisions prioritized by measurable payback.',
    detail:
      'Evaluating replacement cycles, vendor contracts, and infrastructure upgrades through structured financial modeling before capital is committed.',
    iconName: 'TrendingUp',
    tag: 'Capital Strategy',
  },
  {
    id: 'energy-efficiency',
    number: '04',
    title: 'Energy efficiency enhancement',
    summary: 'Optimizing HVAC, electrical, and backup loads to curb recurring waste.',
    detail:
      'Identifying inefficiencies across air conditioning, UPS, and utility consumption profiles to achieve durable energy reductions without interrupting critical uptime.',
    iconName: 'Zap',
    tag: 'Energy Optimization',
  },
  {
    id: 'admin-restructuring',
    number: '05',
    title: 'Administration process restructuring',
    summary: 'Streamlining workflows, vendor alignment, and administrative spend.',
    detail:
      'Redesigning fragmented administrative processes through detailed cost mapping and disciplined commercial governance to unlock sustainable operating efficiency.',
    iconName: 'GitBranch',
    tag: 'Process Design',
  },
  {
    id: 'nationwide-fm',
    number: '06',
    title: 'Nationwide FM standardization',
    summary: 'Consistent service delivery across regional hubs and branches.',
    detail:
      'Harmonizing scope, quality benchmarks, preventive schedules, and vendor accountability so multi-city operations perform to one uniform standard.',
    iconName: 'Building2',
    tag: 'Pan-India Scale',
  },
  {
    id: 'opex-capex',
    number: '07',
    title: 'OPEX and CAPEX cost optimization',
    summary: 'Structured controls on recurring expenditure and capital outlays.',
    detail:
      'Combining technical benchmarking, lease rationalization, and strategic vendor negotiations to deliver substantial savings on both annual operating and capital budgets.',
    iconName: 'SlidersHorizontal',
    tag: 'Financial Control',
  },
]

export const VALUE_PROPOSITIONS: ValuePropItem[] = [
  {
    number: '01',
    title: 'Zero-additional-cost business model',
    description:
      'Self-funding transformation model engineered to unlock value from existing operational expenditure without adding budget strain.',
    highlight: true,
  },
  {
    number: '02',
    title: 'Immediate savings and long-term operational benefits',
    description:
      'Near-term commercial quick wins paired with durable structural improvements across equipment and vendor ecosystems.',
  },
  {
    number: '03',
    title: 'Measurable improvements with detailed reporting',
    description:
      'Clear KPI baselines, structured variance tracking, and transparent executive reporting throughout every engagement.',
  },
  {
    number: '04',
    title: 'Improved uptime and compliance',
    description:
      'Strengthened operational reliability, statutory compliance, and consistent customer experience across every location.',
  },
  {
    number: '05',
    title: 'Sustainable efficiency through automation and digital tools',
    description:
      'Lasting operational discipline driven by digital workflows, proactive monitoring, and structured governance.',
  },
]

export const STRATEGY_RESULTS: StrategyPair[] = [
  {
    number: '01',
    strategy: 'FM Process Standardization',
    result: 'Consistent delivery across branches',
    detail: 'Unified operating procedures and service benchmarks across geographically distributed networks.',
  },
  {
    number: '02',
    strategy: 'Advanced Performance Monitoring',
    result: 'Real-time transparency and governance',
    detail: 'Clear visibility into SLA adherence, maintenance health, and vendor responsiveness.',
  },
  {
    number: '03',
    strategy: 'Cost Controls on OPEX and CAPEX',
    result: 'Strong financial savings',
    detail: 'Disciplined technical benchmarking across leases, energy systems, AMCs, and capital upgrades.',
  },
  {
    number: '04',
    strategy: 'Technology-Led Execution',
    result: 'Improved uptime and asset lifecycle',
    detail: 'Proactive engineering care and automation extending the service life of critical infrastructure.',
  },
  {
    number: '05',
    strategy: 'On-Ground Implementation Support',
    result: 'Fast results with minimal disruption',
    detail: 'Hands-on coordination alongside internal teams to ensure seamless transition and continuity.',
  },
]

export const SECTORS: SectorItem[] = [
  {
    id: 'banks',
    number: '01',
    title: 'Banks and Financial Institutions',
    shortTitle: 'Banking & Finance',
    description:
      'High-availability facilities consulting, multi-branch standardization, and power/HVAC governance tailored to regulated financial institutions.',
    capabilities: [
      'Pan-India branch FM standardization',
      'Energy & UPS cost benchmarking',
      'Compliance-ready vendor governance',
    ],
    image: '/assets/editorial/sector-banking.jpg',
    imageAlt: 'Warm limestone and glazed corporate banking headquarters atrium',
    specLabel: 'Sector 01 · High Uptime Regulated',
  },
  {
    id: 'datacentres',
    number: '02',
    title: 'Data Centres and Critical Infrastructure',
    shortTitle: 'Data Centres',
    description:
      'Mission-critical power backup, precision cooling, fire suppression, and zero-downtime engineering support for continuous digital operations.',
    capabilities: [
      'Modular UPS & battery reliability',
      'Precision cooling & power audits',
      'Integrated fire & security controls',
    ],
    image: '/assets/editorial/sector-datacentre.jpg',
    imageAlt: 'Symmetrical Tier-4 data centre corridor with matte charcoal server racks',
    specLabel: 'Sector 02 · Zero-Downtime Core',
  },
  {
    id: 'offices',
    number: '03',
    title: 'Administrative and Regional Offices',
    shortTitle: 'Corporate Offices',
    description:
      'Space-utilization studies, office lease rationalization, administrative restructuring, and workplace MEP optimization across corporate portfolios.',
    capabilities: [
      'Lease & space-utilization restructuring',
      'HVAC plant & electrical optimization',
      'Unified administrative cost mapping',
    ],
    image: '/assets/editorial/sector-offices.jpg',
    imageAlt: 'Modern corporate administrative office interior with exposed HVAC ductwork',
    specLabel: 'Sector 03 · Portfolio Efficiency',
  },
  {
    id: 'vaults',
    number: '04',
    title: 'Cash Vaults, ATMs and Retail Financial Units',
    shortTitle: 'Vaults & Retail Units',
    description:
      'Distributed infrastructure maintenance, power resilience, physical security, and fast-turnaround engineering coverage for high-density retail footprints.',
    capabilities: [
      'Distributed power backup & inverters',
      'Physical security & fire protection',
      'Rapid Pan-India turnaround network',
    ],
    image: '/assets/editorial/sector-vault-atm.jpg',
    imageAlt: 'Minimal travertine stone retail financial vestibule and secure kiosk alcoves',
    specLabel: 'Sector 04 · Distributed Footprint',
  },
]

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'admin-cost',
    number: '01',
    title: 'Comprehensive Administrative Cost Optimization',
    clientType: 'Diversified Enterprise',
    baselineSpend: '₹320 Cr annual spend',
    reductionDisplay: '15%',
    reductionPct: 15,
    savingsNumeric: 48,
    savingsUnit: 'Cr',
    savingsPrefix: '₹',
    savingsSuffix: ' Crore',
    description:
      'A diversified enterprise with an annual administrative spend of ₹320 crore engaged DRS as its technical cost-consulting partner.',
    intervention:
      'Detailed cost mapping, data-driven analysis, and streamlined process redesign achieved a 15% reduction in administrative costs.',
    category: 'OPEX & Process Restructuring',
  },
  {
    id: 'lease-rationalization',
    number: '02',
    title: 'Pan-India Office Lease Rationalization',
    clientType: 'Large Corporate Portfolio',
    baselineSpend: '₹140 Cr annual lease',
    reductionDisplay: '10%',
    reductionPct: 10,
    savingsNumeric: 14,
    savingsUnit: 'Cr',
    savingsPrefix: '₹',
    savingsSuffix: ' Crore',
    description:
      'For a large corporate with an annual lease expenditure of ₹140 crore, DRS conducted an in-depth space-utilization assessment and commercial restructuring study.',
    intervention:
      'Strategic recommendations enabled a 10% reduction in rental costs across the organization’s national office portfolio.',
    category: 'Portfolio Rationalization',
  },
  {
    id: 'hvac-optimization',
    number: '03',
    title: 'HVAC Optimization (18,000 TR System)',
    clientType: 'Leading Indian Corporate',
    baselineSpend: '₹10+ Cr annual HVAC',
    reductionDisplay: '20-25%',
    reductionPct: 22.5,
    savingsNumeric: 2.5,
    savingsUnit: 'Cr',
    savingsPrefix: '₹',
    savingsSuffix: ' Crore',
    description:
      'One of India’s leading corporates was incurring annual costs exceeding ₹10 crore on air-conditioning services and equipment replacements.',
    intervention:
      'Focused technical assessment and vendor realignment achieved a 20-25% reduction in HVAC-related expenses while maintaining uninterrupted service quality.',
    category: 'Thermal & Energy Engineering',
  },
  {
    id: 'ups-battery',
    number: '04',
    title: 'UPS and Battery Cost Optimization',
    clientType: 'Nationwide Footprint Client',
    baselineSpend: '₹6.7 Cr annual AMC',
    reductionDisplay: '30%',
    reductionPct: 30,
    savingsNumeric: 2,
    savingsUnit: 'Cr',
    savingsPrefix: '₹',
    savingsSuffix: ' Crore',
    description:
      'A client with a nationwide footprint was spending ₹6.7 crore annually on UPS AMC and battery replacements.',
    intervention:
      'Structured technical benchmarking and strategic vendor negotiations delivered a 30% cost reduction from UPS systems alone.',
    category: 'Power Infrastructure Audit',
  },
]

export const SMART_SOLUTIONS_VALUES = [
  {
    number: '01',
    title: 'Integrity and Transparency',
    desc: 'Open reporting, honest engineering recommendations, and clear commercial accountability.',
  },
  {
    number: '02',
    title: 'Continuous Improvement',
    desc: 'Strengthened by a robust quality management system across every engagement.',
  },
  {
    number: '03',
    title: 'Customer Success First',
    desc: 'Every technical intervention aligned directly with client uptime and operating goals.',
  },
  {
    number: '04',
    title: 'Innovation Driven',
    desc: 'Applying smart automation and data-backed tools to modernize legacy infrastructure.',
  },
  {
    number: '05',
    title: 'Craftsmanship Respect',
    desc: 'Precision field execution led by trained engineers and dedicated support professionals.',
  },
  {
    number: '06',
    title: 'Quality Excellence',
    desc: 'Consistent benchmarks that protect equipment life, safety, and long-term performance.',
  },
]

export const CORE_FOCUS_AREAS = [
  { number: '01', title: 'Data-Driven Operational Enhancements' },
  { number: '02', title: 'Cost & Performance Optimization' },
  { number: '03', title: 'Facility Management Solutions' },
  { number: '04', title: 'Technology Integration and Automation' },
]

export const COMMITMENTS = [
  { number: '01', title: 'Enhance operational efficiency and equipment life' },
  { number: '02', title: 'Improve compliance and workplace safety' },
  { number: '03', title: 'Implement a superior service delivery and governance model' },
  { number: '04', title: 'Ensure measurable value from day one' },
  { number: '05', title: 'Sustainable efficiency through automation & digital tools' },
]

export const OFFERINGS: OfferingItem[] = [
  {
    id: 'electrical',
    number: '01',
    title: 'Complete Electrical Solutions',
    category: 'Power Systems',
    summary: 'End-to-end commercial and industrial electrical distribution, panels, cabling, and preventive maintenance.',
    scope: ['HT/LT switchgear & panel works', 'Load balancing & distribution', 'Preventive safety audits'],
    image: '/assets/editorial/infra-electrical.jpg',
    imageAlt: 'Clean industrial electrical switchgear and power distribution hall',
    iconName: 'Zap',
  },
  {
    id: 'ups',
    number: '02',
    title: 'UPS Solutions',
    category: 'Power Continuity',
    summary: 'Uninterruptible power supply sizing, deployment, AMC governance, and lifecycle optimization.',
    scope: ['Modular & online UPS systems', 'AMC benchmarking & maintenance', 'Zero-downtime redundancy planning'],
    image: '/assets/editorial/infra-ups.jpg',
    imageAlt: 'Modular industrial UPS power backup facility',
    iconName: 'BatteryCharging',
  },
  {
    id: 'power-backup',
    number: '03',
    title: 'Power Backup Solutions',
    category: 'Power Continuity',
    summary: 'Integrated standby power infrastructure designed to keep critical corporate and branch sites operational.',
    scope: ['Standby power architecture', 'Switchover & synchronization', 'Multi-site uptime monitoring'],
    image: '/assets/editorial/infra-electrical.jpg',
    imageAlt: 'Standby power backup and electrical distribution infrastructure',
    iconName: 'Power',
  },
  {
    id: 'inverter-batteries',
    number: '04',
    title: 'Inverter and Batteries',
    category: 'Energy Storage',
    summary: 'Reliable inverter systems matched with long-life battery banks for retail financial units and offices.',
    scope: ['Capacity right-sizing', 'Branch & ATM backup kits', 'Lifecycle replacement planning'],
    image: '/assets/editorial/infra-ups.jpg',
    imageAlt: 'Battery and inverter rack room in warm putty lighting',
    iconName: 'BatteryFull',
  },
  {
    id: 'batteries',
    number: '05',
    title: 'Batteries and Solutions',
    category: 'Energy Storage',
    summary: 'Structured battery procurement, health testing, replacement schedules, and vendor cost benchmarking.',
    scope: ['Battery bank diagnostics', 'Strategic replacement cycles', 'Compliance-grade disposal support'],
    image: '/assets/editorial/infra-ups.jpg',
    imageAlt: 'Organized modular battery storage corridor',
    iconName: 'Battery',
  },
  {
    id: 'ac',
    number: '06',
    title: 'Air Conditioning Solutions',
    category: 'Thermal Engineering',
    summary: 'Commercial HVAC engineering, chiller optimization, VRV/VRF solutions, and energy-focused maintenance.',
    scope: ['Chiller & high-TR system audits', 'Indoor air & thermal reliability', 'Vendor & AMC realignment'],
    image: '/assets/editorial/infra-hvac.jpg',
    imageAlt: 'Modern commercial HVAC chiller plant and mechanical engineering room',
    iconName: 'Wind',
  },
  {
    id: 'security',
    number: '07',
    title: 'Complete Security Solutions',
    category: 'Safety & Control',
    summary: 'Integrated electronic surveillance, access control, and facility monitoring engineered for sensitive sites.',
    scope: ['Access control & monitoring', 'Surveillance infrastructure', 'Control-room integration'],
    image: '/assets/editorial/infra-security-fire.jpg',
    imageAlt: 'Modern building operations and security monitoring control room',
    iconName: 'Shield',
  },
  {
    id: 'data-centre',
    number: '08',
    title: 'Data Centre Solutions',
    category: 'Critical Infrastructure',
    summary: 'Turnkey infrastructure support covering precision cooling, power resilience, containment, and monitoring.',
    scope: ['Server room power & cooling', 'Environmental monitoring', 'Uptime & compliance readiness'],
    image: '/assets/editorial/sector-datacentre.jpg',
    imageAlt: 'Tier-4 data centre server corridor with warm charcoal cabinets',
    iconName: 'Server',
  },
  {
    id: 'fire',
    number: '09',
    title: 'Complete Fire Solutions',
    category: 'Safety & Control',
    summary: 'Fire detection, suppression, hydrant preparedness, and statutory safety compliance across facilities.',
    scope: ['Detection & alarm systems', 'Suppression readiness checks', 'Workplace fire safety compliance'],
    image: '/assets/editorial/infra-security-fire.jpg',
    imageAlt: 'Architectural building fire safety and operations control room',
    iconName: 'Flame',
  },
  {
    id: 'power-audit',
    number: '10',
    title: 'Power Audit Solutions',
    category: 'Energy & Governance',
    summary: 'Deep diagnostic power quality assessments identifying energy leakage, harmonics, and optimization opportunities.',
    scope: ['Load profile & tariff analysis', 'Power quality diagnostics', 'Actionable savings roadmaps'],
    image: '/assets/editorial/infra-electrical.jpg',
    imageAlt: 'Precision electrical switchgear room supporting power quality audits',
    iconName: 'Gauge',
  },
  {
    id: 'consultancy',
    number: '11',
    title: 'Consultancy',
    category: 'Advisory',
    summary: 'Data-driven insights, sustainable growth plans, and technical advisory helping clients manage recurring costs.',
    scope: ['Data-driven insights for decisions', 'Sustainable growth planning', 'Cost & vendor strategy'],
    image: '/assets/brand/team-workshop.jpg',
    imageAlt: 'DRS consulting team reviewing operational optimization strategy',
    iconName: 'Briefcase',
  },
  {
    id: 'projects',
    number: '12',
    title: 'Projects',
    category: 'Turnkey Execution',
    summary: 'End-to-end engineering project delivery with disciplined scheduling, governance, and on-ground supervision.',
    scope: ['Multi-site rollout execution', 'Minimal operational disruption', 'Commissioning & handover QA'],
    image: '/assets/editorial/sector-offices.jpg',
    imageAlt: 'Completed modern corporate interior and engineered MEP ceiling',
    iconName: 'FolderKanban',
  },
]

export const WHY_CHOOSE_SOLUTIONS = [
  {
    number: '01',
    title: 'Strategic partner for operational performance improvement',
    detail: 'Aligning day-to-day technical reliability with long-term business and cost objectives.',
  },
  {
    number: '02',
    title: 'Proven domain expertise in facilities management and technology services',
    detail: 'Combined advisory insight and field engineering capability across mission-critical assets.',
  },
  {
    number: '03',
    title: 'Pan-India service network enabling full coverage and faster turnaround',
    detail: 'Consistent responsiveness across metropolitan headquarters, regional hubs, and remote branches.',
  },
  {
    number: '04',
    title: 'Dedicated team of trained engineers and support professionals',
    detail: 'Experienced specialists committed to safety, workmanship, and disciplined site execution.',
  },
  {
    number: '05',
    title: 'Zero-downtime approach with proactive monitoring capabilities',
    detail: 'Preventive oversight engineered to identify risk early and protect continuous operations.',
  },
  {
    number: '06',
    title: 'Technology-driven service enhancement for measurable outcomes',
    detail: 'Digital reporting and structured performance metrics delivering tangible value from day one.',
  },
]

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Generali Central Insurance', file: '/assets/clients/generali-central.png' },
  { name: 'Mahindra Finance', file: '/assets/clients/mahindra-finance.png' },
  { name: 'HDB Financial Services', file: '/assets/clients/hdb-financial.png' },
  { name: 'Motilal Oswal', file: '/assets/clients/motilal-oswal.png' },
  { name: 'IIFL Finance', file: '/assets/clients/iifl-finance.png' },
  { name: 'Kotak Life', file: '/assets/clients/kotak-life.png' },
  { name: 'Raymond', file: '/assets/clients/raymond.png' },
  { name: 'InCred Finance', file: '/assets/clients/incred-finance.png' },
  { name: 'Reliance', file: '/assets/clients/reliance.png' },
  { name: 'Bosch', file: '/assets/clients/bosch.png' },
  { name: 'Magma General Insurance', file: '/assets/clients/magma-insurance.png' },
  { name: 'Thomas Cook', file: '/assets/clients/thomas-cook.png' },
  { name: 'Godrej & Boyce', file: '/assets/clients/godrej-boyce.png' },
  { name: 'Pharmalab', file: '/assets/clients/pharmalab.png' },
  { name: 'Raptakos Brett Co. Ltd.', file: '/assets/clients/raptakos-brett.png' },
  { name: 'APL Logistics', file: '/assets/clients/apl-logistics.png' },
  { name: 'Omtech', file: '/assets/clients/omtech.png' },
  { name: 'Ambit Finvest', file: '/assets/clients/ambit-finvest.png' },
  { name: 'Bharat Bijlee Ltd.', file: '/assets/clients/bharat-bijlee.png' },
  { name: 'Piramal Realty', file: '/assets/clients/piramal-realty.png' },
  { name: 'National Spot Exchange', file: '/assets/clients/national-spot-exchange.png' },
]

export const FOUNDATION_PHOTOS: FoundationPhoto[] = [
  {
    src: '/assets/foundation/walkathon-4.jpg',
    alt: 'Participants gathered at Elderthon 2024 Walkathon community initiative',
    category: 'walkathon',
    caption: 'Elderthon 2024: Community participation and recognition',
  },
  {
    src: '/assets/foundation/walkathon-2.jpg',
    alt: 'Walkathon participants marching together along the morning route',
    category: 'walkathon',
    caption: 'Walkathon: Collective stride toward community wellness',
  },
  {
    src: '/assets/foundation/walkathon-1.jpg',
    alt: 'DRS Foundation volunteers and walkers at the Walkathon start line',
    category: 'walkathon',
    caption: 'Walkathon: Opening flag-off with volunteers and senior citizens',
  },
  {
    src: '/assets/foundation/walkathon-3.jpg',
    alt: 'Crowd participating in group warm-up before the Walkathon',
    category: 'walkathon',
    caption: 'Walkathon: Morning warm-up session before the walk',
  },
  {
    src: '/assets/foundation/walkathon-5.jpg',
    alt: 'Large gathering of Walkathon participants celebrating together',
    category: 'walkathon',
    caption: 'Walkathon: Bringing generations together for community health',
  },
  {
    src: '/assets/foundation/books-distribution-2.jpg',
    alt: 'Students holding newly distributed school bags and books outside Vidya Mandir school',
    category: 'books',
    caption: 'Bags & Books Distribution: Vidya Mandir school drive',
  },
  {
    src: '/assets/foundation/books-distribution-4.jpg',
    alt: 'School children displaying green school bags and learning materials',
    category: 'books',
    caption: 'Bags & Books Distribution: Supporting rural school students',
  },
  {
    src: '/assets/foundation/books-distribution-1.jpg',
    alt: 'Volunteers handing school kits to students inside classroom',
    category: 'books',
    caption: 'Bags & Books Distribution: Direct classroom kit handovers',
  },
  {
    src: '/assets/foundation/books-distribution-3.jpg',
    alt: 'Students smiling with distributed bags and books at school event',
    category: 'books',
    caption: 'Bags & Books Distribution: School supplies for young learners',
  },
  {
    src: '/assets/foundation/books-distribution-5.jpg',
    alt: 'DRS team distributing educational supplies and backpacks to children',
    category: 'books',
    caption: 'Bags & Books Distribution: Community volunteers and students',
  },
]

export const SERVICE_INTEREST_OPTIONS = [
  'DRS Consultancy Services: Cost Optimization',
  'Nationwide FM Standardization',
  'Lease & Space Rationalization',
  'Complete Electrical & Power Audit Solutions',
  'UPS, Inverter & Battery Solutions',
  'Air Conditioning / HVAC Optimization',
  'Data Centre Solutions',
  'Complete Security & Fire Solutions',
  'Turnkey Infrastructure Projects',
  'DRS Foundation Partnership',
]
