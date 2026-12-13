export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  type: 'Simulation' | 'Program' | 'Competition' | 'Learning Track';
  summary: string;
  /** Place certificate image inside public/certificates/ and set e.g. '/certificates/deloitte.png' */
  imageUrl: string;
  /** Add your verified credential URL when available */
  credentialUrl: string;
  accent: 'cyan' | 'teal' | 'purple';
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'deloitte-forage-2026',
    title: 'Deloitte Australia Data Analytics Job Simulation',
    issuer: 'Forage',
    dateLabel: '2026',
    type: 'Simulation',
    summary:
      'Completed practical data analytics simulation tasks reflecting real-world analytical problem framing and business insight communication.',
    imageUrl: '/certificates/deloitte-forage.png',
    credentialUrl: '',
    accent: 'cyan',
  },
  {
    id: 'infosys-pragati-cohort-9',
    title: 'Pragati: Path to Future — Cohort 9',
    issuer: 'Infosys Springboard',
    dateLabel: 'Cohort 9',
    type: 'Program',
    summary:
      'Selected cohort learning program focused on career readiness, technical growth, and professional skill building.',
    imageUrl: '/certificates/infosys-pragati.png',
    credentialUrl: '',
    accent: 'teal',
  },
  {
    id: 'quizoff-2026-ai',
    title: 'QuizOff 2026 AI Quiz Certificate',
    issuer: 'QuizOff 2026',
    dateLabel: '2026',
    type: 'Competition',
    summary:
      'Recognized participation and performance in an artificial intelligence knowledge assessment.',
    imageUrl: '/certificates/quizoff-2026.jpg',
    credentialUrl: '',
    accent: 'purple',
  },
  {
    id: 'microsoft-learn-achievements',
    title: 'Microsoft Learn Achievements',
    issuer: 'Microsoft Learn',
    dateLabel: 'Ongoing',
    type: 'Learning Track',
    summary:
      'Ongoing self-paced learning milestones across data analytics, cloud fundamentals, and modern technical tools.',
    imageUrl: '/certificates/microsoft-learn.png',
    credentialUrl: '',
    accent: 'cyan',
  },
];
