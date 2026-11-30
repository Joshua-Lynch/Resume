import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  CommandLineIcon,
  ShieldCheckIcon,
  StarIcon,
  TrophyIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import {withBasePath} from '../config';
import heroImage from '../images/header-background.webp';
import chronoscapeRobloxImage from '../images/portfolio/chronoscape-roblox.jpg';
import emailBadgeImage from '../images/portfolio/email-badge-pipeline.jpg';
import chronoscapeImage from '../images/portfolio/project-chronoscape.jpg';
import perfectLapImage from '../images/portfolio/the-perfect-lap.jpg';
import remediationImage from '../images/portfolio/unwanted-software-remediation.jpg';
import profilepic from '../images/profilepic.jpg';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Contact details used across the site
 */
export const contactEmail = 'jolynch3502@gmail.com';
const githubUrl = 'https://github.com/Joshua-Lynch';
const linkedInUrl = 'https://www.linkedin.com/in/joshualynch24/';

/**
 * Downloadable resume. Put the PDF at public/Joshua_Lynch_Resume.pdf
 */
export const resumePdfHref = withBasePath('/Joshua_Lynch_Resume.pdf');

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Joshua Lynch | Systems Engineer',
  description:
    'Joshua Lynch is a systems engineer who automates IT and security operations with Python and PowerShell. Projects, resume and contact details.',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Joshua Lynch.`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I'm a <strong className="text-stone-100">Systems Engineer</strong> who automates IT and security operations
        with <strong className="text-stone-100">Python</strong> and{' '}
        <strong className="text-stone-100">PowerShell</strong>, supporting 12,000+ devices across 250+ healthcare
        facilities.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I like bridging automation and new ideas: finding the slow, manual process and building the tool that
        replaces it.
      </p>
    </>
  ),
  actions: [
    {
      href: resumePdfHref,
      text: 'Resume',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `I'm a systems engineer at a healthcare-focused managed service provider, where I support 12,000+
  devices and 20,000+ user accounts across 250+ facilities. The work I enjoy most is spotting the task a team keeps
  doing by hand and building the tool that does it for them. That's where my email-to-badge pipeline and my
  unwanted-software remediation script came from. Before that, I led a 9-person DevOps team at Fairleigh Dickinson
  University, built CI/CD pipelines with GitHub Actions and Jenkins, and captained our National Cyber League team.`,
  aboutItems: [
    {label: 'Role', text: 'Junior Systems Engineer, Network Doctor', Icon: BuildingOffice2Icon},
    {label: 'Study', text: 'M.S. Computer Science (Cybersecurity), FDU', Icon: AcademicCapIcon},
    {label: 'Focus', text: 'IT automation, security operations, local AI tools', Icon: CommandLineIcon},
    {label: 'Certification', text: 'Google Cybersecurity Professional', Icon: ShieldCheckIcon},
    {label: 'Leadership', text: 'National Cyber League Team Captain (top 14%)', Icon: TrophyIcon},
    {label: 'Award', text: "Dean's Award for Leadership and Service in CS", Icon: StarIcon},
  ],
};

/**
 * Skills section
 * Levels are out of 10. Adjust them to match how you'd rate yourself.
 */
export const skills: SkillGroup[] = [
  {
    name: 'Languages',
    skills: [
      {name: 'Python', level: 9},
      {name: 'PowerShell', level: 9},
      {name: 'Java', level: 7},
      {name: 'C++', level: 7},
      {name: 'SQL', level: 6},
      {name: 'Lua', level: 5},
    ],
  },
  {
    name: 'Systems and endpoint',
    skills: [
      {name: 'Active Directory / Entra ID', level: 8},
      {name: 'Microsoft 365 / Intune', level: 8},
      {name: 'ConnectWise / ImmyBot', level: 8},
      {name: 'Windows imaging / Azure AD join', level: 7},
      {name: 'Citrix', level: 6},
    ],
  },
  {
    name: 'Security',
    skills: [
      {name: 'Phishing triage', level: 8},
      {name: 'SentinelOne / Blackpoint', level: 7},
      {name: 'Log analysis and forensics', level: 6},
      {name: 'OSINT', level: 6},
    ],
  },
  {
    name: 'DevOps and tooling',
    skills: [
      {name: 'Git / GitHub Actions', level: 8},
      {name: 'Flask', level: 7},
      {name: 'Ollama (local LLMs)', level: 7},
      {name: 'Jenkins', level: 6},
      {name: 'Docker', level: 6},
      {name: 'AWS (EC2, S3)', level: 5},
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Email-to-Badge Pipeline',
    description:
      'Turns badge-request emails into print-ready ID badges. A local LLM (Ollama) extracts staff details, OpenCV crops each portrait, and anything uncertain goes to a review queue instead of being guessed. The version I led at work took each badge from 10 to 15 minutes of manual work to seconds and produced 100+ badges for 3 healthcare clients in its first month. This repo is a public rebuild with sample data and a full test suite.',
    url: 'https://github.com/Joshua-Lynch/email-badge-pipeline',
    image: emailBadgeImage,
  },
  {
    title: 'Unwanted Software Remediation',
    description:
      'A PowerShell tool that removes an unwanted program and everything it uses to come back (scheduled tasks, Run keys, per-user files), then re-scans to prove the cleanup worked. Data-driven targets, -WhatIf dry runs, RMM-friendly exit codes and Pester tests. The version I co-developed at work went to ~200 EDR-flagged endpoints and now runs as a monthly check across 12,000+ devices.',
    url: 'https://github.com/Joshua-Lynch/unwanted-software-remediation',
    image: remediationImage,
  },
  {
    title: 'Project: Chronoscape',
    description:
      'A ~2,600-line C++ time-travel RPG built with a team, with a command parser, an event bus, and quest and NPC systems, documented with Doxygen. I later rebuilt it for Roblox in Lua (next card).',
    url: 'https://github.com/Joshua-Lynch/ProjectChronoscape',
    image: chronoscapeImage,
  },
  {
    title: 'Chronoscape on Roblox',
    description:
      'The Roblox version of Chronoscape, rebuilt in Lua as a retro 8-bit RPG: turn-based battles with moves, items and level-ups, random encounters, NPC quests, a gear shop, character customization and a final boss, plus unlockable boss rush and speedrun modes. Plays on desktop and mobile.',
    url: 'https://www.roblox.com/games/132750570444182/Project-Chronoscape',
    image: chronoscapeRobloxImage,
  },
  {
    title: 'The Perfect Lap',
    description:
      'My senior project. Pulls real Formula 1 qualifying telemetry with FastF1, rebuilds each circuit from the car position data, and compares the real lap with a simulated one metre by metre: sector times, speed traces, the running gap and the corners where time is won. Python backend, React web app.',
    url: 'https://github.com/Joshua-Lynch/ThePerfectLap-SeniorProject',
    image: perfectLapImage,
  },
];

/**
 * Resume section
 */
const listClass = 'list-disc space-y-1 pl-5 text-left';

export const education: TimelineItem[] = [
  {
    date: 'Expected December 2026',
    location: 'Fairleigh Dickinson University',
    title: 'M.S. Computer Science (Cybersecurity)',
    content: <p>GPA 4.0.</p>,
  },
  {
    date: 'May 2026',
    location: 'Fairleigh Dickinson University',
    title: 'B.S. Computer Science, Minor in Mathematics',
    content: (
      <ul className={listClass}>
        <li>GPA 3.8.</li>
        <li>Dean's Award for Outstanding Leadership and Service in Computer Science.</li>
        <li>
          National Cyber League Team Captain (top 14% nationally; team strengths in log analysis, forensics, OSINT and
          password cracking).
        </li>
        <li>
          Sole student representative on FDU's Information Technology Advisory Committee for 2 years: brought student
          feedback to IT leadership to make ticketing faster and more accurate, named FredGPT (FDU's internal AI
          assistant) and helped shape its early requirements.
        </li>
      </ul>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'July 2026 - Present',
    location: 'Network Doctor',
    title: 'Junior Systems Engineer',
    content: (
      <ul className={listClass}>
        <li>
          Led development of a local Python pipeline that reads badge-request emails, extracts staff details with an
          on-prem LLM (Ollama) using JSON-schema structured output, and generates print-ready ID badges for 3
          healthcare clients: 100+ badges in its first month, and batches of 30 in about 10 minutes instead of 10 to
          15 minutes per badge.
        </li>
        <li>
          Worked with the team on OpenCV face detection with a fallback model, validation rules that route uncertain
          records to human review, and a Flask dashboard with Windows print-spooler integration that prevents
          duplicate prints.
        </li>
        <li>
          Co-developed a parameterized PowerShell remediation script that removes unwanted software and its
          persistence, deployed through ImmyBot to ~200 SentinelOne-flagged endpoints and then scheduled as a monthly
          check across all 12,000+ managed devices.
        </li>
        <li>
          Resolve 20+ tickets a day in ConnectWise for 12,000+ devices and 20,000+ user accounts across 250+ healthcare
          facilities: Active Directory, Entra ID / M365, Intune, Citrix and PointClickCare.
        </li>
        <li>
          Triage phishing reports and endpoint alerts from SentinelOne and Blackpoint; image and Azure-join devices.
        </li>
      </ul>
    ),
  },
  {
    date: 'August 2025 - May 2026',
    location: 'Fairleigh Dickinson University',
    title: 'Team Lead and Scrum Master, FDU DevOps Team',
    content: (
      <ul className={listClass}>
        <li>
          Led a 9-person team building FDUGames.org, a Java 21 / Spring Boot platform hosting Battleship and Wordle,
          running Agile sprints and writing Jira user stories with acceptance criteria.
        </li>
        <li>
          Built CI/CD with GitHub Actions on every push and PR, automated versioning, and a Jenkins pipeline deploying
          versioned builds to a live test server behind Nginx.
        </li>
        <li>Enforced quality gates with JUnit, JaCoCo coverage, Checkstyle, SpotBugs and PMD on every build.</li>
      </ul>
    ),
  },
  {
    date: 'January 2024 - May 2026',
    location: 'Fairleigh Dickinson University',
    title: 'Teaching and Lab Assistant, CS and Math Departments',
    content: (
      <p>
        Tutored students one-on-one and in labs across CS and math courses, helping them debug code and solve problem
        sets.
      </p>
    ),
  },
];

/**
 * Contact section
 */
export const contact: ContactSection = {
  headerText: 'Get in touch.',
  description:
    "I'm looking for roles in systems engineering, IT automation and software development, especially where automation meets new ideas. Email or LinkedIn is the fastest way to reach me.",
  items: [
    {
      type: ContactType.Email,
      text: contactEmail,
      href: `mailto:${contactEmail}`,
    },
    {
      type: ContactType.LinkedIn,
      text: 'joshualynch24',
      href: linkedInUrl,
    },
    {
      type: ContactType.Github,
      text: 'Joshua-Lynch',
      href: githubUrl,
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: githubUrl},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: linkedInUrl},
];
