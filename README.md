# Kowsekhan K R — Personal Portfolio Website

A personal portfolio website engineered specifically for **Kowsekhan K R**, positioning him primarily as a **Data Analyst** with supporting capabilities across **Data Science & Machine Learning**, and **Software Engineering**.

Built with **React**, **Vite**, **Tailwind CSS**, and **React Router**, featuring an analytical design language, dark/light theme persistence, interactive metric visualizations, and an authoritative structured data system.

---

## 🌟 Key Highlights & Architecture

- **Primary Data Analyst Positioning**: Strongest visual emphasis placed on SQL, Power BI, DAX, exploratory data analysis, and dimensional modeling (Star/Galaxy schemas).
- **Private Admin Content Management System (CMS)**: Discreet admin entry in the footer with server-side bcrypt password authentication, signed HttpOnly JWT cookies, and rate-limiting.
- **Live Content Management**: Direct web-based CRUD management for Projects, Skills & Toolbox, and Journey milestones with persistent storage in `data/portfolio-db.json`.
- **Dual Theme Engine**: Persistent Dark and Light modes respecting OS preferences on initial visit, with zero-flash client-side script execution.
- **Authentic Journey Timeline**: Interactive desktop (horizontal) and mobile (vertical) milestones with document flips and high-resolution modal inspection for Class 12, College (KIT B.Tech AI & DS), and Internship records.
- **Individual Project Detail Pages**: Dedicated routes (`/projects/:slug`) for every project with overview, problem statement, solution architecture, qualified metrics, limitations, and learnings.
- **100% Content Integrity**: Grounded strictly in verified assets, authentic marks, and supplied links from `assets/links.txt`. No fabricated statistics or false claims.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Core Framework** | React 18 & Vite 6 |
| **Styling & Design System** | Tailwind CSS 3 (Custom color tokens, dark mode classes) |
| **Routing** | React Router v6 (Multi-page client-side navigation) |
| **Icons & Visuals** | Lucide React |
| **Typography** | Inter & JetBrains Mono (Google Fonts) |
| **Data Architecture** | Decoupled JavaScript data module (`src/data/portfolioData.js`) |

---

## 📁 Project Directory Structure

```text
portfolio/
├── assets/                          # Non-runtime reference & archived source originals
│   ├── archive/
│   │   └── about-profile.jpg        # Original pre-cutout source backup
│   └── links.txt                    # Authoritative project & profile URLs
├── data/
│   └── portfolio-db.json            # Persistent CMS database
├── public/
│   └── assets/                      # Single source of truth for runtime web assets
│       ├── profile/
│       │   ├── Personal-portrait-cutout.png
│       │   └── about-profile.png
│       ├── journey/
│       │   ├── 12th-id.jpg
│       │   ├── 12th-result.jpg
│       │   ├── college-id.jpg
│       │   ├── college-result.jpg
│       │   └── intern-id.jpg
│       └── uploads/                 # CMS-uploaded files
├── server/                          # Express backend, JWT/bcrypt auth & JSON DB helpers
│   ├── app.js
│   ├── auth.js
│   ├── db.js
│   ├── server.js
│   └── setupAdmin.js
├── src/
│   ├── components/                  # Reusable UI components
│   │   ├── AdminAuthModal.jsx       # Admin password login modal
│   │   ├── AnimatedPortrait.jsx     # Cutout portrait reveal component
│   │   ├── Footer.jsx               # Verified social links & discreet admin trigger
│   │   ├── Navbar.jsx               # Responsive navigation with mobile menu
│   │   ├── PageHeader.jsx           # Standardized heading blocks
│   │   ├── ProjectCard.jsx          # Media cards with verified action links
│   │   └── ThemeToggle.jsx          # Dark/Light theme toggle
│   ├── context/
│   │   └── PortfolioContext.jsx     # Live API state & CMS CRUD helpers
│   ├── data/
│   │   └── portfolioData.js         # Default fallback & seed configuration
│   ├── pages/
│   │   ├── Home.jsx                 # Hero, prioritized capabilities, preview & CTA
│   │   ├── About.jsx                # Background, analytical philosophy & academic facts
│   │   ├── Projects.jsx             # Filterable project catalogue & search
│   │   ├── ProjectDetail.jsx        # Individual project deep-dive pages
│   │   ├── Skills.jsx               # Categorized toolbox with priority hierarchy
│   │   ├── Journey.jsx              # Milestone timeline with interactive document flips
│   │   ├── Resume.jsx               # Academic credentials, certifications & CV download
│   │   ├── Contact.jsx              # Verified links & client-side mail composer
│   │   ├── NotFound.jsx             # Custom data-themed 404 page
│   │   └── admin/                   # Protected CMS dashboard & editors
│   │       ├── AdminDashboard.jsx
│   │       ├── JourneyManagement.jsx
│   │       ├── ProjectEditor.jsx
│   │       ├── ProjectManagement.jsx
│   │       └── SkillsManagement.jsx
│   ├── App.jsx                      # Route definitions & layout wrapper
│   ├── index.css                    # Tailwind directives & CSS custom properties
│   └── main.jsx                     # Application bootstrap
├── index.html                       # HTML shell with theme flash prevention script
├── package.json                     # Dependencies and build scripts
├── tailwind.config.js               # Theme color tokens and font definitions
└── vite.config.js                   # Vite bundler configuration
```

---

## 🚀 Running the Project Locally

### 1. Prerequisites
- **Node.js** v18+ (tested on v24)
- **npm** v9+

### 2. Development Server
Start the live local development server with instant HMR:
```bash
npm run dev
```
Open your browser at `http://localhost:5173/`.

### 3. Production Build
Compile the optimized production bundle into the `dist/` folder:
```bash
npm run build
```

### 4. Production Preview
Preview the production build locally:
```bash
npm run preview
```

---

## 🧭 Site Routing Overview

| Route | Page | Purpose |
|---|---|---|
| `/` | **Home** | Hero with portrait, capabilities, interactive data lab, project preview, and contact teaser. |
| `/about` | **About** | Dedicated professional background, KIT academic affiliation, and analytical approach. |
| `/projects` | **Projects** | Project catalogue with search and category filtering. |
| `/projects/:slug` | **Project Detail** | In-depth breakdown of individual projects (Power BI, ML fleet maintenance, etc.). |
| `/skills` | **Skills & Toolbox** | Categorized technical competencies organized by priority. |
| `/journey` | **Journey** | Interactive academic milestone timeline with flip reveals. |
| `/resume` | **Credentials** | Verified certifications (Infosys, NPTEL, Altair) and resume access. |
| `/contact` | **Contact** | Verified profile links and structured email composer. |
| `*` | **404** | "Query returned 0 records" custom error page. |

---

## ✏️ Content Editing & Maintenance Guide

All editable text, project metadata, links, skills, and credentials are intentionally centralized in a single file:
👉 `src/data/portfolioData.js`

### How to Add a New Project
1. Open `src/data/portfolioData.js`.
2. Add a new object to the `projectsData` array:
```javascript
{
  id: "your-project-slug",
  slug: "your-project-slug",
  title: "Your Project Title",
  shortDescription: "A concise, evidence-driven summary.",
  category: "Data Analytics", // or "Data Science & ML", "Software Development"
  featured: true,
  accentColor: "from-blue-500 to-cyan-500",
  tags: ["SQL", "Power BI", "Python"],
  links: {
    github: "https://github.com/KOWSEKHAN/your-repo",
    live: "https://your-demo-url.com",
    youtube: null // or "https://youtube.com/watch?v=..."
  },
  metrics: [
    { label: "Metric Name", value: "Value" }
  ],
  overview: "Detailed project overview...",
  problemStatement: "The business or technical problem addressed...",
  solution: "How the data or system solved it...",
  keyVisuals: ["Visual 1", "Visual 2"],
  techDetails: [
    { name: "Component", detail: "Specification" }
  ],
  limitations: "Real-world constraints...",
  learnings: "Key takeaways..."
}
```
3. Save the file. The new project will automatically appear in the project catalogue, filter system, and get its own dedicated route at `/projects/your-project-slug`.

### How to Update Skills
Modify `skillsData` in `src/data/portfolioData.js`. Add or remove skills within the respective categories. You can set the level to `"Core"`, `"Advanced"`, `"Proficient"`, or `"Working Knowledge"`.

### How to Add a Resume PDF
Drop your compiled resume file as `resume.pdf` into `public/assets/resume.pdf`. The download button on the `/resume` page is configured to download this file automatically.

---

## 🔐 Private Admin Content Management System (CMS)

A full-featured, private Admin CMS is integrated into the portfolio:

### 1. How to Access the Admin CMS
1. Scroll down to the **Footer** on any page.
2. Click on the **KR** initials or your name (**Kowsekhan K R**).
3. The **Admin Authentication** modal will open.
4. Enter your admin password and click **Authenticate**.
5. Upon successful verification, you will be redirected to the private `/admin` dashboard.

### 2. Setting / Changing the Admin Password
To set or change your administrative password securely:
```bash
npm run setup-admin [your-new-password]
```
Or run `npm run setup-admin` without arguments to enter it interactively. This command computes a 10-round bcrypt hash, generates a secure 32-byte session secret, and saves them into `.env`.

### 3. CMS Capabilities
- **Projects Management**:
  - Add new projects with the `+ Add New Project` button.
  - Edit existing projects: titles, categories, slugs, descriptions, external links (GitHub, Live demo, YouTube), technology tags, metrics, and deep-dive detail sections.
  - Delete projects with confirmation.
  - Toggle public visibility or featured status.
- **Skills & Toolbox Management**:
  - Add or edit categories (Data Analytics, Data Science & ML, etc.).
  - Add new skills with proficiency levels (Core, Advanced, Proficient, Working Knowledge) and detailed notes.
  - Toggle individual skill visibility or remove skills.
- **Journey Timeline Management**:
  - Edit milestones (Class 12, College, Internship).
  - Add new academic or career milestones.
  - Reorder milestones (earlier / later).
  - Upload ID badges and official result marksheets directly through the interface.
  - Manage status phrase (e.g. *"Yet to accomplish"*).

### 4. Security Highlights
- **Server-Side Authentication**: Uses `bcryptjs` password hashing and signed JWT tokens stored in `HttpOnly`, `SameSite=Strict` cookies.
- **Rate-Limiting**: IP-based brute force protection (max 5 failed attempts per 15-minute window).
- **Route & API Protection**: Every administrative write endpoint requires a verified session cookie.
- **Persistent Storage**: Changes are stored in `data/portfolio-db.json` via atomic writes and reflect immediately on the public website.

---

## 🚀 Production Deployment
To run the full-stack portfolio (frontend + backend CMS API) in production:
```bash
npm run build
npm start
```
By default, the server runs on port `5173` (or the port specified by the `PORT` environment variable).

---

## 🔒 Content Integrity & Honest Reporting

- **Academic Verification**: Class 12 score (480.41/600, 80.07%) and College B.Tech Semester 8 GPA (8.36 at KIT Coimbatore) are backed directly by supplied marksheets.
- **Privacy Conscious**: Sensitive registration numbers and dates of birth are protected from public exposure.
- **Qualified Model Metrics**: Predictive fleet tyre analytics metrics (0.9830 accuracy, 2698.67 km RMSE) are explicitly documented as synthetic/simulated telemetry validation splits.
- **Authentic Social Links**: Sourced directly from `assets/links.txt`. Video walkthroughs with placeholder status are gracefully identified without deceptive dead links.
