import type {
  BlogPost,
  Category,
  ClientLogo,
  Project,
  PublicBootstrapPayload,
  Service,
  SiteSettings,
  Skill,
  SocialLink,
  Testimonial,
} from '../types/portfolio.ts';

export interface PublicPortfolioDataset {
  siteSettings: SiteSettings;
  categories: Category[];
  services: Service[];
  skills: Skill[];
  projects: Project[];
  clientLogos: ClientLogo[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
  socialLinks: SocialLink[];
}

export function createPublicSeedDataset(): PublicPortfolioDataset {
  return {
    siteSettings: {
      brandName: 'Md Belal Hossain',
      roleTitle: 'IT Executive (MIS) · Network & System Support · Full-Stack & Interactive Dev',
      introLabel: 'IT Executive (MIS) · MikroTik & Windows Server · Full-Stack Systems',
      heroFirstName: 'Md Belal',
      heroLastName: 'Hossain',
      heroTagline:
        '3+ years managing enterprise IT infrastructure, 24/7 ISP NOC operations, MikroTik/Cisco networks, and full-stack interactive platforms.',
      specialties: [
        'IT Executive & Windows Server',
        'MikroTik, Cisco OLT & 24/7 NOC',
        'Full-Stack & Interactive Web',
      ],
      marqueeItems: [
        'Resilient',
        'MikroTik CCNP',
        'Windows Server',
        'Zabbix & PRTG',
        'Full-Stack',
        'Interactive',
        '99%+ Uptime',
      ],
      signatureText: 'Md Belal Hossain',
      logoUrl: '/assets/aistudio/Belal_Logo_2_9a95ec9b.png',
      fullLogoUrl: '/assets/aistudio/Belal_Logo_9d78c572.png',
      cvUrl: '/assets/aistudio/Md_Belal_Hossain_CV_v4_ef31a638.pdf',
      profileImage: '/assets/aistudio/Belal_Passport_SIze_228871f3.png',
      studioImage: '/src/assets/images/about_studio_workspace_1796899025561.jpg',
      aboutHeading: 'Bridging enterprise IT governance, ISP routing & modern software craft.',
      aboutBiography:
        'IT Executive (MIS) and Network Support Engineer with 3+ years of hands-on experience in enterprise IT infrastructure, ISP network operations, and system administration—complemented by full-stack TypeScript engineering and interactive web development.',
      aboutSecondaryBio:
        'Proven track record administering 150+ Active Directory user accounts, Windows Server (2012 R2 / 2016 / 2019), Zabbix and PRTG SNMP monitoring across 30+ infrastructure nodes, MikroTik RouterOS, Cisco OLT fiber networks for 1,000+ subscribers, and VMware/Linux deployments in Dhaka.',
      experienceYears: '3+ Years',
      systemsDelivered: '150+ AD Users & 1,000+ Nodes',
      uptimeRecord: '99%+ Uptime',
      careerHistory: [
        {
          period: 'Oct 2024 — Present',
          role: 'IT Executive – MIS Department',
          organization: 'TUUO Solutions Limited · West Panthapath, Dhaka',
          summary:
            'Manage enterprise IT infrastructure for 100+ users across Windows Server (2012 R2/2016/2019), NAS storage, and 150+ Active Directory accounts; deployed Zabbix (Ubuntu/VMware) and PRTG SNMP monitoring reducing incident detection time by ~60%, while maintaining 3-floor LAN/WAN networks, 30+ CCTV cameras, PABX, and <2h L2 resolution.',
        },
        {
          period: 'Dec 2023 — Sep 2024',
          role: 'Assistant Network Engineer – NOC',
          organization: 'Mazeda Networks Limited · Dhanmondi, Dhaka',
          summary:
            'Configured and managed 15+ MikroTik routers, Layer 2/3 switches, and Cisco OLT devices across 1,000+ ISP subscriber connections; led 24/7 NOC monitoring reducing average outage resolution time by 40% and resolving 50+ monthly fiber & routing incidents.',
        },
        {
          period: 'Nov 2022 — Oct 2023',
          role: 'Network Support Executive',
          organization: 'SAM Online · Middle Badda, Dhaka',
          summary:
            'Monitored fiber optic ISP infrastructure serving 500+ subscribers across multiple OLT brands, resolving 100+ daily support requests with <1h average response time while earning MikroTik CCNP and Cloud Computing certifications.',
        },
      ],
      education: [
        {
          degree: 'Bachelor of Science (BSc) – Computer Science & Engineering',
          institution: 'European University of Bangladesh',
          period: 'Expected: 2028',
          details: 'Currently Enrolled',
        },
        {
          degree: 'Diploma in Engineering – Computer Science & Engineering',
          institution: 'Shariatpur Polytechnic Institute',
          period: 'Jul 2017 – Jul 2021',
          details: 'CGPA: 3.58 / 4.00',
        },
      ],
      certifications: [
        {
          title: 'CCNA Certification',
          provider: 'Base Bring IT Ltd, Green Road, Dhaka',
          period: 'Dec 2021 – Mar 2022 (6 months)',
          topics: 'TCP/IP, OSI Model, Subnetting, VLSM, Routing & Switching, VLAN, NAT, Firewall configuration',
        },
        {
          title: 'MikroTik CCNP – Router Configuration',
          provider: 'SAM Online, Middle Badda, Dhaka',
          period: 'Jan 2023 – Apr 2023 (4 months)',
          topics: 'MikroTik RouterOS setup, routing, bandwidth management, firewall rules, and network security',
        },
        {
          title: 'Cloud Computing Training',
          provider: 'SAM Online, Middle Badda, Dhaka',
          period: 'Jun 2023 – Sep 2023 (4 months)',
          topics: 'Linux administration fundamentals, basic AWS cloud services, basic Microsoft Azure infrastructure',
        },
      ],
      languages: 'Bengali (Native) · English (Intermediate — Reading, Writing, Speaking)',
      availabilityDetails: 'Full-Time · Preferred Locations: Dhaka, Tangail · Nationality: Bangladeshi',
      reference: {
        name: 'MD Anower Hosen',
        designation: 'Deputy Assistant Engineer, Civil',
        phone: '01718-367422',
        email: 'anwarce29@gmail.com',
        relation: 'Professional Reference',
      },
      contactEmail: 'csebelal9@gmail.com',
      contactPhone: '+880 1709-776219 / 01568-134368',
      location: 'Dhaka, Bangladesh',
      accentColor: '#0066CC',
      seoTitle: 'Md Belal Hossain — IT Executive (MIS), Network Engineer & Full-Stack Developer',
      seoDescription:
        'Portfolio of Md Belal Hossain: IT Executive (MIS), MikroTik & Cisco OLT Network Engineer, Windows Server Administrator, and Full-Stack Interactive Developer in Dhaka.',
      footerHeading: "Let's Work Together",
      footerCopyright: '© 2026 Md Belal Hossain. All rights reserved.',
      availabilityNote: 'Available for Network Engineer, System Administrator & Full-Stack roles in Dhaka.',
    },
    categories: [
      { id: 'cat-p-1', name: 'NOC & Monitoring', slug: 'noc-monitoring', type: 'project' },
      { id: 'cat-p-2', name: 'ISP & Routing', slug: 'isp-routing', type: 'project' },
      { id: 'cat-p-3', name: 'Enterprise IT', slug: 'enterprise-it', type: 'project' },
      { id: 'cat-p-4', name: 'Full-Stack & Interactive', slug: 'full-stack-interactive', type: 'project' },
      { id: 'cat-b-1', name: 'Network & NOC', slug: 'network-noc', type: 'blog' },
      { id: 'cat-b-2', name: 'Systems & MIS', slug: 'systems-mis', type: 'blog' },
      { id: 'cat-b-3', name: 'Full-Stack & Motion', slug: 'full-stack-motion', type: 'blog' },
    ],
    services: [
      {
        id: 'srv-1',
        slug: 'enterprise-it-windows-server-mis',
        indexLabel: '01',
        title: 'Enterprise IT Infrastructure & MIS Governance',
        shortDescription:
          'Windows Server (2012 R2/2016/2019), Active Directory for 150+ users, Group Policy, NAS storage, and multi-floor office security.',
        fullDescription:
          'End-to-end administration of corporate IT ecosystems covering Active Directory provisioning, Group Policy enforcement, Exchange/IMAP email workflows, NAS backups, 30+ CCTV (NVR/DVR) cameras, PABX/IP Telephony, biometric attendance, and vendor procurement.',
        deliverables: [
          'Active Directory & Group Policy architecture for 150+ users',
          'Windows Server 2012 R2/2016/2019 & NAS 99%+ uptime management',
          'L2 technical support with <2 hour average resolution SLA',
          'CCTV (NVR/DVR), PABX, IP Telephony & biometric integration',
        ],
        architectureStack: ['Windows Server', 'Active Directory', 'Group Policy', 'NAS', 'VMware', 'CCTV / PABX'],
        previewImage: '/src/assets/images/about_studio_workspace_1796899025561.jpg',
        order: 1,
        published: true,
      },
      {
        id: 'srv-2',
        slug: 'isp-routing-mikrotik-noc-operations',
        indexLabel: '02',
        title: 'ISP Routing, MikroTik & 24/7 NOC Monitoring',
        shortDescription:
          'MikroTik RouterOS, Cisco OLT fiber networks, Zabbix Server & PRTG SNMP alerting, VLANs, NAT, VPNs, and firewall hardening.',
        fullDescription:
          'Production ISP and enterprise networking spanning MikroTik RouterOS routing, Cisco OLT last-mile fiber management across 1,000+ subscribers, proactive Zabbix/PRTG SNMP alerting, and rapid outage triage that cuts incident detection and resolution times by 40–60%.',
        deliverables: [
          'Zabbix Server (Ubuntu/VMware) & PRTG SNMP telemetry',
          'MikroTik RouterOS, Layer 2/3 switch & Cisco OLT provisioning',
          'TCP/IP, DNS, DHCP, VLAN, NAT, VPN & firewall administration',
          '24/7 NOC escalation workflows & network topology documentation',
        ],
        architectureStack: ['MikroTik RouterOS', 'Cisco OLT', 'Zabbix', 'PRTG', 'SNMP', 'Ubuntu Linux'],
        previewImage: '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
        order: 2,
        published: true,
      },
      {
        id: 'srv-3',
        slug: 'full-stack-operations-platforms',
        indexLabel: '03',
        title: 'Full-Stack Web & Operations Platforms',
        shortDescription:
          'Custom TypeScript, React, Node.js/Express dashboards, internal MIS ticketing tools, and persistent REST APIs.',
        fullDescription:
          'Building bespoke full-stack web applications that bridge infrastructure operations and executive visibility—featuring clean REST APIs, Zod-validated data workflows, authentication, and live telemetry interfaces.',
        deliverables: [
          'TypeScript, React & Express.js full-stack web applications',
          'Role-protected admin portals & operational CMS dashboards',
          'Structured API validation, rate limiting & persistent storage',
          'Performance optimization & responsive multi-device layouts',
        ],
        architectureStack: ['TypeScript', 'React', 'Node.js', 'Express', 'Tailwind CSS', 'Zod'],
        previewImage: '/src/assets/images/project_fintech_ledger_1796899081754.jpg',
        order: 3,
        published: true,
      },
      {
        id: 'srv-4',
        slug: 'interactive-web-motion-cloud',
        indexLabel: '04',
        title: 'Interactive Web Craft & Cloud Foundations',
        shortDescription:
          '60 FPS editorial interfaces with GSAP & Framer Motion alongside Ubuntu Linux, VMware virtualization, AWS & Azure fundamentals.',
        fullDescription:
          'Combining kinetic frontend storytelling—GSAP ScrollTrigger, Lenis smooth scrolling, and Motion micro-interactions—with Linux administration, VMware virtualization, and foundational AWS/Azure cloud deployments.',
        deliverables: [
          'GSAP ScrollTrigger & Framer Motion interactive frontends',
          'Ubuntu / Kali / Zorin Linux server & VMware provisioning',
          'Foundational AWS & Microsoft Azure cloud setup',
          'Clean editorial UI systems with accessible WCAG contrast',
        ],
        architectureStack: ['GSAP', 'Motion', 'Lenis', 'Ubuntu Linux', 'AWS', 'Azure'],
        previewImage: '/src/assets/images/project_spatial_commerce_1796900355070.jpg',
        order: 4,
        published: true,
      },
    ],
    skills: [
      { id: 'sk-1', name: 'MikroTik RouterOS & Cisco OLT', category: 'Networking & Routing', percentage: 94, order: 1 },
      { id: 'sk-2', name: 'Zabbix, PRTG & 24/7 NOC', category: 'Monitoring & NOC', percentage: 93, order: 2 },
      { id: 'sk-3', name: 'Windows Server & Active Directory', category: 'Server & Virtualization', percentage: 92, order: 3 },
      { id: 'sk-4', name: 'LAN/WAN, VLAN, NAT & Firewalls', category: 'Network Security', percentage: 91, order: 4 },
      { id: 'sk-5', name: 'Ubuntu Linux, VMware & AWS/Azure', category: 'Cloud & Systems', percentage: 86, order: 5 },
      { id: 'sk-6', name: 'Full-Stack TypeScript, React & Motion', category: 'Software & Interactive', percentage: 88, order: 6 },
    ],
    projects: [
      {
        id: 'prj-1',
        slug: 'tuuo-zabbix-prtg-noc-observability',
        title: 'Zabbix & PRTG Enterprise SNMP Monitoring Suite',
        category: 'NOC & Monitoring',
        client: 'TUUO Solutions Limited',
        role: 'IT Executive – MIS Department',
        summary:
          'Deployed Zabbix Server on Ubuntu (VMware) alongside PRTG SNMP polling across 30+ switches, servers, and NAS arrays—cutting incident detection time by ~60%.',
        overview:
          'Engineered centralized infrastructure visibility for a 100+ user corporate environment across three office floors at Dynasty Wahid Tower, unifying Windows Server, NAS health, and network switch telemetry.',
        challenge:
          'Hardware faults, link saturation, and storage warnings were previously discovered reactively through user tickets rather than automated health thresholds.',
        solution:
          'Provisioned an Ubuntu Linux VM on VMware hosting Zabbix Server and paired it with PRTG SNMP sensors and real-time alerting across 30+ routers, switches, servers, and NAS nodes.',
        impactMetric: '~60% reduction in incident detection time with 99%+ uptime',
        technologies: ['Zabbix Server', 'PRTG Monitor', 'SNMP', 'Ubuntu Linux', 'VMware', 'Windows Server'],
        coverImage: '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
        gallery: [
          '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
          '/src/assets/images/about_studio_workspace_1796899025561.jpg',
        ],
        liveUrl: '',
        projectDate: '2025-02',
        featured: true,
        published: true,
        order: 1,
      },
      {
        id: 'prj-2',
        slug: 'mazeda-isp-mikrotik-olt-backbone',
        title: 'Multi-Site ISP Core Routing & Cisco OLT Operations',
        category: 'ISP & Routing',
        client: 'Mazeda Networks Limited',
        role: 'Assistant Network Engineer – NOC',
        summary:
          'Configured and operated 15+ MikroTik routers, Layer 2/3 switches, and Cisco OLT systems serving 1,000+ ISP fiber subscribers with 40% faster outage recovery.',
        overview:
          'Managed 24/7 NOC routing stability, TCP/IP, DNS, DHCP, VLAN segmentation, and last-mile fiber troubleshooting across Dhanmondi ISP backbone infrastructure.',
        challenge:
          'Backbone latency spikes and last-mile optical faults impacted 50+ monthly subscriber tickets without standardized escalation runbooks.',
        solution:
          'Standardized MikroTik RouterOS queuing, OLT monitoring, and structured change-log & topology documentation, accelerating NOC triage workflows by 40%.',
        impactMetric: '40% faster outage resolution across 1,000+ ISP subscribers',
        technologies: ['MikroTik RouterOS', 'Cisco OLT', 'Layer 2/3 Switching', 'VLAN', 'DNS / DHCP', 'Fiber Optics'],
        coverImage: '/src/assets/images/project_fintech_ledger_1796899081754.jpg',
        gallery: [
          '/src/assets/images/project_fintech_ledger_1796899081754.jpg',
          '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
        ],
        liveUrl: '',
        projectDate: '2024-06',
        featured: true,
        published: true,
        order: 2,
      },
      {
        id: 'prj-3',
        slug: 'enterprise-ad-3floor-infrastructure',
        title: 'Enterprise Active Directory & 3-Floor Office Infrastructure',
        category: 'Enterprise IT',
        client: 'TUUO Solutions Limited',
        role: 'IT Executive – MIS Department',
        summary:
          'Administered 150+ Active Directory accounts, Group Policy security, 3-floor LAN/WAN switching, 30+ CCTV NVR/DVR cameras, PABX, and biometric access.',
        overview:
          'Built a cohesive enterprise MIS workplace combining centralized identity governance, structured cabling, physical security, and sub-2-hour L2 technical support.',
        challenge:
          'Rapid headcount growth required unified onboarding/offboarding controls, reliable Outlook Exchange/IMAP connectivity, and hardened multi-floor Wi-Fi/LAN segmentation.',
        solution:
          'Structured Active Directory OUs and Group Policies for 150+ accounts, segmented floor switches and firewalls, integrated 30+ CCTV and PABX systems, and coordinated 5+ IT procurement vendors.',
        impactMetric: '<2 hour average L2 ticket resolution across 150+ AD users',
        technologies: ['Windows Server 2019', 'Active Directory', 'Group Policy', 'NAS', 'CCTV NVR/DVR', 'PABX / IP Telephony'],
        coverImage: '/src/assets/images/about_studio_workspace_1796899025561.jpg',
        gallery: ['/src/assets/images/about_studio_workspace_1796899025561.jpg'],
        liveUrl: '',
        projectDate: '2024-11',
        featured: true,
        published: true,
        order: 3,
      },
      {
        id: 'prj-4',
        slug: 'interactive-executive-portfolio-cms',
        title: 'Interactive Full-Stack Executive Portfolio & CMS Engine',
        category: 'Full-Stack & Interactive',
        client: 'Personal Engineering Lab',
        role: 'Full-Stack & Interactive Developer',
        summary:
          'Production React 19, TypeScript, Express REST API, GSAP ScrollTrigger, and Lenis portfolio platform with scrypt-secured Admin CMS and real-time updates.',
        overview:
          'Designed and engineered a modular web platform unifying editorial motion choreography (GSAP + Motion + Lenis) with a full-stack Express backend, Zod validation, and self-service CMS.',
        challenge:
          'Most technical portfolios rely on static templates that require code edits for every project update, blog essay, or credential revision.',
        solution:
          'Built a persistent JSON-backed Express API with scrypt authentication, custom desktop cursor, dynamic accent theming, and live CMS editors for all 11 content modules.',
        impactMetric: '60 FPS motion choreography & real-time CMS synchronization',
        technologies: ['TypeScript', 'React 19', 'Express.js', 'GSAP', 'Motion', 'Lenis', 'Tailwind CSS', 'Zod'],
        coverImage: '/src/assets/images/project_spatial_commerce_1796900355070.jpg',
        gallery: ['/src/assets/images/project_spatial_commerce_1796900355070.jpg'],
        liveUrl: '',
        projectDate: '2026-12',
        featured: true,
        published: true,
        order: 4,
      },
    ],
    clientLogos: [
      {
        id: 'logo-1',
        companyName: 'TUUO Solutions Limited',
        logoUrl: '',
        monogram: 'TS',
        websiteUrl: '',
        enabled: true,
        order: 1,
      },
      {
        id: 'logo-2',
        companyName: 'Mazeda Networks Limited',
        logoUrl: '',
        monogram: 'MN',
        websiteUrl: '',
        enabled: true,
        order: 2,
      },
      {
        id: 'logo-3',
        companyName: 'SAM Online',
        logoUrl: '',
        monogram: 'SO',
        websiteUrl: '',
        enabled: true,
        order: 3,
      },
      {
        id: 'logo-4',
        companyName: 'Base Bring IT Ltd',
        logoUrl: '',
        monogram: 'BB',
        websiteUrl: '',
        enabled: true,
        order: 4,
      },
      {
        id: 'logo-5',
        companyName: 'European University of BD',
        logoUrl: '',
        monogram: 'EU',
        websiteUrl: '',
        enabled: true,
        order: 5,
      },
      {
        id: 'logo-6',
        companyName: 'Shariatpur Polytechnic',
        logoUrl: '',
        monogram: 'SP',
        websiteUrl: '',
        enabled: true,
        order: 6,
      },
    ],
    testimonials: [
      {
        id: 'tst-1',
        clientName: 'Engineering & MIS Leadership',
        designation: 'IT Operations Feedback',
        companyName: 'TUUO Solutions Limited',
        avatarUrl: '',
        quote:
          'Deploying Zabbix on Ubuntu VMware alongside PRTG SNMP monitoring gave our 3-floor office proactive infrastructure visibility—cutting incident detection time by roughly 60% while keeping Windows Server and Active Directory running at 99%+ uptime.',
        outcome: '~60% faster incident detection · <2h L2 ticket SLA',
        published: true,
        order: 1,
      },
      {
        id: 'tst-2',
        clientName: 'NOC Operations Team',
        designation: 'ISP Core & Fiber Operations',
        companyName: 'Mazeda Networks Limited',
        avatarUrl: '',
        quote:
          'Managing 15+ MikroTik routers, Cisco OLT devices, and 1,000+ subscriber connections requires calm precision under pressure. Structured escalation workflows and clear topology documentation cut average outage resolution time by 40%.',
        outcome: '40% faster outage resolution across 1,000+ subscribers',
        published: true,
        order: 2,
      },
      {
        id: 'tst-3',
        clientName: 'MD Anower Hosen',
        designation: 'Deputy Assistant Engineer, Civil',
        companyName: 'Professional Reference',
        avatarUrl: '',
        quote:
          'Dependable, methodical, and highly communicative across both technical teams and non-technical stakeholders. Consistently delivers resilient engineering support and thorough documentation.',
        outcome: 'Verified Professional Reference · 01718-367422',
        published: true,
        order: 3,
      },
    ],
    blogPosts: [
      {
        id: 'blg-1',
        slug: 'zabbix-prtg-snmp-monitoring-enterprise-lan',
        title: 'Cutting Incident Detection Time by 60% with Zabbix & PRTG SNMP',
        category: 'Network & NOC',
        excerpt:
          'Practical deployment architecture for monitoring 30+ switches, Windows Servers, and NAS arrays from an Ubuntu VMware node.',
        content: `Proactive network observability transforms an IT support desk from reactive firefighting into predictable infrastructure stewardship.\n\nWhen managing 100+ active users across multiple office floors, waiting for a user ticket to report switch port saturation or a degraded NAS disk wastes critical recovery minutes.\n\n## Core Monitoring Stack\n\n1. Deploy Zabbix Server on a dedicated Ubuntu Linux virtual machine inside VMware for low-overhead SNMP polling.\n2. Pair PRTG Network Monitor sensors on core MikroTik routers, managed switches, and Windows Server hosts.\n3. Calibrate real-time alerting thresholds for bandwidth anomalies, CPU spikes, and storage SMART health.\n\nWith automated alerts routed immediately, incident detection time drops by roughly 60% and 99%+ uptime becomes an operational habit.`,
        featuredImage: '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
        publishedAt: '2026-10-14',
        readTime: '5 min read',
        status: 'published',
        metaTitle: 'Zabbix & PRTG SNMP Monitoring Architecture | Md Belal Hossain',
        metaDescription:
          'Deploying Zabbix Server on Ubuntu VMware and PRTG SNMP monitoring across enterprise networks.',
        ogImage: '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
      },
      {
        id: 'blg-2',
        slug: 'mikrotik-routeros-cisco-olt-isp-stability',
        title: 'Hardening MikroTik RouterOS & Cisco OLT Networks for 1,000+ Subscribers',
        category: 'Network & NOC',
        excerpt:
          'Lessons from 24/7 ISP NOC operations: VLAN isolation, bandwidth shaping, OLT telemetry, and clean escalation runbooks.',
        content: `Operating live ISP infrastructure across hundreds of fiber optic subscribers demands clean Layer 2/3 discipline and transparent documentation.\n\nAcross 15+ MikroTik routers and multiple Cisco OLT deployments, most recurring latency and connectivity tickets trace back to unsegmented broadcast domains, misconfigured NAT rules, or undocumented fiber splice changes.\n\n## Three Habits of Resilient NOC Teams\n\n1. Maintain strict VLAN, DNS, and DHCP hygiene across distribution switches and OLT ports.\n2. Document every change log and network topology update immediately after maintenance windows.\n3. Standardize escalation thresholds so L1/L2 faults resolve in under an hour.\n\nConsistent runbooks turned 50+ monthly fiber incidents into rapid, repeatable resolutions.`,
        featuredImage: '/src/assets/images/blog_editorial_systems_1796899113583.jpg',
        publishedAt: '2026-08-19',
        readTime: '6 min read',
        status: 'published',
        metaTitle: 'MikroTik RouterOS & Cisco OLT Operations | Md Belal Hossain',
        metaDescription:
          'Operational best practices for 24/7 ISP NOC engineering with MikroTik and Cisco OLT.',
        ogImage: '/src/assets/images/blog_editorial_systems_1796899113583.jpg',
      },
      {
        id: 'blg-3',
        slug: 'combining-it-infrastructure-with-full-stack-tools',
        title: 'Why Network & System Engineers Benefit from Full-Stack Web Craft',
        category: 'Full-Stack & Motion',
        excerpt:
          'How TypeScript, React, and Express APIs empower IT executives to build bespoke internal portals, asset trackers, and status consoles.',
        content: `Modern IT leadership increasingly bridges physical infrastructure and custom internal software.\n\nUnderstanding Active Directory, Linux virtual machines, and SNMP protocols alongside React, TypeScript, and Express REST APIs makes it possible to build tailored operational dashboards, onboarding workflows, and asset portals without external bottlenecks.\n\n## Bridging Infrastructure & Interface\n\nWhen systems engineers also master clean UI design and motion clarity, internal IT portals become tools teams genuinely enjoy using.`,
        featuredImage: '/src/assets/images/project_spatial_commerce_1796900355070.jpg',
        publishedAt: '2026-06-11',
        readTime: '4 min read',
        status: 'published',
        metaTitle: 'Infrastructure Meets Full-Stack Web Craft | Md Belal Hossain',
        metaDescription:
          'Combining enterprise IT administration with full-stack TypeScript and interactive web development.',
        ogImage: '/src/assets/images/project_spatial_commerce_1796900355070.jpg',
      },
    ],
    socialLinks: [
      { id: 'soc-1', platform: 'LinkedIn', label: 'LinkedIn', url: 'https://linkedin.com/in/csebelal9', order: 1 },
      { id: 'soc-2', platform: 'Email', label: 'Email', url: 'mailto:csebelal9@gmail.com', order: 2 },
      { id: 'soc-3', platform: 'GitHub', label: 'GitHub', url: 'https://github.com', order: 3 },
    ],
  };
}

export function getPublicBootstrapPayload(
  source: PublicPortfolioDataset = createPublicSeedDataset()
): PublicBootstrapPayload {
  return {
    settings: source.siteSettings,
    services: source.services.filter((s) => s.published).sort((a, b) => a.order - b.order),
    skills: [...source.skills].sort((a, b) => a.order - b.order),
    projects: source.projects.filter((p) => p.published).sort((a, b) => a.order - b.order),
    testimonials: source.testimonials.filter((t) => t.published).sort((a, b) => a.order - b.order),
    blogPosts: source.blogPosts
      .filter((b) => b.status === 'published')
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    categories: source.categories,
    clientLogos: source.clientLogos.filter((l) => l.enabled).sort((a, b) => a.order - b.order),
    socialLinks: [...source.socialLinks].sort((a, b) => a.order - b.order),
  };
}

export function queryPublicProjects(
  params: { category?: string; search?: string; page?: number; limit?: number },
  source: PublicPortfolioDataset = createPublicSeedDataset()
) {
  const category = String(params.category || 'all').trim().toLowerCase();
  const search = String(params.search || '').trim().toLowerCase();
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(params.limit) || 12));

  let items = source.projects.filter((p) => p.published).sort((a, b) => a.order - b.order);

  if (category && category !== 'all') {
    items = items.filter((p) => p.category.toLowerCase() === category);
  }
  if (search) {
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.summary.toLowerCase().includes(search) ||
        p.technologies.some((t) => t.toLowerCase().includes(search))
    );
  }

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const offset = (page - 1) * limit;
  return {
    items: items.slice(offset, offset + limit),
    total,
    page,
    totalPages,
  };
}

export function getPublicProjectBySlug(
  slug: string,
  source: PublicPortfolioDataset = createPublicSeedDataset()
) {
  const published = source.projects.filter((p) => p.published).sort((a, b) => a.order - b.order);
  const idx = published.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;

  const project = published[idx];
  const prevProject = idx > 0 ? published[idx - 1] : null;
  const nextProject = idx < published.length - 1 ? published[idx + 1] : null;
  const related = published.filter((p) => p.id !== project.id).slice(0, 2);

  return { project, prevProject, nextProject, related };
}

export function getPublicServiceBySlug(
  slug: string,
  source: PublicPortfolioDataset = createPublicSeedDataset()
) {
  const published = source.services.filter((s) => s.published).sort((a, b) => a.order - b.order);
  const service = published.find((s) => s.slug === slug);
  if (!service) return null;
  return { service, allServices: published };
}

export function queryPublicBlogPosts(
  params: { category?: string; search?: string; page?: number; limit?: number },
  source: PublicPortfolioDataset = createPublicSeedDataset()
) {
  const category = String(params.category || 'all').trim().toLowerCase();
  const search = String(params.search || '').trim().toLowerCase();
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(params.limit) || 9));

  let items = source.blogPosts
    .filter((b) => b.status === 'published')
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  if (category && category !== 'all') {
    items = items.filter((b) => b.category.toLowerCase() === category);
  }
  if (search) {
    items = items.filter(
      (b) =>
        b.title.toLowerCase().includes(search) ||
        b.excerpt.toLowerCase().includes(search) ||
        b.content.toLowerCase().includes(search)
    );
  }

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const offset = (page - 1) * limit;
  return {
    items: items.slice(offset, offset + limit),
    total,
    page,
    totalPages,
  };
}

export function getPublicBlogPostBySlug(
  slug: string,
  source: PublicPortfolioDataset = createPublicSeedDataset()
) {
  const published = source.blogPosts
    .filter((b) => b.status === 'published')
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const post = published.find((b) => b.slug === slug);
  if (!post) return null;
  const related = published.filter((b) => b.id !== post.id).slice(0, 2);
  return { post, related };
}
