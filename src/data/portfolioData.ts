import { Project, ExperienceItem, EducationItem, CloudNode } from '../types';
import avatarImg from '../assets/images/brian_avatar_1786428262889.jpg';
import heroBgImg from '../assets/images/cloud_hero_bg_1786428278453.jpg';

export const PERSONAL_INFO = {
  name: 'Brian Kipkoech',
  title: 'AWS Certified Cloud Practitioner | Backend Developer',
  tagline: 'Building High Availability, Secure & Scalable Cloud Infrastructure with Python & AWS',
  email: 'kipkoechb704@gmail.com',
  phone: '+254718009482',
  location: 'Nairobi, Kenya',
  linkedin: 'https://linkedin.com/in/brian-kipkoech-18b506351',
  github: 'https://github.com/kipkoechdev',
  credlyUrl: 'https://www.credly.com/badges/82b1f207-0d6a-405c-b2e9-a13d6345755a/public_url',
  avatarImage: avatarImg,
  heroBgImage: heroBgImg,
  summary: `Cloud computing focused backend developer with experience deploying web applications using AWS services and Django framework. AWS Certified Cloud Practitioner with knowledge in cloud infrastructure, monitoring, security controls, and scalable application deployment. Strong interest in high availability systems, automation, and infrastructure reliability.`,
  coreCompetencies: [
    'Cloud Infrastructure Support',
    'Performance Monitoring',
    'Team Collaboration',
    'System Troubleshooting',
    'Technical Documentation',
    'Problem Solving'
  ]
};

export const SKILL_CATEGORIES = [
  {
    id: 'aws',
    title: 'AWS Services',
    icon: 'Cloud',
    description: 'Cloud compute, storage, relational databases, security policies, and real-time monitoring',
    skills: ['AWS EC2', 'Amazon S3', 'Amazon RDS', 'AWS IAM', 'CloudWatch', 'Amazon VPC', 'AWS Load Balancing', 'Auto Scaling']
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Code',
    description: 'Robust server logic, RESTful API design, database schemas, and Python frameworks',
    skills: ['Python', 'Django Framework', 'REST API Development', 'MySQL Integration', 'HTML5 & CSS3', 'JavaScript', 'Bootstrap']
  },
  {
    id: 'devops',
    title: 'Infrastructure & DevOps',
    icon: 'Server',
    description: 'Linux server administration, deployment automation, monitoring, and version control',
    skills: ['Linux System Basics', 'Application Deployment', 'Git & GitHub', 'CI/CD Concepts', 'Infrastructure as Code (IaC)', 'System Monitoring']
  },
  {
    id: 'security',
    title: 'Cloud Security',
    icon: 'Shield',
    description: 'IAM least-privilege security policies, access controls, and shared responsibility frameworks',
    skills: ['Identity & Access Management (IAM)', 'IAM Access Policies', 'Data Encryption Basics', 'AWS Shared Responsibility Model']
  },
  {
    id: 'concepts',
    title: 'Cloud Concepts',
    icon: 'Cpu',
    description: 'Enterprise architecture patterns for zero-downtime, high throughput backend systems',
    skills: ['High Availability', 'Fault Tolerance', 'Cloud Deployment Models', 'Cloud System Architecture', 'Scalable Backend Design']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'cloud-web-deployment',
    title: 'Cloud-Based Django Web Application Deployment',
    shortDescription: 'Production-ready cloud architecture for Django web applications deployed on AWS EC2 with Amazon RDS (MySQL) and S3 bucket asset storage.',
    fullDescription: 'Architected and deployed a multi-tier web application backend on AWS infrastructure. The setup isolates database resources inside private subnets on Amazon RDS, serves static and user media via Amazon S3, and enforces strict IAM access policies with Amazon CloudWatch alarms monitoring instance health and CPU utilization.',
    awsServices: ['EC2', 'Amazon S3', 'Amazon RDS', 'AWS IAM', 'CloudWatch'],
    techStack: ['Python', 'Django', 'MySQL', 'Linux', 'Gunicorn/Nginx', 'AWS SDK'],
    highlights: [
      'Deployed Python/Django backend onto AWS EC2 Linux compute instances',
      'Configured Amazon S3 bucket policies for seamless static & media asset storage',
      'Integrated Amazon RDS (MySQL) relational database with automated backups',
      'Applied IAM policies with least-privilege permissions for cloud resources',
      'Configured CloudWatch dashboards and metric alarms for system health monitoring'
    ],
    architectureType: 'AWS VPC Multi-Tier Cloud Backend',
    githubUrl: 'https://github.com/kipkoechdev',
    credlyUrl: 'https://www.credly.com/badges/82b1f207-0d6a-405c-b2e9-a13d6345755a/public_url',
    featured: true
  },
  {
    id: 'high-availability-rest-api',
    title: 'High Availability Scalable REST API Engine',
    shortDescription: 'RESTful API services engineered with Python & Django featuring JSON payloads, token authentication, and AWS auto-scaling configurations.',
    fullDescription: 'Designed and built clean REST API endpoints for web application clients. Implemented structured database models, security middleware, error logging, and deployment pipelines optimized for high concurrency.',
    awsServices: ['EC2 Auto Scaling', 'Elastic Load Balancing', 'VPC', 'RDS'],
    techStack: ['Python', 'Django REST Framework', 'MySQL', 'Postman', 'Git'],
    highlights: [
      'Developed responsive RESTful API endpoints for external client consumption',
      'Structured relational MySQL schemas and database query optimizations',
      'Configured IAM security rules to restrict API access keys and database credentials',
      'Implemented error handling and CloudWatch server logs for fast debugging'
    ],
    architectureType: 'Load Balanced Auto-Scaling API Cluster',
    githubUrl: 'https://github.com/kipkoechdev',
    featured: true
  },
  {
    id: 'aws-iam-security-policy-manager',
    title: 'AWS IAM Cloud Security & Monitoring Pipeline',
    shortDescription: 'Role-based access management policies and CloudWatch logging infrastructure strictly aligned with AWS Shared Responsibility security standard.',
    fullDescription: 'Implemented fine-grained AWS Identity and Access Management (IAM) policy documents and group permissions. Configured custom CloudWatch metric filters and alarm notifications to alert system administrators of elevated CPU usage or unauthorized login attempts.',
    awsServices: ['AWS IAM', 'CloudWatch', 'Amazon S3', 'Amazon VPC'],
    techStack: ['AWS Management Console', 'AWS CLI', 'JSON Policies', 'Linux Shell'],
    highlights: [
      'Created custom IAM roles and access policy JSON files for developer teams',
      'Set up CloudWatch SNS alerts for server memory and performance thresholds',
      'Configured Amazon S3 bucket encryption and bucket policy access restrictions',
      'Validated AWS Shared Responsibility Model implementation across all layers'
    ],
    architectureType: 'Cloud Security & Compliance Infrastructure',
    githubUrl: 'https://github.com/kipkoechdev',
    credlyUrl: 'https://www.credly.com/badges/82b1f207-0d6a-405c-b2e9-a13d6345755a/public_url',
    featured: true
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'emobilis-mentor',
    role: 'Student Mentor',
    company: 'eMobilis Mobile Institute of Technology',
    period: '09/2024 – 12/2024',
    location: 'Nairobi, Kenya',
    bullets: [
      'Mentored students in backend development using Python and Django framework',
      'Guided deployment of full web applications onto AWS cloud platforms and Linux servers',
      'Conducted peer code reviews, debugging sessions, and database troubleshooting support'
    ]
  }
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'cooperative-university',
    degree: "Bachelor's Degree Program",
    institution: 'Co-operative University of Kenya',
    year: '2027 (Expected)',
    coursework: 'Cloud Computing Fundamentals, Computer Networks, Database Management Systems, Operating Systems, Software Engineering, Information Security Principles',
    keyGained: 'System architecture understanding, networking concepts, database design, and secure software development practices'
  },
  {
    id: 'ajira-digital',
    degree: 'Ajira Digital Cloud Computing Program',
    institution: 'Ajira Digital / AWS Academy',
    year: '2025',
    topicsCovered: 'AWS cloud architecture, compute and storage services, cloud deployment models, monitoring and logging tools, identity and access management',
    practicalTraining: 'Hands-on labs using AWS EC2, S3, RDS, IAM, and CloudWatch for cloud application deployment and monitoring'
  },
  {
    id: 'emobilis-fullstack',
    degree: 'Full Stack Web Development',
    institution: 'eMobilis Mobile Institute of Technology',
    year: '2024',
    topicsCovered: 'Backend development using Python and Django, REST API development, relational database integration, frontend development fundamentals',
    practicalTraining: 'Built scalable web applications and deployed backend services connected to databases and cloud storage'
  }
];

export const ARCHITECTURE_NODES: CloudNode[] = [
  {
    id: 'cloudfront-vpc',
    name: 'AWS VPC / Internet Gateway',
    type: 'networking',
    status: 'healthy',
    latencyMs: 12,
    awsService: 'Amazon VPC & ELB',
    details: 'Custom Virtual Private Cloud with public subnets for load balancer ingress and private subnets for application compute.'
  },
  {
    id: 'ec2-instance',
    name: 'EC2 Compute Cluster (Django)',
    type: 'compute',
    status: 'active',
    latencyMs: 24,
    awsService: 'AWS EC2',
    details: 'Linux compute instances running Gunicorn + Nginx with Django framework and REST API endpoints.'
  },
  {
    id: 'rds-mysql',
    name: 'Amazon RDS Database (MySQL)',
    type: 'database',
    status: 'synced',
    latencyMs: 18,
    awsService: 'Amazon RDS',
    details: 'Relational database hosted in isolated private subnets with automated snapshots and multi-AZ failover readiness.'
  },
  {
    id: 's3-bucket',
    name: 'Amazon S3 Media Storage',
    type: 'storage',
    status: 'healthy',
    latencyMs: 15,
    awsService: 'Amazon S3',
    details: 'High durability object storage bucket for static website assets, media uploads, and document backups.'
  },
  {
    id: 'iam-security',
    name: 'IAM Security & Access Policies',
    type: 'security',
    status: 'active',
    latencyMs: 8,
    awsService: 'AWS IAM',
    details: 'Least-privilege execution roles, access keys, and bucket policies enforcing secure AWS shared responsibility.'
  },
  {
    id: 'cloudwatch-monitor',
    name: 'CloudWatch Telemetry & Metrics',
    type: 'monitoring',
    status: 'healthy',
    latencyMs: 10,
    awsService: 'AWS CloudWatch',
    details: 'Real-time CPU utilization alarms, access log streams, and system metrics reporting.'
  }
];
