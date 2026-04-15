export const personalInfo = {
  name: 'Liam Martin Pinson',
  firstName: 'Liam',
  titles: [
    'Software Engineer',
    'DevOps Specialist',
    'Cloud Infrastructure Expert',
    'Full Stack Developer',
    'Backend Engineer',
    'Machine Learning Engineer',
    'GenAI Engineer',
    'Python Engineer',
    'Application Developer'
  ],
  bio: 'I build robust, scalable systems and craft seamless developer and end-user experiences. Passionate about cloud-native architecture, CI/CD automation, AI/ML integrations, and transforming complex infrastructure challenges into elegant, efficient solutions.',
  email: 'liammartinpinson@gmail.com',
  location: 'CA, United States',
  website: 'www.liammartinpinson.com',
  social: {
    github: 'https://github.com/liam-pinson',
    gitlab: 'https://gitlab.com/liammartinpinson',
    linkedin: 'https://www.linkedin.com/in/liam-pinson-b929781b9/',
  },
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string
  highlights: string[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'AG Jeans',
    role: 'Oracle Cloud (OCI) Integration Engineer',
    period: 'March 2025 — Present',
    location: 'South Gate, California, United States',
    description: 'Designed and implemented end-to-end integration workflows between PolyPM, Oracle JDE, and MS SQL Server using Python on Oracle Cloud Infrastructure, ensuring automated data synchronization for supply chain operations.',
    highlights: [
      'Architected and deployed Python backend services replacing 20+ legacy integration pipelines, improving system reliability, reducing operational overhead, and enabling independent service scaling',
      'Built and operated automated CI/CD pipelines (GitLab, OCI) for production backend services, enabling zero-downtime deployments and taking full operational ownership including incident response',
      'Containerized Python backend microservices with Docker and led architecture planning for migration to Kubernetes (OKE), designing for horizontal scalability and service isolation',
      'Designed and operated distributed data synchronization services using REST APIs and integration middleware, with structured logging, monitoring, and reliability-focused service workflows across enterprise backend systems',
      'Managed cloud-native backend workloads on OCI including VM provisioning, scheduled automation, and service lifecycle management in production environments'
    ],
    technologies: ['Python', 'Docker','Oracle Kubernetes Engine (OKE)', 'Oracle Cloud Infrastructure (OCI)', 'OCI DevOps', 'Oracle RDBMS', 'MS SQL', 'SQL Developer'],
  },
  {
    id: 'exp-2',
    company: 'Yamaha Motor Corporation, USA',
    role: 'Application Developer Intern — SAP Transportation Management',
    period: 'June 2024 - August 2024',
    location: 'Cypress, CA, United States',
    description: 'Led infrastructure modernization initiatives and managed cloud platforms for high-traffic applications.',
    highlights: [
      'Integrated a visibility provider into SAP ECC and SAP TM to monitor outbound truck freight via RESTful API through SAP BTP.',
      'Developed RESTful APIs exposed via BTP-IS as middleware to process shipment tracking events from visibility providers back to SAP ECC, storing data in custom tables consumed by the Dealer Portal Webdynpro application.',
      'Created 100+ LeanIX interface diagrams documenting all application relationships within S/4HANA and mapping current (SAP ERP) to future (SAP S/4HANA) outbound/inbound shipment processes.'
    ],
    technologies: ['SAP ECC/TM/BTP', 'LeanIX', 'REST API', 'SAP ABAP', 'SQL'],
  },
]

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  technologies: string[]
  status: 'active' | 'completed' | 'in-progress'
  link?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'Spotify Hit Predictor',
    description: 'An ML-powered web application that predicts whether a Spotify track has the potential to be a hit — using audio feature extraction, deep learning, and AI-generated producer insights.',
    longDescription: 'Spotify Hit Predictor is a full-stack machine learning web application that predicts whether a Spotify track has the potential to become a hit by analyzing its audio characteristics. Built with Next.js and Tailwind CSS on the frontend and FastAPI on the backend, the application integrates the Spotify API to search and retrieve track metadata, uses spotDL to download audio files, and leverages Librosa to extract over 20 acoustic features including tempo, energy, spectral centroid, and MFCCs. A trained PyTorch neural network processes these features to generate a hit probability score, while Google Gemini AI produces natural language producer insights explaining the prediction. The entire system is containerized with Docker and deployed to Google Kubernetes Engine (GKE) on Google Cloud Platform via a GitLab/GitHub CI/CD pipeline, demonstrating proficiency in full-stack development, deep learning, audio signal processing, cloud infrastructure, and DevOps practices.',
    technologies: ['PyTorch,', 'Google Gemini AI,', 'FastAPI,', 'Docker,', 'Google Kubernetes Engine,', 'Google Cloud Platform,', 'Next.js,', 'REST API,', 'Tailwind CSS,', 'GitLab'],
    status: 'active',
    link: 'http://34.173.196.151/',
    github: 'https://github.com/liam-pinson/Predictify'
  },
  {
    id: 'proj-2',
    title: 'Stock Portfolio Agent',
    description: 'Full-stack, AI/ML web application that combines insights from market trends and news to produce actionable financial strategies.',
    longDescription: 'This project is a production-focused Stock Agentic AI platform that combines a React/Next.js monitoring dashboard with a polyglot backend built on Java/SpringBoot for API and portfolio services and Python/FastAPI plus Python/PyTorch for agent orchestration and machine learning. It uses an MCP-based multi-agent architecture where a Research Agent gathers market context, a Trading Agent generates and validates trade decisions, and a Summary Agent produces updates and performance insights. The intelligence layer integrates Gemini AI reasoning, RAG over pgvector for financial knowledge retrieval, and a Temporal Fusion Transformer model for short-term market forecasting, while execution flows through Alpaca API paper trading for safe end-to-end validation. The platform is containerized with Docker and deployed on GKE with CI/CD via Cloud Build and GitLab deployment pipelines, demonstrating strong skills in multi-agent AI systems, distributed backend development, ML time-series modeling, RAG integration, cloud-native DevOps, and financial application engineering.',
    technologies: ['PyTorch,', 'TypeScript,', 'Next.js', 'Tailwind CSS,', 'MCP,', 'RAG,', 'Docker,', 'GKE,' , 'GCP,' , 'GitLab'],
    status: 'in-progress'
  },
  {
    id: 'proj-3',
    title: 'Portfolio Website',
    description: 'This very website — a modern, responsive portfolio built with Next.js and deployed to GKE.',
    longDescription: 'A performant, SEO-optimized portfolio website showcasing professional experience and projects. Built with Next.js 14, TypeScript, and Tailwind CSS with smooth animations and dark mode support.',
    technologies: ['Next.js,', 'TypeScript,', 'Tailwind CSS,', 'Framer Motion,', 'Docker,', 'Google Kubernetes Engine,', 'Google Cloud Platform,', 'GitLab'],
    status: 'active',
  },
]

export interface SkillCategory {
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C/C++/C#'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'GraphQL', 'REST APIs', 'PostgreSQL', 'FastAPI', 'Flask'],
  },
  {
    name: 'DevOps & Cloud',
    skills: ['Docker', 'Kubernetes', 'Google Kubernetes Engine', 'Google Cloud Platform', 'Oracle Kubernetes Engine', 'OCI DevOps', 'Oracle Cloud Infrastructure'],
  },
  {
    name: 'Tools & Practices',
    skills: ['Git', 'CI/CD', 'GitHub', 'GitLab', 'Agile', 'MkDocs'],
  },
]
