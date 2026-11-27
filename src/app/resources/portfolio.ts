export const siteUrl = 'https://sandybudiwirawan.tech';

export const profile = {
  name: 'Rizki Gymnastiar',
  givenName: 'Rizki',
  familyName: 'Gymnastiar',
  role: 'IT Support',
  location: 'Bogor, Indonesia',
  email: 'mailto:rizkygym1904@gmail.com',
  phone: '+6281282219291',
  image: '/images/profile/rizki-gymnastiar.jpeg',
  linkedin: 'https://www.linkedin.com/in/rizki-gymnastiar',
  summary: 'IT Support professional at Bank Rakyat Indonesia with experience supporting ATM, CRM, EDC, branch IT equipment, user access, and network operations. A Computer Science graduate with skills in troubleshooting, data analysis, programming, and design.',
};

export const coreExpertise = ['IT Support', 'ATM & EDC Operations', 'Network Troubleshooting', 'IT Asset Management', 'Data & Web Applications'];

export const engineeringDomains = [
  {
    id: 'atm-crm',
    label: 'ATM & CRM',
    description: 'Maintenance, monitoring, and troubleshooting for reliable banking services.',
    technologies: ['Maintenance', 'Monitoring', 'Troubleshooting'],
    projects: ['117 ATM/CRM devices', '99.49% ATM availability', '98.08% CRM availability'],
  },
  {
    id: 'edc',
    label: 'EDC Operations',
    description: 'Monthly field monitoring and service issue analysis across merchant and branch devices.',
    technologies: ['EDC Merchant', 'EDC BRILink', 'EDC Chain', 'EDC UKO'],
    projects: ['40 locations monitored monthly', 'Service reliability monitoring'],
  },
  {
    id: 'branch-it',
    label: 'Branch IT',
    description: 'Device support and user access management across operational units.',
    technologies: ['Hardware', 'Software', 'User Access'],
    projects: ['21 work units supported', 'User ID administration'],
  },
  {
    id: 'network',
    label: 'Network & Connectivity',
    description: 'Customer Wi-Fi installation and troubleshooting of connectivity issues.',
    technologies: ['Fiber Optic', 'ONT', 'Router', 'Access Point'],
    projects: ['Customer network installation', 'SLA-based troubleshooting'],
  },
  {
    id: 'web',
    label: 'Web & Data',
    description: 'Web survey development, data organization, analysis, and digital design.',
    technologies: ['JavaScript', 'PHP', 'SQL', 'Laravel', 'Figma'],
    projects: ['QR-based customer satisfaction survey', 'Structured loan arrears data'],
  },
] as const;

export const experiences = [
  {
    company: 'PT Bank Rakyat Indonesia Tbk',
    logo: '/images/experience/logos/bri.png',
    role: 'IT Support',
    period: 'March 2025 — Present',
    description: 'Supporting IT operations and service availability across ATM/CRM, EDC, and branch devices in Depok.',
    highlights: [
      'Manage maintenance, monitoring, and troubleshooting for 117 ATM/CRM devices, maintaining availability of 99.49% for ATMs and 98.08% for CRMs.',
      'Handle device relocations, vandalism incidents, network and electrical issues, and operational quality standards.',
      'Designed and manage a Linktree for BO Depok Retail and Micro, including an organized and accessible loan arrears data solution.',
      'Visit and monitor 40 EDC Merchant, BRILink, Chain, and UKO locations each month; maintain reliability at 96.00%, 97.00%, 96.68%, and 95.70% respectively.',
      'Maintain IT equipment across 21 work units and administer employee user IDs with role-appropriate access.',
      'Conduct two surprise cash-count inspections at the Cash Processing Center each month.',
    ],
    technologies: ['IT Support', 'Troubleshooting', 'ATM/CRM', 'EDC', 'Network', 'User Access'],
    projects: [],
  },
  {
    company: 'Aznet',
    role: 'Network Technician',
    period: 'November 2023 — February 2024',
    description: 'Installed and supported customer Wi-Fi networks, from fiber cabling through modem and router activation.',
    highlights: [
      'Installed customer Wi-Fi, including fiber-optic cabling, cable routing, fiber splicing, and network equipment setup; target of 20 installations per month.',
      'Configured and activated modems, ONTs, routers, and access points.',
      'Troubleshot connectivity loss, weak signal, and customer equipment issues in line with service-level targets.',
    ],
    technologies: ['Fiber Optic', 'Wi-Fi', 'ONT', 'Router', 'Access Point', 'Troubleshooting'],
    projects: [],
  },
  {
    company: 'PT Prima Karya Sarana Sejahtera',
    role: 'IT Support',
    period: 'July 2023 — October 2023',
    description: 'Built a QR-code-accessible customer satisfaction survey website and designed its user experience.',
    highlights: [
      'Designed and developed a web-based customer satisfaction survey using QR codes for access.',
      'Designed the survey interface and user experience in Figma.',
      'Implemented survey features and response-data management, then verified the application against user needs.',
    ],
    technologies: ['JavaScript', 'PHP', 'SQL', 'Laravel', 'HTML/CSS', 'Figma'],
    projects: [{ label: 'Customer Satisfaction Survey', href: '/work/customer-satisfaction-survey' }],
  },
] as const;

export const skillGroups = [
  { title: 'Hard skills', items: ['JavaScript', 'PHP', 'SQL', 'HTML/CSS', 'Laravel', 'Microsoft Excel'] },
  { title: 'Design & content', items: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'CapCut'] },
  { title: 'Soft skills', items: ['Leadership', 'Teamwork', 'Time Management', 'Analytical Thinking', 'Problem Solving'] },
  { title: 'Languages', items: ['Indonesian', 'English'] },
] as const;

export const education = {
  institution: 'Pakuan University',
  degree: 'Bachelor of Computer Science',
  period: 'August 2020 — February 2025',
  gpa: '3.63 / 4.00',
  focus: ['Computer Science'],
  thesis: 'Using the Haversine Formula to Determine the Nearest Delivery Distance for Retreaded Rubber',
};

export const organization = {
  name: 'Football & Futsal MSMEs',
  role: 'Publication, Documentation & Creative Decoration Division',
  period: 'May 2022 — November 2023',
  description: 'Designed digital posters, social media content, and banners; managed organizational social content; and photographed, recorded, and edited event media.',
};

export const personSchema = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: profile.name,
  givenName: profile.givenName,
  familyName: profile.familyName,
  url: siteUrl,
  image: `${siteUrl}${profile.image}`,
  jobTitle: profile.role,
  description: profile.summary,
  email: profile.email.replace('mailto:', ''),
  telephone: profile.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bogor',
    addressCountry: 'ID',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: education.institution,
  },
  knowsAbout: [...coreExpertise, 'JavaScript', 'PHP', 'SQL', 'Laravel', 'Microsoft Excel', 'Adobe Photoshop', 'Network Troubleshooting'],
  sameAs: [profile.linkedin],
};
