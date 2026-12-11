import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  extractYouTubeId,
  validateSafeUrl,
  normalizePublishStatus,
  sanitizeText
} from './validation.js';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  SUPABASE_BUCKET,
  PORTFOLIO_ROW_ID
} from './supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SEED_DATA_DIR = path.join(ROOT_DIR, 'data');
const SEED_DB_FILE = path.join(SEED_DATA_DIR, 'portfolio-db.json');
const SEED_UPLOAD_DIR = path.join(ROOT_DIR, 'public', 'assets', 'uploads');

const CUSTOM_DATA_DIR = process.env.PORTFOLIO_DATA_DIR
  ? path.resolve(process.env.PORTFOLIO_DATA_DIR)
  : null;

export const DATA_DIR = CUSTOM_DATA_DIR || SEED_DATA_DIR;
export const DB_FILE = path.join(DATA_DIR, 'portfolio-db.json');
export const UPLOAD_DIR = CUSTOM_DATA_DIR
  ? path.join(CUSTOM_DATA_DIR, 'uploads')
  : SEED_UPLOAD_DIR;

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Safe one-time migration into persistent storage (never overwrites existing persistent files)
if (CUSTOM_DATA_DIR) {
  if (!fs.existsSync(DB_FILE) && fs.existsSync(SEED_DB_FILE)) {
    fs.copyFileSync(SEED_DB_FILE, DB_FILE);
    console.log(`[DB] Seeded persistent database at ${DB_FILE}`);
  }
  if (fs.existsSync(SEED_UPLOAD_DIR)) {
    for (const entry of fs.readdirSync(SEED_UPLOAD_DIR)) {
      const src = path.join(SEED_UPLOAD_DIR, entry);
      const dest = path.join(UPLOAD_DIR, entry);
      if (fs.statSync(src).isFile() && !fs.existsSync(dest)) {
        fs.copyFileSync(src, dest);
      }
    }
  }
}

// Default structured strengths cards matching the existing Home page
const DEFAULT_STRENGTH_CARDS = [
  {
    id: 'strength-analytics',
    title: 'Data Analytics',
    badge: 'Primary',
    footerLabel: 'Core Portfolio Focus',
    themeColor: 'cyan',
    prominent: true,
    description:
      'Deriving clear business metrics through advanced SQL, Power BI dashboards, dimensional modeling, and exploratory data analysis.',
    bullets: [
      'Complex SQL queries, CTEs & Aggregations',
      'Power BI, DAX & Star/Galaxy Schemas',
      'Pandas & NumPy data wrangling'
    ]
  },
  {
    id: 'strength-ds-ml',
    title: 'Data Science & ML',
    badge: '',
    footerLabel: 'Predictive Intelligence',
    themeColor: 'emerald',
    prominent: false,
    description:
      'Training statistical and predictive models using scikit-learn, regression algorithms, feature engineering, and cross-validation pipelines.',
    bullets: [
      'Regression & Classification pipelines',
      'Feature scaling & model evaluation',
      'Predictive degradation & telemetry models'
    ]
  },
  {
    id: 'strength-swe',
    title: 'Software Engineering',
    badge: '',
    footerLabel: 'Applied Execution',
    themeColor: 'indigo',
    prominent: false,
    description:
      'Supporting ability to turn analytical algorithms into real applications via React, Node.js, and Django REST APIs.',
    bullets: [
      'React frontend applications & state',
      'Django REST & Express backend APIs',
      'Clean modular architecture & Git'
    ]
  },
  {
    id: 'strength-db',
    title: 'Databases & Tooling',
    badge: '',
    footerLabel: 'Data Foundations',
    themeColor: 'amber',
    prominent: false,
    description:
      'Relational schema modeling with MySQL, document persistence with MongoDB, and reproducible Jupyter workflows.',
    bullets: [
      'MySQL schema design & queries',
      'MongoDB collections & aggregation',
      'Jupyter, Colab & VS Code setups'
    ]
  }
];

function buildDefaultV2Sections(personalInfo = {}, existingCerts = []) {
  const edu = personalInfo.education || {};
  const socials = personalInfo.socials || {};
  const ownerName = personalInfo.name || 'Kowsekhan K R';
  const email = personalInfo.email || 'kowshikkr5@gmail.com';

  return {
    siteSettings: {
      ownerName,
      role: personalInfo.role || 'Data Analyst',
      brandInitials: 'KR',
      tagline: personalInfo.tagline || 'I turn data into intelligence — and intelligence into solutions that matter.',
      footerNote: `© ${new Date().getFullYear()} ${ownerName}. All verified projects & academic records authentic.`,
      footerSubtext: 'Data Analyst Portfolio • B.Tech AI & Data Science (KIT)',
      defaultSeoTitle: `${ownerName} | Data Analyst & Data Science Portfolio`,
      defaultSeoDescription:
        'Portfolio of Kowsekhan K R — Data Analyst & AI/DS Engineer specializing in turning complex data into actionable intelligence, exploratory analytics, machine learning, and data-driven systems.',
      availability: personalInfo.availability || 'Available for Data Analyst & Data Science Opportunities',
      socials: {
        github: socials.github || 'https://github.com/KOWSEKHAN',
        linkedin: socials.linkedin || 'https://www.linkedin.com/in/kowsekhan-k-r-',
        youtube: socials.youtube || ''
      },
      email
    },
    homePage: {
      badgeText: 'Data Analyst & Solutions Developer',
      headlinePrefix: 'I turn data into',
      headlineAccent1: 'intelligence',
      headlineMiddle: '— and intelligence into',
      headlineAccent2: 'solutions that matter',
      bio: `${personalInfo.bio || ''} Grounded in statistical rigor, exploratory analytics, and machine learning, with practical engineering capability to deliver deployable systems.`.trim(),
      anchorTags: ['SQL & Power BI', 'Data Modeling & DAX', 'Python & ML Workflows'],
      primaryCtaText: 'Explore My Projects',
      primaryCtaLink: '/projects',
      secondaryCtaText: 'View Skills & Toolbox',
      secondaryCtaLink: '/skills',
      portrait: personalInfo.portrait || '/assets/profile/Personal-portrait-cutout.png',
      portraitAlt: `${ownerName} - Data Analyst`,
      showHero: true,
      strengthsSection: {
        badge: 'Specialization & Core Architecture',
        title: 'Prioritized Technical Strengths',
        subtitle:
          'A balanced professional profile giving highest priority to Data Analytics and exploratory insight, supported by intelligent machine learning models and robust software engineering.',
        visible: true,
        cards: DEFAULT_STRENGTH_CARDS
      },
      certificationsSection: {
        badge: 'Verified Credentials',
        title: 'Verified Certifications',
        subtitle:
          'Accredited credentials and coursework supporting analytical rigor, data mining, and machine learning workflows.',
        visible: true
      },
      feedSection: {
        badge: 'Activity & Updates',
        title: 'Feed',
        subtitle:
          'Updates on data analytics learning, research insights, technical experiments, ongoing projects, and milestones.',
        visible: true
      },
      contactTeaser: {
        eyebrow: 'Ready to Collaborate',
        title: 'Looking for a Data Analyst who can translate numbers into actionable impact?',
        description:
          'I am actively seeking roles where rigorous analytical thinking, predictive modelling, and disciplined execution can move the needle.',
        primaryButtonText: `Email ${email}`,
        secondaryButtonText: 'Complete Contact Options',
        secondaryButtonLink: '/contact',
        visible: true
      },
      sectionOrder: ['hero', 'strengths', 'certifications', 'feed', 'contactTeaser']
    },
    aboutPage: {
      badge: 'Professional Profile',
      title: 'Analytical Precision, Practical Solutions',
      description:
        'A look into my academic background, analytical methodology, and motivation for turning complex data into clear operational decisions.',
      portrait: personalInfo.aboutPortrait || '/assets/profile/about-profile.png',
      portraitAlt: `${ownerName} - Professional Profile`,
      roleLabel: 'Data Analyst & AI/DS Engineer',
      philosophyTitle: 'Analytical Philosophy',
      philosophyQuote:
        '"Data analysis is more than calculating aggregates — it is the discipline of questioning assumptions, verifying data integrity at the grain, and creating visualizations that answer the underlying decision question immediately."',
      showPortrait: true,
      showPhilosophy: true,
      sections: [
        {
          id: 'about-focus',
          title: 'My Technical Focus',
          icon: 'BarChart3',
          visible: true,
          paragraphs: [
            'I am an undergraduate in Artificial Intelligence and Data Science at Kalaignar Karunanidhi Institute of Technology (KIT) in Coimbatore, graduating in 2026. My academic journey and project work are centered around one primary passion: transforming structured and unstructured datasets into clear, actionable intelligence.',
            'While my degree covers the full spectrum of machine learning and modern computing, I have deliberately shaped my portfolio to emphasize Data Analytics first. I believe that before any machine learning algorithm is trained, an organization must truly understand its data through rigorous exploratory analysis, metric definition, and transparent dimensional modeling.'
          ],
          cards: []
        },
        {
          id: 'about-ml',
          title: 'How Analytics Meets Machine Learning',
          icon: 'Cpu',
          visible: true,
          paragraphs: [
            'My background in Data Science and Machine Learning strengthens my analytical capabilities. When analyzing customer retention or vehicular telemetry, I look beyond simple historical averages:'
          ],
          cards: [
            {
              title: 'Feature Engineering',
              description: 'Deriving meaningful interaction variables and temporal ratios rather than relying on raw numbers.'
            },
            {
              title: 'Model Validation',
              description: 'Preventing data leakage and verifying true generalizability using cross-validation and confusion matrices.'
            },
            {
              title: 'Dimensional Schemas',
              description: 'Structuring Star and Galaxy schemas in Power BI and SQL to deliver sub-second report responsiveness.'
            },
            {
              title: 'Production Delivery',
              description: 'Wrapping analytical models in REST APIs and React frontends so stakeholders can use them effortlessly.'
            }
          ]
        },
        {
          id: 'about-swe',
          title: 'Software Development as an Enabler',
          icon: 'Code2',
          visible: true,
          paragraphs: [
            'I do not position myself as a pure software architect; rather, software development is my supporting instrument. By knowing Python, React, JavaScript, and backend frameworks like Django REST and Node.js, I can bridge the gap between a standalone Jupyter notebook and an interactive production dashboard.',
            'Whether building an interactive execution tracer like the Python Code Visualizer or a fleet monitoring UI for predictive tyre analytics, I build tools that make analytical findings directly usable.'
          ],
          cards: []
        }
      ]
    },
    homeFeed: [],
    resumeSettings: {
      badge: 'Verified Credentials',
      title: 'Resume & Certifications',
      description:
        'Comprehensive summary of formal education, accredited machine learning and data mining certifications, and core competencies.',
      profileHeaderTitle: 'Official Profile & Curriculum Vitae',
      profileHeaderSubtitle: 'Data Analyst Profile • Updated for 2026 Graduating Cohort',
      resumeUrl: '/assets/resume.pdf',
      downloadFilename: 'Kowsekhan_KR_Resume.pdf',
      showEducation: true,
      showCertifications: true,
      showCompetencies: true,
      educationRecords: [
        {
          id: 'edu-kit-btech',
          degree: edu.degree || 'B.Tech — Artificial Intelligence and Data Science',
          institution: edu.institution || 'Kalaignar Karunanidhi Institute of Technology (KIT)',
          batch: edu.batch || '2022–2026',
          location: edu.location || 'Coimbatore, Tamil Nadu',
          verifiedGpa: edu.verifiedGpa || '8.36 (Semester 8 GPA)',
          cgpaNote:
            edu.cgpaNote ||
            'Provisional academic record verifies Semester 8 GPA of 8.36 with strong analytical and core computing coursework.',
          visible: true
        }
      ]
    },
    contactSettings: {
      badge: 'Direct Inquiry',
      title: 'Get in Touch',
      description:
        'Whether you have an opportunity in Data Analytics, a technical question about one of my predictive projects, or an analytical collaboration in mind, I look forward to connecting.',
      email,
      location: 'Coimbatore, Tamil Nadu, India',
      timezone: 'Indian Standard Time (IST / UTC+5:30)',
      github: socials.github || 'https://github.com/KOWSEKHAN',
      linkedin: socials.linkedin || 'https://www.linkedin.com/in/kowsekhan-k-r-',
      youtube: socials.youtube || '',
      extraLinks: [],
      composerHeading: 'Send a Structured Message',
      composerDescription:
        'This form prepares your message and opens your default mail client directly with all fields formatted. No mock forms that silently drop submissions.',
      ctaButtonText: 'Open in Email Client to Send',
      showComposer: true,
      showSocials: true,
      showLocation: true
    },
    certifications: (existingCerts || []).map((cert, idx) => ({
      id: cert.id || `cert-${(cert.title || `item-${idx}`).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      title: cert.title || '',
      issuer: cert.issuer || '',
      category: cert.category || '',
      description: cert.description || '',
      status: cert.status || 'Verified Credential',
      publishStatus: cert.publishStatus || 'published',
      completionDate: cert.completionDate || '',
      credentialId: cert.credentialId || '',
      verificationUrl: cert.verificationUrl || '',
      certificateImage: cert.certificateImage || '',
      certificateImageAlt: cert.certificateImageAlt || (cert.title ? `${cert.title} certificate` : ''),
      organizationLogo: cert.organizationLogo || '',
      order: typeof cert.order === 'number' ? cert.order : idx + 1
    })),
    media: []
  };
}

// Initial seed data from verified portfolioData.js
async function getSeedData() {
  try {
    const portfolioModule = await import('../src/data/portfolioData.js');
    const personalInfo = portfolioModule.personalInfo || {};
    const existingCerts = portfolioModule.certificationsData || [];
    const v2 = buildDefaultV2Sections(personalInfo, existingCerts);

    return {
      schemaVersion: 2,
      projects: (portfolioModule.projectsData || []).map((p, idx) => ({
        ...p,
        order: typeof p.order === 'number' ? p.order : idx + 1,
        status: p.status || (p.visibility === false ? 'draft' : 'published'),
        thumbnail: p.thumbnail || '',
        screenshots: Array.isArray(p.screenshots) ? p.screenshots : []
      })),
      skills: portfolioModule.skillsData || [],
      journey: (portfolioModule.journeyMilestones || []).map((m, idx) => ({
        ...m,
        order: typeof m.order === 'number' ? m.order : idx + 1,
        visibility: m.visibility !== false
      })),
      personalInfo,
      timelineClosingStatement: portfolioModule.timelineClosingStatement || '',
      ...v2
    };
  } catch (err) {
    console.warn('[DB] Could not import seed data from portfolioData.js, using empty structure', err);
    const v2 = buildDefaultV2Sections({}, []);
    return {
      schemaVersion: 2,
      projects: [],
      skills: [],
      journey: [],
      personalInfo: {},
      timelineClosingStatement: '',
      ...v2
    };
  }
}

let supabaseDbCache = null;
let supabaseWriteQueue = Promise.resolve();

// Read database
export function readDb() {
  if (isSupabaseConfigured()) {
    return supabaseDbCache;
  }
  if (!fs.existsSync(DB_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[DB] Error reading portfolio-db.json:', err);
    return null;
  }
}

// Write database atomically (or serialized to Supabase JSONB)
export function writeDb(data) {
  if (isSupabaseConfigured()) {
    supabaseDbCache = data;
    const supabase = getSupabaseClient();
    supabaseWriteQueue = supabaseWriteQueue
      .then(async () => {
        const { error } = await supabase
          .from('portfolio_data')
          .update({ data, updated_at: new Date().toISOString() })
          .eq('id', PORTFOLIO_ROW_ID);
        if (error) {
          console.error('[DB] Supabase write error:', error.message);
        }
      })
      .catch((err) => {
        console.error('[DB] Supabase write queue error:', err.message);
      });
    return true;
  }

  try {
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempFile, DB_FILE);
    return true;
  } catch (err) {
    console.error('[DB] Error writing portfolio-db.json:', err);
    return false;
  }
}

export function flushDbWrites() {
  return supabaseWriteQueue;
}

// Backward-compatible initialization & V2 migration
export async function initDb() {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    const { data: row, error } = await supabase
      .from('portfolio_data')
      .select('data')
      .eq('id', PORTFOLIO_ROW_ID)
      .maybeSingle();

    if (error) {
      throw new Error(`[DB] Failed to load portfolio_data from Supabase: ${error.message}`);
    }
    if (!row || !row.data) {
      throw new Error('[DB] Supabase portfolio_data row not found. Run "npm run migrate:supabase" first.');
    }
    supabaseDbCache = row.data;
  } else if (!fs.existsSync(DB_FILE)) {
    console.log('[DB] Initializing portfolio-db.json from verified portfolio data...');
    const seed = await getSeedData();
    writeDb(seed);
    console.log('[DB] Database seeded successfully.');
    return;
  }

  const current = readDb();
  if (!current) {
    console.error('[DB] Existing portfolio-db.json could not be parsed. Skipping destructive overwrite.');
    return;
  }

  let changed = false;
  const v2Defaults = buildDefaultV2Sections(current.personalInfo || {}, current.certifications || []);

  // Preserve all existing records while ensuring V2 fields exist
  const migrated = { ...current };

  if (!migrated.schemaVersion || migrated.schemaVersion < 2) {
    migrated.schemaVersion = 2;
    changed = true;
  }

  if (!Array.isArray(migrated.projects)) {
    migrated.projects = [];
    changed = true;
  } else {
    migrated.projects = migrated.projects.map((p, idx) => {
      const next = { ...p };
      if (typeof next.order !== 'number') {
        next.order = idx + 1;
        changed = true;
      }
      if (!next.status) {
        next.status = next.visibility === false ? 'draft' : 'published';
        changed = true;
      }
      if (next.thumbnail === undefined) {
        next.thumbnail = '';
        changed = true;
      }
      if (!Array.isArray(next.screenshots)) {
        next.screenshots = [];
        changed = true;
      }
      return next;
    });
  }

  if (!Array.isArray(migrated.skills)) {
    migrated.skills = [];
    changed = true;
  }

  if (!Array.isArray(migrated.journey)) {
    migrated.journey = [];
    changed = true;
  } else {
    migrated.journey = migrated.journey.map((m, idx) => {
      if (typeof m.order !== 'number') {
        changed = true;
        return { ...m, order: idx + 1 };
      }
      return m;
    });
  }

  // Upgrade certifications with canonical V2 fields without overwriting existing values
  if (!Array.isArray(migrated.certifications)) {
    migrated.certifications = [];
    changed = true;
  } else {
    migrated.certifications = migrated.certifications.map((cert, idx) => {
      const upgraded = {
        id: cert.id || `cert-${(cert.title || `item-${idx}`).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        title: cert.title || '',
        issuer: cert.issuer || '',
        category: cert.category || '',
        description: cert.description || '',
        status: cert.status || 'Verified Credential',
        publishStatus: cert.publishStatus || 'published',
        completionDate: cert.completionDate || '',
        credentialId: cert.credentialId || '',
        verificationUrl: cert.verificationUrl || '',
        certificateImage: cert.certificateImage || '',
        certificateImageAlt: cert.certificateImageAlt || (cert.title ? `${cert.title} certificate` : ''),
        organizationLogo: cert.organizationLogo || '',
        order: typeof cert.order === 'number' ? cert.order : idx + 1
      };
      if (JSON.stringify(upgraded) !== JSON.stringify(cert)) {
        changed = true;
      }
      return upgraded;
    });
  }

  // Add new V2 sections if absent
  for (const key of [
    'siteSettings',
    'homePage',
    'aboutPage',
    'homeFeed',
    'resumeSettings',
    'contactSettings',
    'media'
  ]) {
    if (migrated[key] === undefined) {
      migrated[key] = v2Defaults[key];
      changed = true;
    }
  }

  if (changed) {
    console.log('[DB] Applying backward-compatible V2 schema migration...');
    writeDb(migrated);
    console.log('[DB] V2 schema migration completed safely.');
  }
}

// ==========================================
// PROJECT HELPERS
// ==========================================
export function getProjects(onlyVisible = false) {
  const db = readDb();
  if (!db || !db.projects) return [];
  const sorted = [...db.projects].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  if (onlyVisible) {
    return sorted.filter(p => p.visibility !== false && p.status !== 'draft');
  }
  return sorted;
}

export function getProjectBySlug(slug) {
  const projects = getProjects(false);
  return projects.find(p => p.slug === slug || p.id === slug);
}

export function createProject(projectData) {
  const db = readDb();
  const id = projectData.id || projectData.slug || `proj-${Date.now()}`;
  const slug = projectData.slug || id;

  if (db.projects.some(p => p.slug === slug)) {
    throw new Error(`A project with slug "${slug}" already exists.`);
  }

  const links = projectData.links || {};
  const validatedLinks = {
    github: validateSafeUrl(links.github || ''),
    live: validateSafeUrl(links.live || ''),
    youtube: validateSafeUrl(links.youtube || '')
  };

  const status = normalizePublishStatus(projectData.status, projectData.visibility === false ? 'draft' : 'published');

  const newProject = {
    ...projectData,
    id,
    slug,
    links: validatedLinks,
    thumbnail: validateSafeUrl(projectData.thumbnail || '', { allowRelative: true }),
    screenshots: Array.isArray(projectData.screenshots)
      ? projectData.screenshots.map(s => ({
          url: validateSafeUrl(s.url || '', { allowRelative: true }),
          caption: sanitizeText(s.caption || '', 300),
          alt: sanitizeText(s.alt || '', 300)
        })).filter(s => s.url)
      : [],
    order: typeof projectData.order === 'number' ? projectData.order : db.projects.length + 1,
    status,
    visibility: status === 'published' && projectData.visibility !== false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.projects.unshift(newProject);
  writeDb(db);
  return newProject;
}

export function updateProject(id, updateData) {
  const db = readDb();
  const index = db.projects.findIndex(p => p.id === id || p.slug === id);
  if (index === -1) {
    throw new Error(`Project with ID "${id}" not found.`);
  }

  if (updateData.slug && updateData.slug !== db.projects[index].slug) {
    if (db.projects.some((p, i) => i !== index && p.slug === updateData.slug)) {
      throw new Error(`A project with slug "${updateData.slug}" already exists.`);
    }
  }

  const nextLinks = updateData.links ? {
    github: validateSafeUrl(updateData.links.github || ''),
    live: validateSafeUrl(updateData.links.live || ''),
    youtube: validateSafeUrl(updateData.links.youtube || '')
  } : db.projects[index].links;

  const nextStatus = updateData.status
    ? normalizePublishStatus(updateData.status)
    : (updateData.visibility === false ? 'draft' : (db.projects[index].status || 'published'));

  const updatedProject = {
    ...db.projects[index],
    ...updateData,
    links: nextLinks,
    thumbnail: updateData.thumbnail !== undefined
      ? validateSafeUrl(updateData.thumbnail || '', { allowRelative: true })
      : (db.projects[index].thumbnail || ''),
    screenshots: Array.isArray(updateData.screenshots)
      ? updateData.screenshots.map(s => ({
          url: validateSafeUrl(s.url || '', { allowRelative: true }),
          caption: sanitizeText(s.caption || '', 300),
          alt: sanitizeText(s.alt || '', 300)
        })).filter(s => s.url)
      : (db.projects[index].screenshots || []),
    status: nextStatus,
    visibility: updateData.visibility !== undefined ? updateData.visibility : nextStatus === 'published',
    updatedAt: new Date().toISOString()
  };

  db.projects[index] = updatedProject;
  writeDb(db);
  return updatedProject;
}

export function deleteProject(id) {
  const db = readDb();
  const initialLength = db.projects.length;
  db.projects = db.projects.filter(p => p.id !== id && p.slug !== id);
  if (db.projects.length === initialLength) {
    throw new Error(`Project with ID "${id}" not found.`);
  }
  writeDb(db);
  return true;
}

// ==========================================
// SKILLS HELPERS
// ==========================================
export function getSkills() {
  const db = readDb();
  return db && db.skills ? db.skills : [];
}

export function updateSkillsCategories(newSkillsData) {
  const db = readDb();
  db.skills = newSkillsData;
  writeDb(db);
  return db.skills;
}

// ==========================================
// JOURNEY HELPERS
// ==========================================
export function getJourney(onlyVisible = false) {
  const db = readDb();
  if (!db || !db.journey) return [];
  const list = [...db.journey].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  return onlyVisible ? list.filter(m => m.visibility !== false) : list;
}

export function updateJourneyMilestones(newMilestones) {
  const db = readDb();
  db.journey = newMilestones.map((m, idx) => ({ ...m, order: idx + 1 }));
  writeDb(db);
  return db.journey;
}

export function createJourneyMilestone(milestoneData) {
  const db = readDb();
  const id = milestoneData.id || `milestone-${Date.now()}`;
  const newMilestone = {
    ...milestoneData,
    id,
    frontAsset: validateSafeUrl(milestoneData.frontAsset || '', { allowRelative: true }),
    revealAsset: validateSafeUrl(milestoneData.revealAsset || '', { allowRelative: true }),
    order: typeof milestoneData.order === 'number' ? milestoneData.order : db.journey.length + 1,
    visibility: milestoneData.visibility !== false
  };
  db.journey.push(newMilestone);
  writeDb(db);
  return newMilestone;
}

export function updateJourneyMilestone(id, updateData) {
  const db = readDb();
  const index = db.journey.findIndex(m => m.id === id);
  if (index === -1) {
    throw new Error(`Milestone with ID "${id}" not found.`);
  }
  db.journey[index] = {
    ...db.journey[index],
    ...updateData,
    frontAsset: updateData.frontAsset !== undefined
      ? validateSafeUrl(updateData.frontAsset || '', { allowRelative: true })
      : db.journey[index].frontAsset,
    revealAsset: updateData.revealAsset !== undefined
      ? validateSafeUrl(updateData.revealAsset || '', { allowRelative: true })
      : db.journey[index].revealAsset
  };
  writeDb(db);
  return db.journey[index];
}

export function deleteJourneyMilestone(id) {
  const db = readDb();
  const initialLen = db.journey.length;
  db.journey = db.journey.filter(m => m.id !== id);
  if (db.journey.length === initialLen) {
    throw new Error(`Milestone with ID "${id}" not found.`);
  }
  writeDb(db);
  return true;
}

// ==========================================
// HOME FEED HELPERS
// ==========================================
export function getFeed(onlyPublished = false) {
  const db = readDb();
  const list = db && Array.isArray(db.homeFeed) ? [...db.homeFeed] : [];
  list.sort((a, b) => {
    const orderDiff = (a.order ?? 999) - (b.order ?? 999);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.publishedAt || b.createdAt || 0) - new Date(a.publishedAt || a.createdAt || 0);
  });
  return onlyPublished ? list.filter(item => item.status === 'published') : list;
}

function sanitizeFeedItem(data, existing = null, defaultOrder = 1) {
  const title = sanitizeText(data.title ?? existing?.title ?? '', 200).trim();
  const shortDescription = sanitizeText(data.shortDescription ?? existing?.shortDescription ?? '', 500).trim();
  const content = sanitizeText(data.content ?? existing?.content ?? '', 20000).trim();
  const rawYoutube = data.youtubeUrl !== undefined ? data.youtubeUrl : (existing?.youtubeUrl || '');
  const youtubeUrl = rawYoutube ? validateSafeUrl(rawYoutube) : '';
  const youtubeId = youtubeUrl ? extractYouTubeId(youtubeUrl) : null;

  const images = Array.isArray(data.images)
    ? data.images
        .map(img => ({
          url: validateSafeUrl(img.url || '', { allowRelative: true }),
          caption: sanitizeText(img.caption || '', 300),
          alt: sanitizeText(img.alt || '', 300)
        }))
        .filter(img => img.url)
    : (existing?.images || []);

  if (!title && !shortDescription && !content && images.length === 0 && !youtubeId) {
    throw new Error('A Feed entry must contain at least text, an image, or a valid YouTube video.');
  }

  return {
    id: existing?.id || data.id || `feed-${Date.now()}-${Math.round(Math.random() * 1000)}`,
    title,
    shortDescription,
    content,
    images,
    youtubeUrl,
    youtubeId,
    category: sanitizeText(data.category ?? existing?.category ?? 'Update', 80).trim(),
    tags: Array.isArray(data.tags)
      ? [...new Set(data.tags.map(t => sanitizeText(t, 50).trim()).filter(Boolean))]
      : (existing?.tags || []),
    publishedAt: data.publishedAt ?? existing?.publishedAt ?? new Date().toISOString().slice(0, 10),
    order: typeof data.order === 'number' ? data.order : (existing?.order ?? defaultOrder),
    status: normalizePublishStatus(data.status ?? existing?.status, 'draft'),
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export function createFeedItem(data) {
  const db = readDb();
  if (!Array.isArray(db.homeFeed)) db.homeFeed = [];
  const item = sanitizeFeedItem(data, null, db.homeFeed.length + 1);
  db.homeFeed.unshift(item);
  writeDb(db);
  return item;
}

export function updateFeedItem(id, data) {
  const db = readDb();
  if (!Array.isArray(db.homeFeed)) db.homeFeed = [];
  const idx = db.homeFeed.findIndex(f => f.id === id);
  if (idx === -1) {
    throw new Error(`Feed item with ID "${id}" not found.`);
  }
  const updated = sanitizeFeedItem(data, db.homeFeed[idx], idx + 1);
  db.homeFeed[idx] = updated;
  writeDb(db);
  return updated;
}

export function reorderFeedItems(orderedIds) {
  const db = readDb();
  if (!Array.isArray(db.homeFeed)) return [];
  const map = new Map(db.homeFeed.map(item => [item.id, item]));
  const reordered = [];
  orderedIds.forEach((id, idx) => {
    const item = map.get(id);
    if (item) {
      reordered.push({ ...item, order: idx + 1 });
      map.delete(id);
    }
  });
  for (const remaining of map.values()) {
    reordered.push({ ...remaining, order: reordered.length + 1 });
  }
  db.homeFeed = reordered;
  writeDb(db);
  return reordered;
}

export function deleteFeedItem(id) {
  const db = readDb();
  if (!Array.isArray(db.homeFeed)) throw new Error('Feed list not found.');
  const before = db.homeFeed.length;
  db.homeFeed = db.homeFeed.filter(f => f.id !== id);
  if (db.homeFeed.length === before) {
    throw new Error(`Feed item with ID "${id}" not found.`);
  }
  writeDb(db);
  return true;
}

// ==========================================
// CERTIFICATIONS HELPERS (CANONICAL)
// ==========================================
export function getCertifications(onlyPublished = false) {
  const db = readDb();
  const list = db && Array.isArray(db.certifications) ? [...db.certifications] : [];
  list.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  return onlyPublished ? list.filter(c => c.publishStatus !== 'draft') : list;
}

function sanitizeCertification(data, existing = null, defaultOrder = 1) {
  const title = sanitizeText(data.title ?? existing?.title ?? '', 200).trim();
  const issuer = sanitizeText(data.issuer ?? existing?.issuer ?? '', 200).trim();
  if (!title) throw new Error('Certification title is required.');
  if (!issuer) throw new Error('Issuing organization is required.');

  return {
    id: existing?.id || data.id || `cert-${Date.now()}-${Math.round(Math.random() * 1000)}`,
    title,
    issuer,
    category: sanitizeText(data.category ?? existing?.category ?? '', 120).trim(),
    description: sanitizeText(data.description ?? existing?.description ?? '', 2000).trim(),
    status: sanitizeText(data.status ?? existing?.status ?? 'Verified Credential', 80).trim(),
    publishStatus: normalizePublishStatus(
      data.publishStatus ?? (data.visibility === false || data.status === 'draft' ? 'draft' : existing?.publishStatus),
      'published'
    ),
    completionDate: sanitizeText(data.completionDate ?? existing?.completionDate ?? '', 80).trim(),
    credentialId: sanitizeText(data.credentialId ?? existing?.credentialId ?? '', 120).trim(),
    verificationUrl: validateSafeUrl(data.verificationUrl ?? existing?.verificationUrl ?? ''),
    certificateImage: validateSafeUrl(data.certificateImage ?? existing?.certificateImage ?? '', { allowRelative: true }),
    certificateImageAlt: sanitizeText(
      data.certificateImageAlt ?? existing?.certificateImageAlt ?? `${title} certificate`,
      300
    ).trim(),
    organizationLogo: validateSafeUrl(data.organizationLogo ?? existing?.organizationLogo ?? '', { allowRelative: true }),
    order: typeof data.order === 'number' ? data.order : (existing?.order ?? defaultOrder),
    updatedAt: new Date().toISOString()
  };
}

export function createCertification(data) {
  const db = readDb();
  if (!Array.isArray(db.certifications)) db.certifications = [];
  const item = sanitizeCertification(data, null, db.certifications.length + 1);
  db.certifications.push(item);
  writeDb(db);
  return item;
}

export function updateCertification(id, data) {
  const db = readDb();
  if (!Array.isArray(db.certifications)) db.certifications = [];
  const idx = db.certifications.findIndex(c => c.id === id);
  if (idx === -1) {
    throw new Error(`Certification with ID "${id}" not found.`);
  }
  const updated = sanitizeCertification(data, db.certifications[idx], idx + 1);
  db.certifications[idx] = updated;
  writeDb(db);
  return updated;
}

export function reorderCertifications(orderedIds) {
  const db = readDb();
  if (!Array.isArray(db.certifications)) return [];
  const map = new Map(db.certifications.map(c => [c.id, c]));
  const reordered = [];
  orderedIds.forEach((id, idx) => {
    const c = map.get(id);
    if (c) {
      reordered.push({ ...c, order: idx + 1 });
      map.delete(id);
    }
  });
  for (const remaining of map.values()) {
    reordered.push({ ...remaining, order: reordered.length + 1 });
  }
  db.certifications = reordered;
  writeDb(db);
  return reordered;
}

export function deleteCertification(id) {
  const db = readDb();
  if (!Array.isArray(db.certifications)) throw new Error('Certifications list not found.');
  const before = db.certifications.length;
  db.certifications = db.certifications.filter(c => c.id !== id);
  if (db.certifications.length === before) {
    throw new Error(`Certification with ID "${id}" not found.`);
  }
  writeDb(db);
  return true;
}

// ==========================================
// PAGE SETTINGS & GLOBAL CONFIG HELPERS
// ==========================================
export function getSection(key) {
  const db = readDb();
  return db ? db[key] : null;
}

export function updateHomePage(payload) {
  const db = readDb();
  const allowedOrder = ['hero', 'strengths', 'certifications', 'feed', 'contactTeaser'];
  const current = db.homePage || {};
  const next = {
    ...current,
    ...payload,
    portrait: payload.portrait !== undefined
      ? validateSafeUrl(payload.portrait, { allowRelative: true })
      : current.portrait,
    primaryCtaLink: payload.primaryCtaLink !== undefined
      ? validateSafeUrl(payload.primaryCtaLink, { allowRelative: true })
      : current.primaryCtaLink,
    secondaryCtaLink: payload.secondaryCtaLink !== undefined
      ? validateSafeUrl(payload.secondaryCtaLink, { allowRelative: true })
      : current.secondaryCtaLink,
    sectionOrder: Array.isArray(payload.sectionOrder)
      ? payload.sectionOrder.filter(s => allowedOrder.includes(s))
      : current.sectionOrder
  };
  db.homePage = next;
  if (db.personalInfo && next.portrait) {
    db.personalInfo.portrait = next.portrait;
  }
  writeDb(db);
  return db.homePage;
}

export function updateAboutPage(payload) {
  const db = readDb();
  const current = db.aboutPage || {};
  const next = {
    ...current,
    ...payload,
    portrait: payload.portrait !== undefined
      ? validateSafeUrl(payload.portrait, { allowRelative: true })
      : current.portrait
  };
  db.aboutPage = next;
  if (db.personalInfo && next.portrait) {
    db.personalInfo.aboutPortrait = next.portrait;
  }
  writeDb(db);
  return db.aboutPage;
}

export function updateResumeSettings(payload) {
  const db = readDb();
  const current = db.resumeSettings || {};
  const next = {
    ...current,
    ...payload,
    resumeUrl: payload.resumeUrl !== undefined
      ? validateSafeUrl(payload.resumeUrl, { allowRelative: true })
      : current.resumeUrl
  };
  db.resumeSettings = next;
  if (Array.isArray(next.educationRecords) && next.educationRecords[0] && db.personalInfo) {
    const primaryEdu = next.educationRecords[0];
    db.personalInfo.education = {
      degree: primaryEdu.degree,
      institution: primaryEdu.institution,
      location: primaryEdu.location,
      batch: primaryEdu.batch,
      verifiedGpa: primaryEdu.verifiedGpa,
      cgpaNote: primaryEdu.cgpaNote
    };
  }
  writeDb(db);
  return db.resumeSettings;
}

export function updateContactSettings(payload) {
  const db = readDb();
  const current = db.contactSettings || {};
  const next = {
    ...current,
    ...payload,
    github: payload.github !== undefined ? validateSafeUrl(payload.github) : current.github,
    linkedin: payload.linkedin !== undefined ? validateSafeUrl(payload.linkedin) : current.linkedin,
    youtube: payload.youtube !== undefined ? validateSafeUrl(payload.youtube) : current.youtube,
    extraLinks: Array.isArray(payload.extraLinks)
      ? payload.extraLinks
          .map(l => ({
            label: sanitizeText(l.label || '', 80).trim(),
            url: validateSafeUrl(l.url || '')
          }))
          .filter(l => l.label && l.url)
      : (current.extraLinks || [])
  };
  db.contactSettings = next;
  if (db.personalInfo) {
    db.personalInfo.email = next.email || db.personalInfo.email;
    db.personalInfo.socials = {
      github: next.github,
      linkedin: next.linkedin,
      youtube: next.youtube || null,
      email: next.email || db.personalInfo.email
    };
  }
  writeDb(db);
  return db.contactSettings;
}

export function updateSiteSettings(payload) {
  const db = readDb();
  const current = db.siteSettings || {};
  const next = {
    ...current,
    ...payload,
    socials: payload.socials
      ? {
          github: validateSafeUrl(payload.socials.github || ''),
          linkedin: validateSafeUrl(payload.socials.linkedin || ''),
          youtube: validateSafeUrl(payload.socials.youtube || '')
        }
      : current.socials
  };
  db.siteSettings = next;
  if (db.personalInfo) {
    db.personalInfo.name = next.ownerName || db.personalInfo.name;
    db.personalInfo.role = next.role || db.personalInfo.role;
    db.personalInfo.tagline = next.tagline || db.personalInfo.tagline;
    db.personalInfo.email = next.email || db.personalInfo.email;
    db.personalInfo.availability = next.availability || db.personalInfo.availability;
    if (next.socials) {
      db.personalInfo.socials = {
        ...next.socials,
        youtube: next.socials.youtube || null,
        email: next.email || db.personalInfo.email
      };
    }
  }
  writeDb(db);
  return db.siteSettings;
}

// ==========================================
// SHARED MEDIA LIBRARY & SAFE REFERENCE TRACKING
// ==========================================
export function recordUploadedMedia(fileInfo) {
  const db = readDb();
  if (!Array.isArray(db.media)) db.media = [];
  const entry = {
    id: `media-${Date.now()}-${Math.round(Math.random() * 1000)}`,
    url: fileInfo.url,
    filename: fileInfo.filename,
    originalName: fileInfo.originalName,
    mimeType: fileInfo.mimeType,
    size: fileInfo.size,
    uploadedAt: new Date().toISOString()
  };
  db.media.unshift(entry);
  writeDb(db);
  return entry;
}

export function findMediaReferences(targetUrl) {
  const db = readDb();
  const refs = [];
  if (!db || !targetUrl) return refs;

  if (db.homePage?.portrait === targetUrl) refs.push('Home Page (Hero Portrait)');
  if (db.aboutPage?.portrait === targetUrl) refs.push('About Page (Profile Image)');

  (db.homeFeed || []).forEach(item => {
    if ((item.images || []).some(img => img.url === targetUrl)) {
      refs.push(`Feed: ${item.title || item.id}`);
    }
  });

  (db.certifications || []).forEach(cert => {
    if (cert.certificateImage === targetUrl || cert.organizationLogo === targetUrl) {
      refs.push(`Certification: ${cert.title}`);
    }
  });

  (db.projects || []).forEach(proj => {
    if (proj.thumbnail === targetUrl || (proj.screenshots || []).some(s => s.url === targetUrl)) {
      refs.push(`Project: ${proj.title}`);
    }
  });

  (db.journey || []).forEach(m => {
    if (m.frontAsset === targetUrl || m.revealAsset === targetUrl) {
      refs.push(`Journey: ${m.title}`);
    }
  });

  if (db.resumeSettings?.resumeUrl === targetUrl) {
    refs.push('Resume Document');
  }

  return refs;
}

function guessMimeFromExt(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.gif') return 'image/gif';
  if (ext === '.pdf') return 'application/pdf';
  return 'application/octet-stream';
}

export async function getMediaLibrary() {
  const db = readDb();
  const metadataByUrl = new Map((db?.media || []).map(m => [m.url, m]));
  const items = [];

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    const { data: files, error } = await supabase.storage
      .from(SUPABASE_BUCKET)
      .list('', { limit: 500, sortBy: { column: 'created_at', order: 'desc' } });

    if (!error && Array.isArray(files)) {
      for (const file of files) {
        if (!file.name || file.name === '.emptyFolderPlaceholder') continue;
        const { data: pub } = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(file.name);
        const url = pub?.publicUrl || '';
        if (!url) continue;
        const meta = metadataByUrl.get(url);
        const usedBy = findMediaReferences(url);

        items.push({
          id: meta?.id || `upload-${file.name}`,
          url,
          filename: file.name,
          originalName: meta?.originalName || file.name,
          mimeType: meta?.mimeType || file.metadata?.mimetype || guessMimeFromExt(file.name),
          size: meta?.size || file.metadata?.size || 0,
          uploadedAt: meta?.uploadedAt || file.created_at || new Date().toISOString(),
          source: 'upload',
          usedBy,
          inUse: usedBy.length > 0
        });
      }
    }
  }

  const folders = [
    ...(isSupabaseConfigured() ? [] : [{ dir: UPLOAD_DIR, prefix: '/assets/uploads', source: 'upload' }]),
    { dir: path.join(ROOT_DIR, 'public', 'assets', 'profile'), prefix: '/assets/profile', source: 'system' },
    { dir: path.join(ROOT_DIR, 'public', 'assets', 'journey'), prefix: '/assets/journey', source: 'system' }
  ];

  for (const { dir, prefix, source } of folders) {
    if (!fs.existsSync(dir)) continue;
    for (const filename of fs.readdirSync(dir)) {
      const fullPath = path.join(dir, filename);
      const stat = fs.statSync(fullPath);
      if (!stat.isFile()) continue;
      const url = `${prefix}/${filename}`;
      const meta = metadataByUrl.get(url);
      const usedBy = findMediaReferences(url);

      items.push({
        id: meta?.id || `${source}-${filename}`,
        url,
        filename,
        originalName: meta?.originalName || filename,
        mimeType: meta?.mimeType || guessMimeFromExt(filename),
        size: stat.size,
        uploadedAt: meta?.uploadedAt || stat.mtime.toISOString(),
        source,
        usedBy,
        inUse: usedBy.length > 0
      });
    }
  }

  items.sort((a, b) => {
    if (a.source !== b.source) return a.source === 'upload' ? -1 : 1;
    return new Date(b.uploadedAt) - new Date(a.uploadedAt);
  });

  return items;
}

export async function deleteMediaAsset(url) {
  if (!url || typeof url !== 'string') {
    throw new Error('Media URL is required.');
  }

  const supabasePrefix = `/storage/v1/object/public/${SUPABASE_BUCKET}/`;
  const isSupabaseUpload = isSupabaseConfigured() && url.includes(supabasePrefix);
  const isLocalUpload = url.startsWith('/assets/uploads/');

  if (!isSupabaseUpload && !isLocalUpload) {
    throw new Error('Core system profile and journey assets cannot be deleted from the Media Library.');
  }

  const refs = findMediaReferences(url);
  if (refs.length > 0) {
    throw new Error(`Cannot delete: media is currently referenced by ${refs.join(', ')}.`);
  }

  if (isSupabaseUpload) {
    const objectName = decodeURIComponent(url.split(supabasePrefix)[1] || '');
    if (!objectName || objectName.includes('..') || objectName.includes('/')) {
      throw new Error('Invalid Supabase storage object path.');
    }
    const supabase = getSupabaseClient();
    const { error } = await supabase.storage.from(SUPABASE_BUCKET).remove([objectName]);
    if (error) {
      throw new Error(`Failed to delete from Supabase Storage: ${error.message}`);
    }
  } else {
    const filename = path.basename(url);
    if (!filename || filename.includes('..') || url !== `/assets/uploads/${filename}`) {
      throw new Error('Invalid media path.');
    }
    const targetPath = path.resolve(UPLOAD_DIR, filename);
    if (!targetPath.startsWith(path.resolve(UPLOAD_DIR) + path.sep)) {
      throw new Error('Invalid file path outside upload directory.');
    }
    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
  }

  const db = readDb();
  if (Array.isArray(db.media)) {
    db.media = db.media.filter(m => m.url !== url);
    writeDb(db);
  }

  return true;
}
