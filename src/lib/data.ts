import { Skill, JourneyPhase, Experience, Project } from '@/types'

export const skills: Skill[] = [
  {
    title: "Agentic AI & SDLC",
    description: "Enterprise Agentic SDLC and engineering intelligence initiatives, scaling AI-assisted software delivery",
    icon: "bot"
  },
  {
    title: "Zero Trust Security",
    description: "Zero Trust endpoint security, trusted device architecture with on-prem and SaaS controls",
    icon: "shield"
  },
  {
    title: "Product Ownership",
    description: "Leading product strategy for HP Trust Center and Anyware Trusted Zero Client products",
    icon: "target"
  },
  {
    title: "Cross-Functional Leadership",
    description: "Managing 7+ global engineering teams across design, operations, engineering, and marketing",
    icon: "users"
  },
  {
    title: "Cloud Infrastructure",
    description: "Complex software architectures on AWS, Azure, Oracle, and self-hosted IT infrastructures",
    icon: "cloud"
  },
  {
    title: "Value Stream Optimization",
    description: "Value stream mapping and optimization for engineering transformation at scale",
    icon: "trending-up"
  },
  {
    title: "Enterprise Governance",
    description: "IT security policies, governance frameworks for Gov/Fed/Mil, Healthcare verticals",
    icon: "file-text"
  },
  {
    title: "Trusted Device Platforms",
    description: "Secure remote access platform development across 7 global engineering teams",
    icon: "smartphone"
  }
]

export const journey: JourneyPhase[] = [
  {
    period: "1997-2007",
    title: "The Foundation",
    description: "Started as a developer and IT analyst across various startups, then led a 10-staff digital agency at Wide Angle Web. Built enterprise solutions, real estate tools, CRM systems, and eCommerce platforms.",
    principles: ["User-Centric Design", "Scalable Solutions", "Innovation First"]
  },
  {
    period: "2007-2017",
    title: "The Evolution",
    description: "Transitioned to CTO roles at My Yoga Online (acquired by GaiamTV) and VP Product Development at Frozen Mountain Software. Led teams across 13 frameworks on every platform from Windows to Hololens.",
    principles: ["Technical Excellence", "Team Building", "Product-Market Fit"]
  },
  {
    period: "2017-Present",
    title: "The Impact",
    description: "At HP, leading Zero Trust security architecture and now Agentic SDLC transformation. Managing 7 global engineering teams serving Gov/Fed/Mil, Healthcare, and M&E verticals.",
    principles: ["Strategic Vision", "Enterprise Scale", "AI-First Approach"]
  }
]

export const experiences: Experience[] = [
  {
    company: "HP",
    title: "Principal TPM (Agentic Acceleration)",
    period: "March 2026 - Present",
    location: "North America",
    description: "Leading enterprise Agentic SDLC and engineering intelligence initiatives.",
    achievements: ["Scaling AI-assisted software delivery", "Governance and value stream mapping/optimization", "Engineering transformation across large-scale development organizations"],
    technologies: ["AI", "SDLC", "Governance", "VSM"]
  },
  {
    company: "HP",
    title: "Product Owner & Senior Manager",
    period: "June 2020 - March 2026",
    location: "Vancouver, BC",
    description: "Product Owner for HP Trust Center and Anyware Trusted Zero Client products.",
    achievements: ["Leading Zero Trust endpoint security", "Trusted device architecture with on-prem and SaaS controls", "Secure remote access platform development", "Managed 7 global engineering teams", "Served Gov/Fed/Mil, Healthcare, and M&E verticals"],
    technologies: ["Zero Trust", "Security", "Cloud", "On-Prem"]
  },
  {
    company: "Frozen Mountain Software",
    title: "VP Product Development",
    period: "January 2017 - June 2020",
    description: "Hands-on development and operations lead for deployed and planned products.",
    achievements: ["Oversaw Development, QA, DevOps, Infrastructure, Customer Success", "13 frameworks across Windows, iOS, Android, Hololens, Raspberry Pi, Google Glass", "Oracle, Azure, and AWS infrastructure", "Legacy telephony integration", "Real-time analytical data through big data/telemetry"],
    technologies: ["WebRTC", "ORTC", "Azure", "AWS", "Oracle"]
  },
  {
    company: "My Yoga Online / Gaiam TV",
    title: "Chief Technology Officer",
    period: "July 2010 - November 2013",
    location: "Vancouver, BC",
    description: "Serving millions of page views per month to hundreds of thousands of users.",
    achievements: ["Apps on 8 platforms (Android, iOS, SmartTV, GoogleTV, Roku, etc.)", "250% website load-time performance improvements", "RESTful API and responsive design widgets", "Apache Mahout ML for search quality", "Load-balanced distributed server infrastructure", "Acquired by GaiamTV (NASDAQ:GAIA), November 2013"],
    technologies: ["Nginx", "Apache", "AWS", "KVM", "SQL", "React", "Bootstrap"]
  },
  {
    company: "Canadian Network for International Surgery",
    title: "IT Project Manager",
    period: "2009 - March 2010",
    location: "Vancouver, BC",
    description: "Co-managed development and marketing of web-based systems.",
    achievements: ["Abstract library system for international surgery researchers", "Online Learning Management System (LMS)", "Budgeting and inventory systems for Universities/Hospitals", "Live video streaming for global medical training"],
    technologies: ["LMS", "Video Streaming", "Web Systems"]
  },
  {
    company: "LearnKey",
    title: "Project Manager / Senior Developer",
    period: "October 2007 - November 2009",
    location: "St George, Utah",
    description: "Designed and implemented analytical systems for web-based PHP LMS.",
    achievements: ["Java application for MSSQL database optimization", "Agile teams (scrums, retrospectives, kanban)", "Hot-fix deployment processes"],
    technologies: ["PHP", "Java", "MSSQL", "Agile"]
  },
  {
    company: "Wide Angle Web",
    title: "Development Lead",
    period: "May 2004 - April 2007",
    description: "Led a 10-staff digital agency providing enterprise solutions.",
    achievements: ["Real Estate tools (Virtual 360, MLS integration)", "Multi-agent CRM for mortgage brokerages", "C#/MSSQL container & rail management system", "PHP eCommerce System", "CanadianMusicians.com, CMR-Online.com"],
    technologies: ["C#", "MSSQL", "PHP", "Drupal", "WordPress"]
  }
]

export const projects: Project[] = [
  {
    title: "HP Trust Center & Anyware Trusted Zero Client",
    description: "Zero Trust endpoint security and trusted device architecture serving Gov/Fed/Mil, Healthcare, and M&E verticals.",
    technologies: ["Zero Trust", "Security", "Cloud", "On-Prem"],
    link: "#"
  },
  {
    title: "IceLink 3 SDK",
    description: "Multi-platform native WebRTC/ORTC stack for audio/video communications across Windows, iOS, Android, Web, and macOS.",
    technologies: ["WebRTC", "ORTC", "iOS", "Android", "Windows", "macOS"],
    link: "#"
  },
  {
    title: "My Yoga Online Platform",
    description: "Industry-leading online yoga & fitness experience serving millions of page views. Apps on 8 platforms with 250% load-time improvements.",
    technologies: ["Nginx", "AWS", "KVM", "React", "Bootstrap"],
    link: "#"
  },
  {
    title: "Container & Rail Management System",
    description: "C#/MSSQL container and rail management system for commodities transloading and transport out of Port of Vancouver.",
    technologies: ["C#", "MSSQL", "Crystal Reports"],
    link: "#"
  }
]
