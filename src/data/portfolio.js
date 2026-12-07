// All portfolio content lives here. Keep it in step with public/resume.pdf.
import { Cloud, Code2, Database, FlaskConical, HeartPulse, Layers, Network, ShieldCheck, Wrench } from 'lucide-react'

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  firstName: 'Prashant',
  lastName: 'Bonde',
  name: 'Prashant Bonde',
  initials: 'PB',
  title: 'Java Developer',
  focus: 'Spring Boot · Microservices · REST APIs · AWS · Healthcare',
  // Set to '' to hide the badge in the hero section.
  availability: 'Open to Java and backend roles',
  intro: 'I have 4+ years of experience building secure, scalable Spring Boot microservices and REST APIs. I currently work on an Electronic Health Record (EHR) platform with billing, insurance claims and Revenue Cycle Management (RCM) modules.',
  location: 'Pune, Maharashtra, India',
  email: 'prashantbonde375@gmail.com',
  phone: '+91 9764161570',
  phoneHref: 'tel:+919764161570',
  github: 'https://github.com/prashantbonde375',
  githubHandle: 'prashantbonde375',
  linkedin: 'https://www.linkedin.com/in/prashant-bonde/',
  linkedinHandle: 'in/prashant-bonde',
  photo: asset('profile.jpg'),
  resume: asset('resume.pdf'),
  resumeFileName: 'Prashant-Bonde-Resume.pdf'
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
]

export const about = [
  'I am a Java developer who is strong in Java, Spring Boot, Spring Security, Hibernate/JPA, PostgreSQL, MySQL, Keycloak, JWT, OAuth 2.0, Docker, Jenkins, CI/CD and AWS (ECS, ECR, S3).',
  'I am comfortable owning a feature from API design and database work to testing, deployment and production support. I have worked in Agile/Scrum teams, closely with product, QA and design.',
  'I am looking for Java Developer, Spring Boot Developer and Backend Engineer roles.'
]

export const stats = [
  { value: '4+ Years', label: 'Professional experience' },
  { value: '10+', label: 'Spring Boot microservices at Thinkitive' },
  { value: 'Pune', label: 'Maharashtra, India' }
]

export const experience = [
  {
    role: 'Software Engineer (E2)',
    company: 'Thinkitive Inc.',
    period: 'Oct 2025 – Present',
    points: [
      'Build and maintain core modules of an Electronic Health Record (EHR) platform covering patient demographics, clinical documentation and healthcare workflows for thousands of active patient records.',
      'Design, develop and maintain 10+ Spring Boot microservices with REST APIs, keeping services separate so each can be changed and released on its own.',
      'Developed billing, insurance and claims processing modules end to end, supporting Revenue Cycle Management (RCM) for healthcare clients.',
      'Implemented secure login and access control across microservices using Keycloak, JWT, OAuth 2.0 and Role-Based Access Control (RBAC).',
      'Integrated Twilio APIs to send appointment reminders and patient messages automatically.',
      'Tuned PostgreSQL queries and JPA/Hibernate operations, which made reports and data-heavy screens load faster.',
      'Handle API design, database integration, testing, debugging and production issue fixes, and support regular production releases.',
      'Work with product, QA and engineering teams in Agile/Scrum sprints to deliver healthcare features on schedule.'
    ]
  },
  {
    role: 'Full Stack Java Developer',
    company: 'Veracity Software Pvt Ltd',
    period: 'Sep 2022 – Sep 2025',
    points: [
      'Built scalable Java web applications on Spring Boot and was the main backend developer across 3 product tracks running at the same time.',
      'Developed REST APIs and backend services using Java, Spring Boot, Spring MVC, JPA, Hibernate, PostgreSQL and MySQL.',
      'Set up and maintained CI/CD pipelines with Jenkins and Docker covering build, test and release, which cut manual deployment work.',
      'Containerized microservices with Docker and deployed them on AWS ECS and ECR for stable cloud releases.',
      'Wrote unit and integration tests with JUnit and Mockito and kept strong automated test coverage across services.',
      'Worked with design, QA and product teams in Agile/Scrum to ship production-ready features.',
      'Handled debugging, performance improvements, code maintenance, release activities and application support.'
    ]
  }
]

export const skillGroups = [
  { title: 'Languages', icon: Code2, items: ['Java', 'Core Java', 'OOP', 'Collections', 'Exception Handling', 'SQL', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'Backend Frameworks', icon: Layers, items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'JPA'] },
  { title: 'API & Microservices', icon: Network, items: ['RESTful APIs', 'REST API Development', 'Microservices Architecture', 'Distributed Systems', 'Service-to-Service Communication', 'Third-Party API Integration', 'Twilio API'] },
  { title: 'Security', icon: ShieldCheck, items: ['Keycloak', 'JWT', 'OAuth 2.0', 'Role-Based Access Control (RBAC)', 'Authentication', 'Authorization', 'Secure API Development'] },
  { title: 'Databases', icon: Database, items: ['PostgreSQL', 'MySQL', 'Database Design', 'Query Optimization', 'Multi-Join Queries', 'Hibernate/JPA Performance Tuning'] },
  { title: 'Cloud & DevOps', icon: Cloud, items: ['AWS', 'Amazon ECS', 'Amazon ECR', 'Amazon S3', 'Docker', 'Containerization', 'Jenkins', 'CI/CD Pipelines', 'Build and Release Automation'] },
  { title: 'Testing', icon: FlaskConical, items: ['JUnit', 'Mockito', 'Unit Testing', 'Integration Testing', 'Test Automation'] },
  { title: 'Tools & Practices', icon: Wrench, items: ['Git', 'Maven', 'Agile', 'Scrum', 'Code Review', 'Debugging', 'Production Support', 'Performance Tuning'] },
  { title: 'Healthcare Domain', icon: HeartPulse, items: ['Electronic Health Records (EHR)', 'Patient Management', 'Billing', 'Insurance Claims', 'Revenue Cycle Management (RCM)', 'Medical Workflows'] }
]

// Add `link: 'https://…'` to a project to show a source link on its card.
export const projects = [
  {
    name: 'EHR Healthcare Platform',
    type: 'Electronic Health Record system',
    featured: true,
    points: [
      'Built and maintained a scalable Electronic Health Record (EHR) platform to manage patient demographics, clinical documentation, appointments and daily healthcare workflows.',
      'Designed and developed Spring Boot microservices with RESTful APIs, split by function so each healthcare module can grow and be released on its own.',
      'Secured the platform with Keycloak, JWT and Role-Based Access Control (RBAC), so doctors, staff and admins only see the data their role allows.',
      'Developed billing, insurance and claims workflows that support Revenue Cycle Management (RCM) from patient visit to claim submission.',
      'Integrated Twilio APIs to send automated appointment reminders and patient messages.',
      'Designed PostgreSQL databases and tuned queries and JPA/Hibernate operations to speed up the application and its reports.',
      'Worked with QA, product and cross-functional Agile/Scrum teams to deliver healthcare features and production releases.'
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'PostgreSQL', 'JPA/Hibernate', 'Keycloak', 'JWT', 'RBAC', 'Twilio API', 'AWS', 'Docker', 'CI/CD']
  },
  {
    name: 'Project Management System',
    type: 'Distributed platform',
    points: [
      'Built a distributed project management platform as Spring Boot microservices with a MySQL database.',
      'Added JWT-based authentication and secure API access for all users.',
      'Designed each service to deploy on its own and fail without taking down the others, and deployed the system on AWS.',
      'Worked on REST APIs, service communication, database integration and core business logic.'
    ],
    stack: ['Spring Boot', 'Microservices', 'MySQL', 'JWT', 'AWS']
  },
  {
    name: 'Verity360',
    type: 'HR management system (HRMS)',
    points: [
      'Delivered core HRMS features for enterprise clients: employee management, leave tracking and payroll integration.',
      'Developed backend services and REST APIs using Java and Spring Boot.',
      'Improved complex multi-join database queries for faster response and added detailed RBAC so each user sees only what they should.',
      'Worked on application performance, database integration, security and business workflows.'
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'RBAC']
  }
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', institution: 'KCES Institute of Management and Research', year: '2021' },
  { degree: 'Bachelor of Computer Applications (BCA)', institution: 'KCES Institute of Management and Research', year: '2019' }
]

export const certifications = [
  { name: 'Java Enterprise Edition (JEE)' },
  { name: 'DevOps Professional', issuer: 'Udemy' }
]
