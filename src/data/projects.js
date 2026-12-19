import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  MessagesSquare,
  School,
  ShoppingBag,
  Sparkles,
  Wallet,
} from "lucide-react";

import glintLanding from "../assets/glint-img-1.png";
import glintStudio from "../assets/glint-img-2.png";
import betweenHome from "../assets/between-1.jpeg";
import betweenWorkspace from "../assets/between-2.jpeg";
import folioCanvas from "../assets/folio-1.jpeg";
import folioLanding from "../assets/folio-2.jpeg";
import nairaLanding from "../assets/naira-1.png";
import nairaWrapped from "../assets/naira-2.png";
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
    id: "glint",
    featured: true,
    title: "Glint",
    category: "Product",
    stage: "Live product",
    role: "Full-stack developer",
    contribution:
      "Designed and developed a connected developer product across its project management, embeddable support widget, and public community experiences.",
    year: "",
    tagline: "Give your work its moment.",
    description:
      "A developer ecosystem for showcasing projects, collecting support, and discovering what other developers are building.",
    problem:
      "Independent developers can struggle to make useful projects visible, encourage support, and reach audiences beyond their immediate networks. Their project presence is often fragmented across GitHub, portfolios, social platforms, and product pages.",
    solution:
      "Glint brings project showcasing, visitor support, and developer discovery closer together through an embeddable widget, a private project workspace, and a public developer community. It complements existing development platforms rather than replacing them.",
    architecture:
      "Glint is a Django monolith with interconnected applications sharing a PostgreSQL database. Accounts, projects, widgets, and community responsibilities are separated, while private Studio project data remains distinct from explicit Community publication records.",
    workflow: [
      "Studio project",
      "Configure widget",
      "Publish to Community",
      "Discover and support",
    ],
    features: [
      "Embeddable project-support widgets with generated integration snippets",
      "Private Studio workspace for managing projects, widget configuration, and engagement analytics",
      "Opt-in Community publication with draft and private preview workflows",
      "Public developer profiles and project discovery with search, categories, sorting, and weekly trending",
      "Project support and saves, with notifications for owners",
      "Project reporting and moderation workflows",
    ],
    engineeringNotes: [
      "Widget support directs visitors to the project's GitHub repository; it does not automatically star repositories.",
      "Studio projects remain private until their owners explicitly publish them to Community.",
      "Trending projects are based on support activity from the past week.",
    ],
    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "Django templates",
      "HTML",
      "CSS",
      "Vanilla JavaScript",
    ],
    images: [glintLanding, glintStudio],
    visualSteps: null,
    icon: Sparkles,
    url: "https://useglint.onrender.com",
    github: "https://github.com/Ouckland/glint",
    coords: { lat: 46, lon: -140 },
  },
  {
    id: "between",
    featured: true,
    title: "Between",
    category: "Product",
    stage: "Live product",
    role: "Full-stack developer",
    contribution:
      "Built a Django-backed collaboration product with a server-rendered interface and supporting integrations for file storage, email, and deployment.",
    year: "2026",
    tagline: "A shared workspace for independent developers and their clients.",
    description:
      "Between keeps client conversations connected to the work they create: organize projects, turn requests into actionable work, share deliverables for review, and keep decisions and progress together.",
    problem:
      "Client work can become scattered across chat threads, documents, file-sharing tools, and task boards. Requests and decisions are easy to lose, leaving both sides unsure what is happening or who needs to act next.",
    solution:
      "A project-focused collaboration workspace designed around a clear handoff from conversation and request to work, review, approval, and delivery. It complements developers’ existing editors, source control, and deployment tools.",
    architecture:
      "The product is built with Python and Django, server-rendered templates, vanilla JavaScript, and PostgreSQL. It uses private S3-compatible file storage (including Cloudflare R2 support), Brevo for transactional email, and WhiteNoise for static assets.",
    workflow: ["Conversation", "Request", "Work", "Review", "Approval", "Delivery"],
    features: [
      "Workspaces with owner, admin, member, client, and collaborator roles",
      "Project conversations, files, updates, and notifications",
      "Client requests organized into actionable tasks",
      "Preview links and deliverable versions for feedback, approvals, and requested changes",
      "Project activity and decisions connected to the work",
      "Invitations with project- and organization-level access controls",
    ],
    engineeringNotes: [
      "Keeps collaboration focused on a client project rather than replacing development tools.",
      "Designed to make ownership and the next action clearer across client and developer roles.",
    ],
    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "Django templates",
      "Vanilla JavaScript",
      "Cloudflare R2",
      "Brevo",
      "WhiteNoise",
    ],
    images: [betweenHome, betweenWorkspace],
    visualSteps: null,
    icon: MessagesSquare,
    url: "https://between-vsn7.onrender.com/",
    github: "",
    coords: { lat: -55, lon: -110 },
  },
  {
    id: "naira-wrapped",
    featured: true,
    title: "Naira Wrapped",
    category: "Personal product",
    stage: "Product",
    role: "Developer",
    contribution:
      "Built the statement-import, transaction-normalization, and analytics workflows, including validation for varied bank-export formats.",
    year: "",
    tagline: "A clearer picture of your spending, built from your bank statements.",
    description:
      "A personal finance analytics application that turns uploaded bank statements into categorized transactions, spending summaries, and story-style yearly insights.",
    problem:
      "Bank exports vary in their headings, date formats, amount conventions, and file formats. Until those differences are handled, transactions are difficult to compare or use in trustworthy summaries.",
    solution:
      "CSV, XLSX, and text-based PDF imports are parsed into a shared transaction shape. Header aliases map varied column names; row-level validation keeps readable entries reviewable, while confirmed data feeds currency-separated insights.",
    architecture:
      "Django processes each uploaded statement with format-specific readers: Python's CSV module, openpyxl for XLSX, and pdfplumber for text PDFs. Parsed rows share date, description, amount, direction, currency, and reference fields before categorization and aggregation.",
    workflow: [
      "CSV / XLSX / PDF",
      "Normalize rows",
      "Review imports",
      "Categorize",
      "Explore insights",
    ],
    features: [
      "Import multiple statement files in one session",
      "Parse CSV, XLSX, and selectable-text PDF statements",
      "Suggest institutions from filenames or CSV headers",
      "Suggest transaction categories with conservative keyword rules",
      "Review rejected rows and confirm readable transactions",
      "Build currency-separated spending summaries and wrapped stories",
    ],
    engineeringNotes: [
      "Scans early rows for known header aliases instead of assuming one bank’s column names.",
      "Validates amount, date, and debit/credit direction and reports row-specific issues.",
      "Keeps currencies separate and excludes categorized transfers from spending totals.",
      "Scanned image-only and password-protected PDFs are not supported; bank detection is a suggestion, not proof of a provider-specific parser.",
    ],
    technologies: ["Python", "Django", "PostgreSQL", "CSV", "openpyxl", "pdfplumber", "pytest"],
    images: [nairaLanding, nairaWrapped],
    visualSteps: null,
    icon: Wallet,
    url: "",
    github: "https://github.com/Ouckland/naira-wrapped",
    coords: { lat: -34, lon: 12 },
  },
  {
    id: "folio",
    featured: true,
    title: "Folio",
    category: "Personal product",
    stage: "In Development",
    role: "Developer",
    contribution:
      "Building the document library, reader, visual canvas, source references, and manual knowledge-connection workflows.",
    year: "",
    tagline: "A visual workspace for exploring documents and connecting ideas.",
    description:
      "Folio turns a document library into a spatial workspace where PDFs, pages, and references can be arranged and connected on a persistent canvas.",
    problem:
      "Folders are useful for storing files but make it harder to see how source documents and specific pages relate to one another.",
    solution:
      "An interactive canvas brings documents and page references into one workspace. People can read a source, save page or passage references, and create connections that remain tied to their source.",
    architecture:
      "Django stores libraries, documents, references, canvas items, and relationships. Canvas positions and camera state are persisted separately; references record their source document revision so replaced files can be identified for review.",
    workflow: ["Library", "Document", "Page", "Reference", "Connection"],
    features: [
      "Private document libraries and PDF reading",
      "Add selected pages to a visual canvas",
      "Save page and passage references with source locations",
      "Arrange document and reference cards with persistent canvas positions",
      "Create and explore manual relationships between references",
    ],
    engineeringNotes: [
      "References retain their document and revision, so replacing a source can flag older references for review.",
      "Canvas cards and relationships are constrained to the owning library.",
      "AI capabilities are not presented as implemented functionality.",
    ],
    technologies: [
      "Django 5.2",
      "PostgreSQL",
      "Django templates",
      "Vanilla JavaScript",
      "Konva.js",
      "PDF.js",
    ],
    images: [folioCanvas, folioLanding],
    visualSteps: null,
    icon: BookOpen,
    url: "",
    github: "https://github.com/Ouckland/folio",
    coords: { lat: -12, lon: 145 },
  },
  {
    id: "rentbeta",
    featured: true,
    title: "RentBeta",
    category: "Personal product",
    stage: "Live product",
    role: "Founder / backend engineer",
    contribution:
      "Developed the product around location-based hostel discovery, listing data, and direct student-to-provider contact.",
    year: "2026",
    tagline: "Student hostel discovery for Abeokuta.",
    description:
      "A student-focused hostel discovery platform helping people find and compare accommodation around Abeokuta campuses.",
    problem:
      "Students often rely on scattered recommendations and listings when searching for accommodation near campus, making it hard to compare options and contact providers directly.",
    solution:
      "A location-first directory for browsing hostel listings, viewing details and photo galleries, and contacting providers through direct channels.",
    architecture:
      "A Django application backed by PostgreSQL, with Cloudinary-hosted listing media and a responsive HTML, CSS, and JavaScript interface.",
    workflow: null,
    features: [
      "Localized hostel discovery around Abeokuta",
      "Hostel listings and detail pages",
      "Photo galleries and verified-listing indicators",
      "Direct call and WhatsApp contact options",
    ],
    engineeringNotes: [
      "Focuses discovery around the student accommodation market rather than general property search.",
    ],
    technologies: ["Django", "Python", "PostgreSQL", "Cloudinary", "JavaScript"],
    images: [rentbetaHome, rentbetaLogin],
    visualSteps: null,
    icon: Building2,
    url: "https://rentbeta.click",
    github: "",
    coords: { lat: 28, lon: -40 },
  },
  {
    id: "everest-freedom-academy",
    featured: true,
    title: "Everest Freedom Academy",
    category: "Client project",
    stage: "Client work",
    role: "Full-stack developer",
    contribution:
      "Contributed full-stack development to the academy platform and its learning and administrative workflows.",
    year: "2026",
    tagline: "Full-stack development for an education and business platform.",
    description:
      "A client development project supporting an academy platform that brings learning, member operations, and business workflows into a shared system.",
    problem:
      "Learning activities, member operations, and financial processes needed a more connected digital workflow.",
    solution:
      "Contributed full-stack development to a Django platform for students, instructors, partners, and administrative workflows.",
    architecture:
      "The project uses Django and PostgreSQL, with server-rendered HTML templates and JavaScript across its learning and administration experiences.",
    workflow: null,
    features: [
      "Learning-management workflows",
      "Student and instructor onboarding",
      "Role-based access",
      "Course and progress management",
      "Administrative and business workflows",
    ],
    engineeringNotes: [
      "My role was full-stack development on the client platform; this is not a claim of ownership of the academy.",
    ],
    technologies: ["Django", "Python", "PostgreSQL", "JavaScript", "HTML/CSS"],
    images: [efaHome, efaSign],
    visualSteps: null,
    icon: GraduationCap,
    url: "https://everestfreedomacademy.click",
    github: "",
    coords: { lat: 8, lon: 100 },
  },
  {
    id: "jobsphere",
    featured: false,
    title: "JobSphere",
    category: "Earlier work",
    stage: "Project",
    role: "Backend developer",
    year: "2025",
    tagline: "Recruitment marketplace connecting talent and employers.",
    description:
      "A two-sided recruitment platform with candidate profiles, employer tools, and application workflows.",
    problem:
      "Job seekers and employers need a clearer way to manage profiles, opportunities, and applications.",
    solution:
      "Built a Django platform with candidate and employer accounts, job postings, application tracking, and role-based workflows.",
    architecture: "Django and PostgreSQL with JavaScript-driven web interfaces.",
    workflow: null,
    features: [
      "Candidate and employer accounts",
      "Profile management",
      "Job postings and applications",
      "Application tracking",
      "Employer dashboards",
    ],
    engineeringNotes: [],
    technologies: ["Django", "Python", "PostgreSQL", "JavaScript"],
    images: [jobsphereHome, jobsphereDash],
    visualSteps: null,
    icon: BriefcaseBusiness,
    url: "https://jobsphere-3kdi.onrender.com",
    github: "https://github.com/Ouckland/JobSphere",
    coords: { lat: -24, lon: -12 },
  },
  {
    id: "ayoze-store",
    featured: false,
    title: "Ayoze Store",
    category: "Earlier work",
    stage: "Project",
    role: "Full-stack developer",
    year: "2025",
    tagline: "An online storefront for small businesses.",
    description:
      "A Django e-commerce project with product browsing, a shopping cart, and order workflows.",
    problem:
      "Small businesses need a simple digital storefront for presenting products and managing orders.",
    solution:
      "Created a responsive storefront and an administrative product workflow backed by Django.",
    architecture: "Django and PostgreSQL with a JavaScript-enhanced storefront.",
    workflow: null,
    features: [
      "Product catalogue",
      "Shopping cart",
      "Order processing",
      "Responsive storefront",
      "Admin product management",
    ],
    engineeringNotes: [],
    technologies: ["Django", "PostgreSQL", "JavaScript", "HTML/CSS"],
    images: [ayozeHome, ayozeCart],
    visualSteps: null,
    icon: ShoppingBag,
    url: "https://ayoze-store.onrender.com",
    github: "",
    coords: { lat: 44, lon: 96 },
  },
  {
    id: "cs-plus",
    featured: false,
    title: "CS+",
    category: "Earlier work",
    stage: "Client project",
    role: "Client project",
    year: "2026",
    tagline: "A school result-management system.",
    description:
      "A school administration project focused on processing results and preparing student reports.",
    problem:
      "Manually calculating results and preparing reports can make academic administration repetitive.",
    solution:
      "Designed a digital workflow for managing classes, processing results, and generating reports.",
    architecture: "Django and PostgreSQL with a web-based administration interface.",
    workflow: null,
    features: [
      "School account management",
      "Student and class management",
      "Result uploading and processing",
      "Report generation",
    ],
    engineeringNotes: [],
    technologies: ["Django", "Python", "PostgreSQL", "HTML/CSS", "JavaScript"],
    images: [],
    visualSteps: null,
    icon: School,
    url: "",
    github: "",
    coords: { lat: -12, lon: 150 },
  },
];

const projectOrder = [
  "between",
  "rentbeta",
  "glint",
  "everest-freedom-academy",
  "folio",
  "naira-wrapped",
];

projects.sort((a, b) => {
  const aOrder = projectOrder.indexOf(a.id);
  const bOrder = projectOrder.indexOf(b.id);
  return (
    (aOrder === -1 ? projectOrder.length : aOrder) - (bOrder === -1 ? projectOrder.length : bOrder)
  );
});

export default projects;
