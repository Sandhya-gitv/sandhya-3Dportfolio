export interface JourneyMilestone {
  id: string;
  title: string;
  organization: string;
  /** Editable date label — update with exact months/years anytime */
  period: string;
  category: 'Education' | 'Skills' | 'Experience' | 'Leadership' | 'Projects';
  description: string;
  accent: 'cyan' | 'teal' | 'purple';
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'btech-cse',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'L.D.A.H. Rajkiya Engineering College Mainpuri',
    period: 'Class of 2028',
    category: 'Education',
    description:
      'Pursuing undergraduate engineering studies in Computer Science while building a strong foundation in programming, logic, and data systems.',
    accent: 'cyan',
  },
  {
    id: 'analytics-skills',
    title: 'Development of Data Analytics Skills',
    organization: 'Self-Driven Learning & Practice',
    period: 'Ongoing',
    category: 'Skills',
    description:
      'Focused upskilling in SQL, Python, Microsoft Excel, Power BI, Statistics, Data Cleaning, Data Visualization, and Exploratory Data Analysis.',
    accent: 'teal',
  },
  {
    id: 'deloitte-simulation',
    title: 'Deloitte Australia Data Analytics Job Simulation',
    organization: 'Forage',
    period: '2026',
    category: 'Experience',
    description:
      'Completed industry-style data analytics simulation tasks exploring how datasets inform structured business decisions.',
    accent: 'purple',
  },
  {
    id: 'placement-coordinator',
    title: 'College Placement Coordinator',
    organization: 'L.D.A.H. Rajkiya Engineering College Mainpuri',
    period: 'Current Role',
    category: 'Leadership',
    description:
      'Serving as Placement Coordinator, supporting placement-related coordination, communication, and student-recruiter facilitation.',
    accent: 'cyan',
  },
  {
    id: 'technical-projects',
    title: 'Technical and Academic Projects',
    organization: 'Portfolio & Applied Practice',
    period: 'Ongoing',
    category: 'Projects',
    description:
      'Applying analytics and engineering principles across Netflix Data Analytics, Dynamic Train ETA Forecasting, and Aesthetic Pomodoro Timer.',
    accent: 'teal',
  },
];
