import {
  Building2,
  GraduationCap,
  BriefcaseBusiness,
  ShoppingBag,
  School,
  MessagesSquare,
} from "lucide-react";

import betweenOne from "../assets/between-1.jpeg";
import betweenTwo from "../assets/between-2.jpeg";

import rentbetaHome from "../assets/rentbeta-home.jpg";
import rentbetaLogin from "../assets/rentbeta-login.jpg";

import efaHome from "../assets/efa-home.jpg";
import efaSign from "../assets/efa-sign.jpg";

import jobsphereHome from "../assets/jobsphere-home.jpg";
import jobsphereDash from "../assets/jobsphere-dash.jpg";

import ayozeHome from "../assets/ayoze-home.jpg";
import ayozeCart from "../assets/ayoze-cart.jpg";

const projects = [
  {
    id: "between",
    title: "Between",
    tagline: "A shared workspace for independent developers and their clients.",
    year: "2026",
    role: "Full-stack Developer",

    icon: MessagesSquare,

    images: [betweenOne, betweenTwo],
    url: "https://between-vsn7.onrender.com",
    github: "https://github.com/Ouckland/Between",

    description:
      "Between helps client-service teams keep project conversations connected to the work they create. Organize projects, turn requests into actionable work, share deliverables for review, and keep decisions and progress in one place.",

    problem:
      "Client work often gets scattered across chat threads, documents, file-sharing tools, and task boards. Important requests and decisions are easy to lose, and both sides can be unsure what is happening or who needs to act next.",

    solution:
      "Between provides a project-focused workflow: Conversation → Request → Work → Review → Approval → Delivery. It complements the tools developers already use; it is not intended to replace their code editor, source control, or deployment platform.",

    features: [
      "Workspaces and teams — organize projects and people with owner, admin, member, client, and collaborator access.",
      "Project collaboration — keep project conversations, files, updates, and notifications attached to the work.",
      "Requests and tasks — capture client requests and track the work that follows.",
      "Deliverables and reviews — share preview links and versions, request client feedback, record approvals, or continue work after changes are requested.",
      "Project history — view activity and important decisions without searching through unrelated conversations.",
      "Invitations and access controls — invite project clients and workspace members, and manage project- and organization-level access.",
    ],

    technologies: [
      "Python",
      "Django",
      "Django templates",
      "HTML",
      "CSS",
      "Vanilla JavaScript",
      "PostgreSQL",
      "SQLite",
      "Brevo",
      "S3-compatible object storage",
      "Cloudflare R2",
      "WhiteNoise",
      "Render",
    ],

    coords: { lat: -55, lon: -110 },
  },

  {
    id: "rentbeta",
    title: "RentBeta",
    tagline: "Hyper-local student accommodation platform",
    year: "2026",
    role: "Founder / Backend Engineer",

    icon: Building2,

    images: [
      rentbetaHome,
      rentbetaLogin,
    ],
    url: "https://rentbeta.click",
    github: "",

    description:
      "A student accommodation platform helping students discover verified hostels around their campuses through a structured, location-first rental experience.",

    problem:
      "Students searching for accommodation often depend on agents, unreliable recommendations and scattered information, making it difficult to find safe and affordable housing.",

    solution:
      "Built a hyper-local accommodation marketplace where students can discover hostels by location, compare listings, view media galleries and directly connect with hostel providers.",

    features: [
      "Campus and location-based hostel discovery",
      "Verified hostel listing system",
      "Advanced filtering by location and pricing",
      "Cloudinary-powered image galleries",
      "Student-to-landlord communication workflow",
    ],

    technologies: [
      "Django",
      "PostgreSQL",
      "Cloudinary",
      "JavaScript",
      "HTML/CSS",
    ],

    coords: { lat: 28, lon: -40 },
  },


  {
    id: "everest-freedom-academy",
    title: "Everest Freedom Academy",
    tagline: "Education and financial ecosystem platform",
    year: "2026",
    role: "Full-stack Developer",

    icon: GraduationCap,

    images: [
      efaHome,
      efaSign,
    ],
    url: "https://everest-freedom-academy.onrender.com",
    github: "",

    description:
      "A comprehensive learning and business ecosystem platform combining an LMS, user management and financial workflows.",

    problem:
      "The academy managed learning activities, member operations and financial processes across disconnected tools, limiting scalability and visibility.",

    solution:
      "Developed a centralized Django platform that manages students, instructors, partners and business operations through connected workflows.",

    features: [
      "Learning management system",
      "Student and instructor onboarding",
      "Role-based access control",
      "Course and progress management",
      "Business and financial workflows",
      "Administrative dashboards",
    ],

    technologies: [
      "Django",
      "PostgreSQL",
      "REST APIs",
      "JavaScript",
      "HTML/CSS",
    ],

    coords: { lat: 8, lon: 34 },
  },


  {
    id: "jobsphere",
    title: "JobSphere",
    tagline: "Recruitment marketplace connecting talent and employers",
    year: "2025",
    role: "Backend Developer",

    icon: BriefcaseBusiness,

    images: [
      jobsphereHome,
      jobsphereDash,
    ],
    url: "https://jobsphere-3kdi.onrender.com",
    github: "https://github.com/JobSphere",

    description:
      "A recruitment platform designed to simplify hiring by connecting employers with candidates through structured profiles and application workflows.",

    problem:
      "Traditional job searching creates friction for applicants and gives employers limited tools to manage candidate discovery and hiring decisions.",

    solution:
      "Built a two-sided recruitment platform with authentication, candidate profiles, employer dashboards and application management.",

    features: [
      "Candidate and employer accounts",
      "Profile management",
      "Job posting system",
      "Application tracking",
      "Role-based authentication",
      "Employer dashboards",
    ],

    technologies: [
      "Django",
      "Python",
      "PostgreSQL",
      "JavaScript",
      "Authentication",
    ],

    coords: { lat: -24, lon: -12 },
  },


  {
    id: "ayoze-store",
    title: "Ayoze Store",
    tagline: "Full-stack e-commerce platform",
    year: "2025",
    role: "Full-stack Developer",

    icon: ShoppingBag,

    images: [
      ayozeHome,
      ayozeCart,
    ],
    url: "https://ayoze-store.onrender.com",
    github: "",

    description:
      "A complete online shopping platform built for small businesses to manage products, customers and orders digitally.",

    problem:
      "Many small businesses need an affordable digital storefront without the complexity of large enterprise commerce platforms.",

    solution:
      "Created a lightweight e-commerce system with product management, shopping cart functionality and order workflows.",

    features: [
      "Product catalogue management",
      "Shopping cart system",
      "Order processing workflow",
      "Responsive storefront",
      "Admin product management",
    ],

    technologies: [
      "Django",
      "PostgreSQL",
      "JavaScript",
      "HTML/CSS",
    ],

    coords: { lat: 44, lon: 96 },
  },


  {
    id: "cs-plus",
    title: "CS+",
    tagline: "School result management system",
    year: "2026",
    role: "Client Project",

    icon: School,

    image: "",
    url: "",
    github: "",

    description:
      "A school management platform designed to simplify student result processing, report generation and academic administration.",

    problem:
      "Schools spend significant time manually calculating results, preparing report cards and managing student academic records.",

    solution:
      "Built a digital workflow that allows schools to upload results, process academic data and generate professional student reports.",

    features: [
      "School account management",
      "Student and class management",
      "Result uploading and processing",
      "Automated report card generation",
      "Academic record management",
      "Administrative workflows",
    ],

    technologies: [
      "Django",
      "Python",
      "PostgreSQL",
      "HTML/CSS",
      "JavaScript",
    ],

    coords: { lat: -12, lon: 150 },
  },
];

export default projects;