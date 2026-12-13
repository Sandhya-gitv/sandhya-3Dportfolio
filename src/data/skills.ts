export type SkillAccent = 'cyan' | 'teal' | 'purple';

export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  accent: SkillAccent;
  iconKey:
    | 'sql'
    | 'excel'
    | 'powerbi'
    | 'statistics'
    | 'python'
    | 'c'
    | 'javascript'
    | 'html'
    | 'css'
    | 'react'
    | 'cleaning'
    | 'visualization'
    | 'eda';
}

export interface SkillCategory {
  id: string;
  title: string;
  tag: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    tag: '01 // ANALYTICAL CORE',
    skills: [
      {
        id: 'sql',
        name: 'SQL',
        subtitle: 'Querying, joins & relational exploration',
        accent: 'cyan',
        iconKey: 'sql',
      },
      {
        id: 'excel',
        name: 'Microsoft Excel',
        subtitle: 'Spreadsheets, formulas & pivot summaries',
        accent: 'teal',
        iconKey: 'excel',
      },
      {
        id: 'powerbi',
        name: 'Power BI',
        subtitle: 'Interactive dashboards & visual reporting',
        accent: 'cyan',
        iconKey: 'powerbi',
      },
      {
        id: 'statistics',
        name: 'Statistics',
        subtitle: 'Distributions, reasoning & analytical foundation',
        accent: 'purple',
        iconKey: 'statistics',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    tag: '02 // COMPUTATION',
    skills: [
      {
        id: 'python',
        name: 'Python',
        subtitle: 'Data workflows, scripting & ML exploration',
        accent: 'cyan',
        iconKey: 'python',
      },
      {
        id: 'c',
        name: 'C',
        subtitle: 'Structured programming & CS fundamentals',
        accent: 'purple',
        iconKey: 'c',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        subtitle: 'Interactive logic & dynamic browser apps',
        accent: 'teal',
        iconKey: 'javascript',
      },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    tag: '03 // INTERFACES',
    skills: [
      {
        id: 'html',
        name: 'HTML',
        subtitle: 'Semantic document architecture & accessibility',
        accent: 'teal',
        iconKey: 'html',
      },
      {
        id: 'css',
        name: 'CSS',
        subtitle: 'Responsive layouts, motion & modern styling',
        accent: 'cyan',
        iconKey: 'css',
      },
      {
        id: 'react',
        name: 'React',
        subtitle: 'Component-driven UI engineering',
        accent: 'purple',
        iconKey: 'react',
      },
    ],
  },
  {
    id: 'analytical-methods',
    title: 'Analytical Practices',
    tag: '04 // METHODOLOGY',
    skills: [
      {
        id: 'data-cleaning',
        name: 'Data Cleaning',
        subtitle: 'Preparing structured, reliable datasets',
        accent: 'teal',
        iconKey: 'cleaning',
      },
      {
        id: 'data-visualization',
        name: 'Data Visualization',
        subtitle: 'Communicating patterns with visual clarity',
        accent: 'cyan',
        iconKey: 'visualization',
      },
      {
        id: 'eda',
        name: 'Exploratory Data Analysis',
        subtitle: 'Uncovering trends, anomalies & relationships',
        accent: 'purple',
        iconKey: 'eda',
      },
    ],
  },
];
