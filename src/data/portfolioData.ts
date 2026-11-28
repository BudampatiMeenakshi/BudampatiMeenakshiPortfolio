import { Project, SkillCategory, Education, Certification, Achievement } from '../types';

export const personalInfo = {
  name: 'Meenakshi Budampati',
  preferredName: 'Meenakshi',
  title: 'Computer Science Undergraduate & AI Specialist',
  tagline: 'Building Intelligent Solutions & Digital Experiences.',
  roles: [
    'Software Engineer',
    'Full Stack Developer',
    'AI/ML Enthusiast',
    'Creative Technologist'
  ],
  bio: 'Motivated Computer Science undergraduate specializing in AI for Computational Intelligence at KL University. Proficient in full-stack architecture with Next.js & NestJS, deep learning with CNNs & OpenCV, and resilient data systems with PostgreSQL & Prisma. Adept at collaborative leadership and translating complex real-world requirements into clean, scalable applications.',
  email: '2300030880cseh1@gmail.com',
  phone: '+91 7382795008',
  location: 'Guntur, Andhra Pradesh, India',
  university: 'KL University (Koneru Lakshmaiah Education Foundation)',
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence & Computational Intelligence',
  cgpa: '9.19',
  graduationYear: '2027',
  github: 'https://github.com/BudampatiMeenakshi',
  linkedin: 'https://www.linkedin.com/in/budampati-meenakshi-25555631b',
  status: 'Open for Software Engineering Roles & Internships',
  avatar: '/meenakshi.jpg',
  resumeUrl: '/resume.png',
  languages: [
    { language: 'English', proficiency: 'Proficient' },
    { language: 'Telugu', proficiency: 'Native' },
    { language: 'Hindi', proficiency: 'Proficient' }
  ],
  interests: [
    'Photography & Video Editing',
    'Learning New Technologies',
    'Travelling & Creative Exploration'
  ]
};

export const stats = [
  { label: 'Cumulative CGPA', value: '9.19', detail: 'Consistent top academic performance' },
  { label: 'Hospital Desks Built', value: '8 Desks', detail: 'Full-stack OPMS enterprise architecture' },
  { label: 'Industry Certifications', value: '4 Verified', detail: 'AWS, MongoDB, Wipro, Data Foundations' },
  { label: 'Tech Stack Breadth', value: '18+ Tools', detail: 'Modern Frontend, Backend, AI & DevOps' }
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming',
    description: 'Core logic, object-oriented paradigms, and computational problem solving.',
    icon: 'Code2',
    skills: [
      { name: 'C', level: 'Proficient', tag: 'Memory & Algorithms' },
      { name: 'Java', level: 'Proficient', tag: 'OOP, Collections & Spring/Enterprise' },
      { name: 'Python', level: 'Proficient', tag: 'Data Structures & AI Scripting' }
    ]
  },
  {
    name: 'Frontend',
    description: 'Crafting responsive, high-performance, and delightful digital user interfaces.',
    icon: 'Layout',
    skills: [
      { name: 'React.js', level: 'Advanced', tag: 'Hooks, State & Component Architecture' },
      { name: 'Next.js', level: 'Advanced', tag: 'App Router, SSR & API Routes' },
      { name: 'JavaScript (ES6+)', level: 'Advanced', tag: 'Async/Await, DOM & Modern Syntax' },
      { name: 'HTML5', level: 'Advanced', tag: 'Semantic Layout & Accessibility' },
      { name: 'CSS3 / Tailwind', level: 'Advanced', tag: 'Responsive Design & Glassmorphism' }
    ]
  },
  {
    name: 'Backend',
    description: 'Scalable service logic, microservices, and high-throughput APIs.',
    icon: 'Server',
    skills: [
      { name: 'Node.js', level: 'Proficient', tag: 'Event-driven Runtime & Async I/O' },
      { name: 'NestJS', level: 'Proficient', tag: 'Modular Architecture & Dependency Injection' },
      { name: 'REST APIs', level: 'Advanced', tag: 'Clean API Contracts & Auth Workflows' }
    ]
  },
  {
    name: 'Database',
    description: 'Relational data modeling, ACID transactions, and high-speed in-memory caching.',
    icon: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 'Advanced', tag: 'Complex Queries & Relations' },
      { name: 'MongoDB', level: 'Proficient', tag: 'Document Models & Aggregation' },
      { name: 'MySQL', level: 'Proficient', tag: 'RDBMS & Indexing' },
      { name: 'Redis', level: 'Practicing', tag: 'Caching & Session Store' },
      { name: 'SQL', level: 'Advanced', tag: 'Joins, Aggregations & Optimizations' }
    ]
  },
  {
    name: 'AI / ML',
    description: 'Deep learning models, computational intelligence, and computer vision pipelines.',
    icon: 'Cpu',
    skills: [
      { name: 'Artificial Intelligence', level: 'Proficient', tag: 'Search & Heuristics' },
      { name: 'Machine Learning', level: 'Proficient', tag: 'Feature Engineering & Evaluation' },
      { name: 'OpenCV', level: 'Proficient', tag: 'Image Preprocessing & Color Spaces' },
      { name: 'Data Analysis', level: 'Proficient', tag: 'Pandas, NumPy & Insight Modeling' }
    ]
  },
  {
    name: 'Tools & DevOps',
    description: 'Continuous integration, containerized deployments, and developer tooling.',
    icon: 'Wrench',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', tag: 'Branching, PRs & Collaboration' },
      { name: 'Docker', level: 'Proficient', tag: 'Containerization & Environments' },
      { name: 'GitHub Actions', level: 'Proficient', tag: 'Automated CI/CD Pipelines' },
      { name: 'Postman', level: 'Advanced', tag: 'API Testing & Documentation' },
      { name: 'Prisma ORM', level: 'Advanced', tag: 'Type-safe Schema & Migrations' }
    ]
  },
  {
    name: 'Creative & Leadership',
    description: 'Design sensibilities, user empathy, and effective technical team management.',
    icon: 'Sparkles',
    skills: [
      { name: 'Adobe Photoshop', level: 'Proficient', tag: 'Visual Assets & Retouching' },
      { name: 'Figma', level: 'Proficient', tag: 'UI Wireframing & Prototyping' },
      { name: 'Canva', level: 'Advanced', tag: 'Visual Presentations & Branding' },
      { name: 'Team Leadership', level: 'Advanced', tag: 'Event Organization & Mentorship' },
      { name: 'Project Management', level: 'Advanced', tag: 'Milestone Tracking & Agile Collab' }
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'opms',
    title: 'Outpatient Management System (OPMS)',
    subtitle: 'Enterprise Full Stack Healthcare Management Platform',
    category: 'Full Stack',
    featured: true,
    technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma ORM', 'REST APIs', 'Tailwind CSS', 'TypeScript'],
    description: 'A comprehensive, end-to-end hospital management system built to digitize and synchronize outpatient registration, patient queues, clinical consultations, laboratory orders, radiology diagnostics, and automated billing.',
    highlights: [
      'Engineered responsive, role-based dashboards across 8 hospital desks (Registration, Triage, OPD Doctors, Diagnostics/Lab, Radiology, Pharmacy, Billing Cashier, Super Admin).',
      'Architected patient Unique Health Identification (UHID) generation and smart real-time token queues to minimize waiting times and avoid scheduling conflicts.',
      'Designed modular RESTful endpoints with NestJS and Prisma ORM on PostgreSQL, enforcing strict clinical data integrity and ACID transactions.',
      'Implemented automated diagnostic order flows directly linked to laboratory test results and integrated pharmacy billing generation.'
    ],
    metrics: [
      { label: 'Hospital Desks', value: '8 Desks' },
      { label: 'Patient Workflows', value: '100% Digitized' },
      { label: 'Data Integrity', value: 'ACID Compliant' },
      { label: 'Security', value: 'RBAC Protected' }
    ],
    githubUrl: 'https://github.com/BudampatiMeenakshi/Outpatient-Management-System-OPMS',
    liveUrl: '#',
    architectureDetails: 'Frontend: Next.js App Router with TypeScript & Tailwind CSS. Backend: NestJS modular service architecture with Guards & DTO validation. Database: PostgreSQL via Prisma ORM with relational foreign key cascades.',
    iconName: 'Hospital'
  },
  {
    id: 'ai-colorization',
    title: 'AI-Based Image Colorization',
    subtitle: 'Deep Learning & Computer Vision Grayscale-to-Color Prediction',
    category: 'AI / Machine Learning',
    featured: false,
    technologies: ['Python', 'TensorFlow', 'Convolutional Neural Networks (CNN)', 'OpenCV', 'NumPy'],
    description: 'A deep-learning-driven computer vision application that reconstructs realistic color in monochrome and vintage black-and-white photographs by learning structural and contextual chromatic distributions.',
    highlights: [
      'Trained a Convolutional Neural Network (CNN) architecture to predict chromatic channels (a* and b*) given the luminance channel (L*) in CIELAB color space.',
      'Leveraged OpenCV for robust image normalization, resizing, color space conversions, and artifact suppression.',
      'Formulated an effective loss metric balancing perceptual sharpness and vivid natural coloration over historical and portrait imagery.',
      'Interactive pipeline capable of processing grayscale input images and rendering high-resolution colorized counterparts in real-time.'
    ],
    metrics: [
      { label: 'Color Space', value: 'CIELAB (L*a*b*)' },
      { label: 'Model Type', value: 'Deep CNN Autoencoder' },
      { label: 'Vision Library', value: 'OpenCV & NumPy' },
      { label: 'Inference', value: 'Sub-second' }
    ],
    githubUrl: 'https://github.com/BudampatiMeenakshi/AI-Image-Colorization',
    liveUrl: '#',
    architectureDetails: 'Transforms RGB to LAB space, extracts the L (lightness) channel as feature input, feeds through convolutional encoder-decoder layers, predicts a & b chrominance channels, and reconstructs vivid RGB color.',
    iconName: 'Palette'
  }
];

export const opmsDesks = [
  {
    id: 'registration',
    title: '1. Patient Registration Desk',
    role: 'Frontdesk Receptionist',
    icon: 'UserPlus',
    description: 'Captures demographic data, generates lifelong UHID, and issues digital appointment passes.',
    features: ['UHID Generation', 'Aadhaar / Phone verification', 'Visit categorization (New / Follow-up)']
  },
  {
    id: 'triage',
    title: '2. Triage & Token Queue',
    role: 'Nursing Staff',
    icon: 'Activity',
    description: 'Records preliminary vitals (BP, Pulse, SpO2, Temp) and queues patient to appropriate OPD specialty.',
    features: ['Vitals logging', 'Automated token display', 'Priority routing for emergency cases']
  },
  {
    id: 'consultation',
    title: '3. Doctor Consultation OPD',
    role: 'Attending Physician',
    icon: 'Stethoscope',
    description: 'Clinical examination screen with digital prescription, differential diagnosis, and diagnostic orders.',
    features: ['EHR History view', 'ICD-10 diagnostic tagging', 'Digital e-Prescription writer']
  },
  {
    id: 'laboratory',
    title: '4. Diagnostic Pathology Lab',
    role: 'Lab Technician',
    icon: 'FlaskConical',
    description: 'Receives test orders, captures sample barcodes, and enters quantitative lab values.',
    features: ['Barcode tracking', 'Reference range validation', 'Direct doctor report sync']
  },
  {
    id: 'radiology',
    title: '5. Radiology & Imaging',
    role: 'Radiologist',
    icon: 'Scan',
    description: 'Manages X-ray, Ultrasound, and CT appointments with DICOM/imaging report attachment.',
    features: ['Slot scheduling', 'Report attachment', 'Status flags (Pending, Done, Reviewed)']
  },
  {
    id: 'pharmacy',
    title: '6. Pharmacy & Dispensing',
    role: 'Pharmacist',
    icon: 'Pill',
    description: 'Reads verified digital prescriptions, checks inventory stock, and dispenses medication batches.',
    features: ['Batch expiration checks', 'Dosage verification', 'Inventory deduction']
  },
  {
    id: 'billing',
    title: '7. Billing & Cashier Desk',
    role: 'Finance Officer',
    icon: 'Receipt',
    description: 'Aggregates consultation charges, lab tests, and pharmacy bills into an itemized invoice.',
    features: ['Itemized invoicing', 'Multi-mode payment (UPI/Card/Cash)', 'Insurance claims support']
  },
  {
    id: 'admin',
    title: '8. Hospital Admin & Analytics',
    role: 'Medical Director',
    icon: 'BarChart3',
    description: 'High-level real-time analytics on patient footfalls, desk turnaround time, and revenue streams.',
    features: ['Wait-time heatmaps', 'Revenue reconciliation', 'Role-based access management']
  }
];

export const educationList: Education[] = [
  {
    institution: 'KL University (Koneru Lakshmaiah Education Foundation)',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering with Specialization in AI & Computational Intelligence',
    score: '9.19',
    scoreType: 'CGPA (Current)',
    period: '2023 – 2027',
    location: 'Vijayawada, Andhra Pradesh',
    highlights: [
      'Maintaining an outstanding 9.19 CGPA in rigorous Computer Science and AI curriculum.',
      'Deep study in Data Structures & Algorithms, Database Systems, Object-Oriented Software Engineering, and AI.',
      'Active participant in technical symposiums, hackathons, and departmental leadership initiatives.'
    ],
    badge: 'Dean’s Honor Roll / High Distinction'
  },
  {
    institution: 'Bhashyam Medex Junior College',
    degree: 'Intermediate (BIPC - Board of Intermediate Education)',
    score: '7.7',
    scoreType: 'CGPA',
    period: '2020 – 2022',
    location: 'Guntur, Andhra Pradesh',
    highlights: [
      'Built rigorous foundations in analytical thinking, scientific methodology, and problem-solving.',
      'Active participant in academic competitions and team study groups.'
    ]
  },
  {
    institution: 'Sri Venkateswara Bala Kuteer',
    degree: 'Board of Secondary Education (Class X)',
    score: '9.5',
    scoreType: 'CGPA',
    period: '2019 – 2020',
    location: 'Guntur, Andhra Pradesh',
    highlights: [
      'Graduated with stellar 9.5 CGPA with distinctions in Mathematics, Science, and English.',
      'Recognized for academic diligence, creative arts, and school event leadership.'
    ],
    badge: 'Top Honors'
  }
];

export const certifications: Certification[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Verified Credential',
    verificationUrl: 'https://aws.amazon.com/verification',
    skillsLearned: ['Cloud Architecture', 'AWS IAM & Security', 'EC2 & S3 Services', 'Cloud Economics', 'Well-Architected Framework'],
    badgeColor: 'border-amber-500/40 bg-amber-500/10 text-amber-600',
    icon: 'Cloud'
  },
  {
    id: 'mongo-dev',
    title: 'MongoDB Associate Developer',
    issuer: 'MongoDB University',
    date: 'Verified Credential',
    verificationUrl: 'https://learn.mongodb.com/',
    skillsLearned: ['Document Data Modeling', 'Aggregation Framework', 'CRUD Operations', 'Indexing & Optimization', 'Node.js Driver'],
    badgeColor: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600',
    icon: 'Database'
  },
  {
    id: 'wipro-talentnext',
    title: 'Wipro TalentNext Java Full Stack',
    issuer: 'Wipro Technologies',
    date: 'Verified Credential',
    verificationUrl: 'https://www.wipro.com/',
    skillsLearned: ['Core Java (OOP, Multithreading)', 'RDBMS & JDBC', 'RESTful Web Services', 'Web Fundamentals', 'Unit Testing'],
    badgeColor: 'border-orange-500/40 bg-orange-500/10 text-orange-600',
    icon: 'Code'
  },
  {
    id: 'data-foundations',
    title: 'Certified Implementation Specialist – Data Foundations',
    issuer: 'Data Foundations Academy',
    date: 'Verified Credential',
    verificationUrl: '#',
    skillsLearned: ['Data Governance & Quality', 'Relational Schema Design', 'ETL Pipelines', 'Enterprise Data Modeling', 'Data Compliance'],
    badgeColor: 'border-teal-500/40 bg-teal-500/10 text-teal-600',
    icon: 'ShieldCheck'
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Technical Event Coordinator & Student Community Lead',
    role: 'Lead Coordinator',
    organization: 'KL University Technical Community',
    date: '2023 – Present',
    category: 'Leadership',
    description: 'Led technical event initiatives, peer coding workshops, and knowledge-sharing sessions that significantly boosted student engagement and practical hands-on software development skills.',
    tags: ['Team Leadership', 'Event Management', 'Public Speaking', 'Community Building']
  },
  {
    id: '2',
    title: 'Hospital System Architecture & Delivery Lead (OPMS)',
    role: 'Lead Full Stack Architect',
    organization: 'Academic Capstone & Development',
    date: '2024',
    category: 'Technical',
    description: 'Conceived and delivered the 8-desk Outpatient Management System architecture, connecting patient registration, token queues, clinical consultation, pathology, and billing into one synchronized platform.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'System Design']
  },
  {
    id: '3',
    title: 'AI Computer Vision Innovation Project',
    role: 'AI / Deep Learning Researcher',
    organization: 'Computational Intelligence Lab',
    date: '2024',
    category: 'Academic',
    description: 'Engineered an automatic image colorization network combining CNNs and OpenCV in LAB color space to revitalize vintage and historical photographs with natural chromatic prediction.',
    tags: ['TensorFlow', 'OpenCV', 'CNN', 'Deep Learning', 'Computer Vision']
  },
  {
    id: '4',
    title: 'Academic Distinction - Top Percentile (CGPA 9.19)',
    role: 'Merit Scholar',
    organization: 'KL University',
    date: '2023 – Present',
    category: 'Academic',
    description: 'Recognized consistently across semesters for academic excellence in computer science, mathematical foundations, and artificial intelligence.',
    tags: ['Academic Excellence', 'Algorithms', 'Computer Science']
  }
];
