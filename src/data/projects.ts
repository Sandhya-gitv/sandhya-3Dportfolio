export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  focusAreas: string[];
  technologies: string[];
  visualKey: 'netflix' | 'train' | 'pomodoro' | 'lung-cnn';
  imageUrl: string;
  accent: 'cyan' | 'teal' | 'purple';
  /** Replace empty strings with your live demo and GitHub repository URLs when ready */
  liveUrl: string;
  githubUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'netflix-data-analytics',
    index: '01',
    title: 'Netflix Data Analytics',
    category: 'Business Intelligence & Visualization',
    description:
      'An analytical project focused on exploring Netflix content data and discovering insights through data visualization.',
    focusAreas: [
      'Exploring content distribution across formats and categories',
      'Building structured visual views in Power BI and Excel',
      'Turning raw catalog records into clear analytical takeaways',
    ],
    technologies: ['Power BI', 'Excel'],
    visualKey: 'netflix',
    imageUrl: '/projects/netflix-analytics.png',
    accent: 'cyan',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'dynamic-train-eta',
    index: '02',
    title: 'Dynamic Train ETA Forecasting',
    category: 'Machine Learning & Predictive Analysis',
    description:
      'A machine learning project focused on forecasting train arrival times using railway-related data.',
    focusAreas: [
      'Analyzing railway-related data for arrival time patterns',
      'Applying Python data workflows and machine learning concepts',
      'Framing real-world transit timing as an analytical forecasting problem',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis'],
    visualKey: 'train',
    imageUrl: '/projects/train-eta.jpg',
    accent: 'teal',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'aesthetic-pomodoro-timer',
    index: '03',
    title: 'Aesthetic Pomodoro Timer',
    category: 'Interactive Web Application',
    description:
      'A visually appealing productivity timer designed to support focused work sessions and effective time management.',
    focusAreas: [
      'Designing a calm, distraction-free session interface',
      'Managing timed focus and break intervals cleanly in React',
      'Crafting responsive styling and tactile visual feedback in CSS',
    ],
    technologies: ['React', 'JavaScript', 'CSS'],
    visualKey: 'pomodoro',
    imageUrl: '/projects/pomodoro-timer.jpg',
    accent: 'purple',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'lung-cancer-detection-cnn',
    index: '04',
    title: 'Lung Cancer Detection using CNN',
    category: 'Deep Learning & Medical Imaging',
    description:
      'A deep learning-based image classification project built to classify CT scan images into Normal, Benign, and Malignant categories.',
    focusAreas: [
      'CT scan image preprocessing and handling using OpenCV',
      'Deep learning classification across Normal, Benign, and Malignant classes',
      'Convolutional Neural Network (CNN) architecture built with TensorFlow/Keras',
    ],
    technologies: ['Python', 'TensorFlow/Keras', 'CNN', 'OpenCV'],
    visualKey: 'lung-cnn',
    imageUrl: '/projects/lung-cancer-cnn.jpg',
    accent: 'cyan',
    liveUrl: '',
    githubUrl: 'https://github.com/Sandhya-gitv/lung-cancer-detection-cnn',
  },
];
