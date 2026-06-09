export type Category =
  | "CompTIA"
  | "EC Council"
  | "ISC2"
  | "ISACA"
  | "PMI"
  | "Cisco"
  | "AWS"
  | "Azure";

export interface Course {
  slug: string;
  title: string;
  category: Category;
  price: number | null;
  description: string;
  shortDesc: string;
  image: string;
  featured: boolean;
  available: boolean;
  duration?: string;
}

export const courses: Course[] = [
  // ── CompTIA ──────────────────────────────────────────────────────────────
  {
    slug: "comptia-security",
    title: "CompTIA Security+",
    category: "CompTIA",
    price: 2495,
    shortDesc: "Foundational cybersecurity certification covering threats, architecture, and cryptography.",
    description: `Begin your IT security career with the CompTIA Security+ certification. This foundational credential emphasizes practical skills across key cybersecurity domains. Our bootcamp streamlines your preparation, ensuring you are well-equipped to gain the CompTIA Security+ (SY0-701) certification.\n\nOur intensive bootcamp is a 37.5-hour, 5-day program featuring hands-on training, comprehensive lectures, and practice exams.\n\nThe curriculum covers:\n• Threats, Attacks, and Vulnerabilities\n• Architecture and Design\n• Technology and Tools Implementation\n• Identity and Access Management\n• Operations and Incident Response\n• Cryptography`,
    image: "/images/courses/comptia-security-plus.jpg",
    featured: true,
    available: true,
    duration: "5 days / 37.5 hours",
  },
  {
    slug: "comptia-securityx",
    title: "CompTIA Security X",
    category: "CompTIA",
    price: 2595,
    shortDesc: "Advanced security certification for professionals seeking deeper expertise.",
    description: `The CompTIA SecurityX certification is tailored for advanced security professionals seeking to deepen their expertise. Our bootcamp provides extensive training, equipping participants with the skills necessary to master complex security architectures and enterprise security operations.`,
    image: "/images/courses/comptia-securityx.jpg",
    featured: true,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-cysa-bootcamp",
    title: "CompTIA CySA+",
    category: "CompTIA",
    price: 2495,
    shortDesc: "Cybersecurity analyst certification focusing on threat detection and response.",
    description: `The CompTIA CySA+ (Cybersecurity Analyst) certification validates the ability to proactively defend and continuously improve the security of an organization. Our bootcamp prepares you for the CS0-003 exam with hands-on labs in threat detection, analysis, and response.`,
    image: "/images/courses/comptia-cysa.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-casp",
    title: "CompTIA CASP+",
    category: "CompTIA",
    price: 2595,
    shortDesc: "Advanced security practitioner certification for enterprise environments.",
    description: `CompTIA Advanced Security Practitioner (CASP+) is an advanced-level cybersecurity certification for security architects and senior security engineers charged with leading and improving an enterprise's cybersecurity readiness.`,
    image: "/images/courses/comptia-casp.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-network",
    title: "CompTIA Network+",
    category: "CompTIA",
    price: 2295,
    shortDesc: "Networking fundamentals covering infrastructure, operations, and security.",
    description: `CompTIA Network+ validates the essential knowledge and skills needed to confidently design, configure, manage, and troubleshoot any wired and wireless networks. Our bootcamp covers the N10-009 exam objectives with practical lab exercises.`,
    image: "/images/courses/comptia-network-plus.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-pentest-bootcamp",
    title: "CompTIA PenTest+",
    category: "CompTIA",
    price: 2495,
    shortDesc: "Hands-on penetration testing and vulnerability assessment certification.",
    description: `CompTIA PenTest+ is for cybersecurity professionals tasked with penetration testing and vulnerability management. Our bootcamp covers planning and scoping, information gathering, attacks and exploits, reporting, and communication.`,
    image: "/images/courses/comptia-pentest.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-cloud",
    title: "CompTIA Cloud+",
    category: "CompTIA",
    price: 2395,
    shortDesc: "Cloud technology certification covering deployment and security.",
    description: `CompTIA Cloud+ is a vendor-neutral certification that validates the skills needed to deploy and automate secure cloud environments that support the high availability of business systems and data.`,
    image: "/images/courses/comptia-cloud.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-a-core-1-core-2",
    title: "CompTIA A+ (Core 1 & 2)",
    category: "CompTIA",
    price: 2295,
    shortDesc: "Complete A+ certification bundle covering hardware, software, and troubleshooting.",
    description: `CompTIA A+ is the industry standard for establishing a career in IT. This bundle covers both Core 1 (220-1101) and Core 2 (220-1102) exams, providing comprehensive coverage of hardware, networking, operating systems, and security.`,
    image: "/images/courses/comptia-a-plus.jpg",
    featured: false,
    available: true,
    duration: "10 days",
  },
  {
    slug: "comptia-a-core-1",
    title: "CompTIA A+ Core 1",
    category: "CompTIA",
    price: 2295,
    shortDesc: "CompTIA A+ Core 1 (220-1101) covering mobile devices, networking, and hardware.",
    description: `CompTIA A+ Core 1 (220-1101) covers mobile devices, networking technology, hardware, virtualization, and cloud computing. Essential for entry-level IT technician roles.`,
    image: "/images/courses/comptia-a-plus.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-a-plus-core-two",
    title: "CompTIA A+ Core 2",
    category: "CompTIA",
    price: 2295,
    shortDesc: "CompTIA A+ Core 2 (220-1102) covering OS, security, and operational procedures.",
    description: `CompTIA A+ Core 2 (220-1102) covers operating systems, security, software troubleshooting, and operational procedures. Completes your A+ certification journey.`,
    image: "/images/courses/comptia-a-plus.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-linux",
    title: "CompTIA Linux+",
    category: "CompTIA",
    price: null,
    shortDesc: "Linux administration certification for system administrators.",
    description: `CompTIA Linux+ validates the competencies required of an early career systems administrator supporting Linux systems. Covers system architecture, installation, package management, command line operations, and security.`,
    image: "/images/courses/comptia-linux.jpg",
    featured: false,
    available: false,
    duration: "5 days",
  },
  {
    slug: "comptia-server",
    title: "CompTIA Server+",
    category: "CompTIA",
    price: 2295,
    shortDesc: "Server administration certification covering hardware and software.",
    description: `CompTIA Server+ is an internationally recognized certification that validates server hardware and software technologies. Covers server concepts, server architecture, storage, and security.`,
    image: "/images/courses/comptia-server.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-project",
    title: "CompTIA Project+",
    category: "CompTIA",
    price: 2295,
    shortDesc: "IT project management certification for technology professionals.",
    description: `CompTIA Project+ is ideal for IT professionals who need to manage smaller, less complex projects as part of their other job duties. Covers project management concepts, project life cycle, and communication.`,
    image: "/images/courses/comptia-project.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "comptia-it-fundamentals",
    title: "CompTIA ITF+",
    category: "CompTIA",
    price: null,
    shortDesc: "IT fundamentals certification for beginners entering the tech field.",
    description: `CompTIA IT Fundamentals (ITF+) is an introduction to basic IT knowledge and skills to help professionals decide if a career in IT is right for them or to develop a broader understanding of IT.`,
    image: "/images/courses/comptia-itf.jpg",
    featured: false,
    available: false,
    duration: "5 days",
  },

  // ── EC Council ────────────────────────────────────────────────────────────
  {
    slug: "ec-council-ceh",
    title: "EC Council CEH",
    category: "EC Council",
    price: 2595,
    shortDesc: "Certified Ethical Hacker — master offensive security techniques.",
    description: `Certified Ethical Hacker (CEH) is a highly sought-after certification for IT security professionals. Our bootcamp covers the latest hacking techniques, tools, and methodologies used by hackers and information security professionals to lawfully hack an organization.`,
    image: "/images/courses/ec-council-ceh.jpg",
    featured: true,
    available: true,
    duration: "5 days",
  },
  {
    slug: "ec-council-chfi-bootcamp",
    title: "EC Council CHFI",
    category: "EC Council",
    price: 2595,
    shortDesc: "Computer Hacking Forensic Investigator certification.",
    description: `The EC-Council CHFI program gives participants the necessary skills to identify an intruder's footprints and to properly gather the necessary evidence to prosecute in the court of law. Covers forensic investigation techniques and tools.`,
    image: "/images/courses/ec-council-chfi.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "ec-council-cnd",
    title: "EC Council CND",
    category: "EC Council",
    price: 2495,
    shortDesc: "Certified Network Defender for network security administrators.",
    description: `EC-Council Certified Network Defender (CND) is a vendor-neutral network security certification for network administrators. Covers network defense strategies, packet analysis, and incident response.`,
    image: "/images/courses/ec-council-cnd.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "ec-council-cciso",
    title: "EC Council CCISO",
    category: "EC Council",
    price: 2995,
    shortDesc: "Certified Chief Information Security Officer — executive cybersecurity leadership.",
    description: `The EC-Council CCISO certification is designed for senior information security professionals aspiring to C-level roles. Covers information security management, governance, risk, and compliance at the executive level.`,
    image: "/images/courses/ec-council-cciso.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },

  // ── ISC2 ─────────────────────────────────────────────────────────────────
  {
    slug: "-isc-cissp",
    title: "(ISC)² CISSP",
    category: "ISC2",
    price: 2995,
    shortDesc: "Gold standard security certification for experienced professionals.",
    description: `Certified Information Systems Security Professional (CISSP) is the world's premier cybersecurity certification. Our bootcamp covers all eight CISSP domains including security and risk management, asset security, and software development security.`,
    image: "/images/courses/isc2-cissp.jpg",
    featured: true,
    available: true,
    duration: "5 days",
  },
  {
    slug: "isc2-cc",
    title: "ISC2 CC",
    category: "ISC2",
    price: 1995,
    shortDesc: "Certified in Cybersecurity — entry-level ISC2 certification.",
    description: `ISC2 Certified in Cybersecurity (CC) is an entry-level certification demonstrating foundational cybersecurity knowledge. Ideal for those new to the field or transitioning from another career.`,
    image: "/images/courses/isc2-cc.jpg",
    featured: false,
    available: true,
    duration: "3 days",
  },
  {
    slug: "isc2-ccsp",
    title: "ISC2 CCSP",
    category: "ISC2",
    price: 2795,
    shortDesc: "Certified Cloud Security Professional for cloud security expertise.",
    description: `ISC2 Certified Cloud Security Professional (CCSP) demonstrates deep knowledge and competency in cloud security design, implementation, architecture, operations, controls, and compliance.`,
    image: "/images/courses/isc2-ccsp.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "isc2-cgrc",
    title: "ISC2 CGRC",
    category: "ISC2",
    price: 2595,
    shortDesc: "Certified in Governance, Risk and Compliance.",
    description: `ISC2 CGRC (formerly CAP) validates the ability to authorize and maintain information systems within the RMF. Covers risk management, authorization, and continuous monitoring.`,
    image: "/images/courses/isc2-cgrc.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "isc2-sscp",
    title: "ISC2 SSCP",
    category: "ISC2",
    price: 2295,
    shortDesc: "Systems Security Certified Practitioner for IT security administrators.",
    description: `ISC2 SSCP is ideal for IT administrators, managers, directors, and network security professionals. Covers access controls, security operations, risk identification, and incident response.`,
    image: "/images/courses/isc2-sscp.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },

  // ── ISACA ─────────────────────────────────────────────────────────────────
  {
    slug: "isaca-cism",
    title: "ISACA CISM",
    category: "ISACA",
    price: 2795,
    shortDesc: "Certified Information Security Manager for security management professionals.",
    description: `ISACA CISM is designed for individuals who design, build, and manage enterprise information security programs. Covers information security governance, risk management, and incident management.`,
    image: "/images/courses/isaca-cism.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "isaca-cisa",
    title: "ISACA CISA",
    category: "ISACA",
    price: 2795,
    shortDesc: "Certified Information Systems Auditor for IS audit professionals.",
    description: `ISACA CISA is a globally recognized certification in IS audit control, assurance, and security. Covers information system auditing, governance, acquisition, development, and operations.`,
    image: "/images/courses/isaca-cisa.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },

  // ── PMI ───────────────────────────────────────────────────────────────────
  {
    slug: "pmi-pmp-bootcamp",
    title: "PMI PMP",
    category: "PMI",
    price: 2995,
    shortDesc: "Project Management Professional — the global standard in project management.",
    description: `Project Management Professional (PMP) is the world's leading project management certification. Our bootcamp covers predictive, agile, and hybrid approaches to leading projects, ensuring exam readiness and real-world applicability.`,
    image: "/images/courses/pmi-pmp.jpg",
    featured: true,
    available: true,
    duration: "5 days",
  },

  // ── Cisco ─────────────────────────────────────────────────────────────────
  {
    slug: "cisco-ccna-bootcamp",
    title: "CISCO CCNA",
    category: "Cisco",
    price: 3495,
    shortDesc: "Cisco Certified Network Associate — foundational Cisco networking.",
    description: `Cisco Certified Network Associate (CCNA) validates your ability to install, configure, operate, and troubleshoot medium-size routed and switched networks. Our bootcamp provides comprehensive preparation for the 200-301 exam.`,
    image: "/images/courses/cisco-ccna.jpg",
    featured: false,
    available: true,
    duration: "5 days",
  },
  {
    slug: "cisco-ccnp",
    title: "CISCO CCNP",
    category: "Cisco",
    price: null,
    shortDesc: "Cisco Certified Network Professional — advanced Cisco networking.",
    description: `CCNP Enterprise certification validates your ability to plan, implement, verify, and troubleshoot enterprise networking solutions. Covers advanced routing and switching, SD-WAN, and network assurance.`,
    image: "/images/courses/cisco-ccnp.jpg",
    featured: false,
    available: false,
    duration: "5 days",
  },

  // ── AWS ───────────────────────────────────────────────────────────────────
  {
    slug: "aws",
    title: "AWS Architecture",
    category: "AWS",
    price: null,
    shortDesc: "AWS cloud architecture design and best practices certification prep.",
    description: `This course covers AWS cloud architecture fundamentals, including designing resilient, high-performing, secure, and cost-optimized architectures. Preparation for AWS Solutions Architect certification.`,
    image: "/images/courses/aws.jpg",
    featured: false,
    available: false,
    duration: "5 days",
  },
];

export const categories: Category[] = [
  "CompTIA",
  "EC Council",
  "ISC2",
  "ISACA",
  "PMI",
  "Cisco",
  "AWS",
  "Azure",
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getCoursesByCategory(category: Category): Course[] {
  return courses.filter((c) => c.category === category);
}

export function getFeaturedCourses(): Course[] {
  return courses.filter((c) => c.featured);
}
