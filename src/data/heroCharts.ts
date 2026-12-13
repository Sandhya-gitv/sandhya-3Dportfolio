export type HeroChartVariant =
  | 'bar-cyan'
  | 'gauge-dial'
  | 'kpi-trend'
  | 'donut-ring'
  | 'histogram-pink'
  | 'kpi-dual-purple'
  | 'line-magenta'
  | 'bottom-bar-donut'
  | 'kpi-metric-badge';

export interface BarDatum {
  label: string;
  value: number;
  color: string;
}

export interface PieSliceDatum {
  label: string;
  percentage: number;
  color: string;
}

export interface LineSeriesPoint {
  period: string;
  primary: number;
  secondary: number;
}

export interface KpiStat {
  label: string;
  value: string;
  delta: string;
  note: string;
  accent: 'cyan' | 'teal' | 'purple' | 'magenta';
}

export interface HeroChartSpec {
  id: HeroChartVariant;
  moduleCode: string;
  title: string;
  chartType: 'Bar Chart' | 'Gauge Chart' | 'KPI Dashboard' | 'Donut Chart' | 'Line Chart' | 'Pie & Bar Matrix';
  subtitle: string;
  insight: string;
  sampleNotice: string;
  bars?: BarDatum[];
  highestCategory?: string;
  gaugePercent?: number;
  gaugeLabel?: string;
  kpis?: KpiStat[];
  slices?: PieSliceDatum[];
  secondarySlices?: PieSliceDatum[];
  linePoints?: LineSeriesPoint[];
  growthLabel?: string;
}

export const HERO_CHARTS: Record<HeroChartVariant, HeroChartSpec> = {
  'bar-cyan': {
    id: 'bar-cyan',
    moduleCode: 'HUD-01 // CATEGORY ANALYTICS',
    title: 'Analytical Workload Volume',
    chartType: 'Bar Chart',
    subtitle: 'Category-wise activity distribution across core analytical stages',
    insight: 'Highest-performing category: Python EDA (92 index units), leading SQL Querying by +8 units.',
    sampleNotice: 'Illustrative sample telemetry data for holographic preview',
    highestCategory: 'Python EDA (92)',
    bars: [
      { label: 'SQL', value: 84, color: '#38F2FF' },
      { label: 'Python EDA', value: 92, color: '#00C6B8' },
      { label: 'Power BI', value: 78, color: '#8065FF' },
      { label: 'Excel', value: 74, color: '#38F2FF' },
      { label: 'Cleaning', value: 88, color: '#00C6B8' },
      { label: 'ML Models', value: 66, color: '#8065FF' },
    ],
  },
  'gauge-dial': {
    id: 'gauge-dial',
    moduleCode: 'HUD-02 // PRECISION GAUGE',
    title: 'Pipeline Readiness Index',
    chartType: 'Gauge Chart',
    subtitle: 'Radial progress benchmark across data preparation and modeling stages',
    insight: '78% sample completion benchmark across structured cleaning, validation, and visualization steps.',
    sampleNotice: 'Illustrative sample gauge metric for holographic preview',
    gaugePercent: 78,
    gaugeLabel: 'Pipeline Readiness',
    kpis: [
      { label: 'Data Prep', value: '86%', delta: '+6%', note: 'Schema & null checks', accent: 'cyan' },
      { label: 'Visual Clarity', value: '81%', delta: '+9%', note: 'Dashboard layout', accent: 'teal' },
      { label: 'Validation', value: '72%', delta: '+4%', note: 'Cross-checks', accent: 'purple' },
    ],
  },
  'kpi-trend': {
    id: 'kpi-trend',
    moduleCode: 'HUD-03 // KPI TELEMETRY',
    title: 'Dataset Processing KPI Overview',
    chartType: 'KPI Dashboard',
    subtitle: 'Key analytical indicators with period-over-period directional deltas',
    insight: 'Sample record volume rose +14.2% while maintaining an 87.4% structural consistency score.',
    sampleNotice: 'Illustrative sample KPI telemetry for holographic preview',
    kpis: [
      { label: 'Records Indexed', value: '24.8K', delta: '+14.2%', note: 'Sample rows processed', accent: 'cyan' },
      { label: 'Quality Score', value: '87.4%', delta: '+3.8%', note: 'Clean non-null ratio', accent: 'teal' },
      { label: 'Active Dimensions', value: '42', delta: '+6', note: 'Tracked feature columns', accent: 'purple' },
    ],
    bars: [
      { label: 'P1', value: 48, color: '#38F2FF' },
      { label: 'P2', value: 62, color: '#8065FF' },
      { label: 'P3', value: 58, color: '#38F2FF' },
      { label: 'P4', value: 78, color: '#00C6B8' },
      { label: 'P5', value: 86, color: '#38F2FF' },
      { label: 'P6', value: 94, color: '#8065FF' },
    ],
  },
  'donut-ring': {
    id: 'donut-ring',
    moduleCode: 'HUD-04 // SEGMENT SPLIT',
    title: 'Analytical Layer Distribution',
    chartType: 'Donut Chart',
    subtitle: 'Proportional breakdown across exploration, modeling, and reporting layers',
    insight: 'Exploratory analysis and visualization together represent 80% of the sample analytical lifecycle.',
    sampleNotice: 'Illustrative sample distribution percentages',
    slices: [
      { label: 'Exploratory & Visualization', percentage: 52, color: '#38F2FF' },
      { label: 'Data Cleaning & SQL Prep', percentage: 28, color: '#FF5CA8' },
      { label: 'Predictive Modeling', percentage: 20, color: '#8065FF' },
    ],
  },
  'histogram-pink': {
    id: 'histogram-pink',
    moduleCode: 'HUD-05 // FREQUENCY SPECTRUM',
    title: 'Observation Density Distribution',
    chartType: 'Bar Chart',
    subtitle: 'Interval frequency across sample analytical cohorts',
    insight: 'Highest-performing interval: Bin B6 (198 sample observations), forming a clear right-leaning peak.',
    sampleNotice: 'Illustrative sample frequency histogram',
    highestCategory: 'Bin B6 (198)',
    bars: [
      { label: 'B1', value: 68, color: '#FF5CA8' },
      { label: 'B2', value: 102, color: '#38F2FF' },
      { label: 'B3', value: 134, color: '#FF5CA8' },
      { label: 'B4', value: 158, color: '#38F2FF' },
      { label: 'B5', value: 176, color: '#FF5CA8' },
      { label: 'B6', value: 198, color: '#38F2FF' },
      { label: 'B7', value: 164, color: '#FF5CA8' },
      { label: 'B8', value: 132, color: '#38F2FF' },
    ],
  },
  'kpi-metric-badge': {
    id: 'kpi-metric-badge',
    moduleCode: 'HUD-06 // SIGNAL STREAM',
    title: 'Real-Time Signal Throughput',
    chartType: 'KPI Dashboard',
    subtitle: 'High-frequency telemetry counters and pipeline stability metrics',
    insight: 'Sample signal throughput reached 142.6K events with +18.5% velocity gain and low variance.',
    sampleNotice: 'Illustrative sample KPI telemetry',
    kpis: [
      { label: 'Signals Parsed', value: '142.6K', delta: '+18.5%', note: 'Sample stream volume', accent: 'magenta' },
      { label: 'Schema Stability', value: '99.2%', delta: '+0.8%', note: 'Zero-error parse rate', accent: 'cyan' },
      { label: 'Batch Latency', value: '1.4s', delta: '-12%', note: 'Pipeline response', accent: 'teal' },
    ],
  },
  'kpi-dual-purple': {
    id: 'kpi-dual-purple',
    moduleCode: 'HUD-07 // INSIGHT STUDIO',
    title: 'Dual-Ring Telemetry Comparison',
    chartType: 'Donut Chart',
    subtitle: 'Parallel comparison of structured coverage vs exploratory workflows',
    insight: '80% structured reporting coverage paired with 20% raw exploratory discovery in sample mix.',
    sampleNotice: 'Illustrative sample dual-donut telemetry',
    slices: [
      { label: 'Structured Insights', percentage: 80, color: '#38F2FF' },
      { label: 'Ad-Hoc Exploration', percentage: 20, color: '#8065FF' },
    ],
    secondarySlices: [
      { label: 'Automated Dashboards', percentage: 64, color: '#FF5CA8' },
      { label: 'Manual Audit', percentage: 36, color: '#C084FC' },
    ],
  },
  'line-magenta': {
    id: 'line-magenta',
    moduleCode: 'HUD-08 // TREND SERIES',
    title: 'Multi-Series Growth Trajectory',
    chartType: 'Line Chart',
    subtitle: 'Comparative time-series trend across primary and baseline indicators',
    insight: 'Consistent upward momentum from Period 3 onward, delivering +32.4% sample cumulative growth.',
    sampleNotice: 'Illustrative sample time-series trend',
    growthLabel: '+32.4% Sample Growth',
    linePoints: [
      { period: 'M1', primary: 34, secondary: 28 },
      { period: 'M2', primary: 48, secondary: 36 },
      { period: 'M3', primary: 42, secondary: 52 },
      { period: 'M4', primary: 66, secondary: 46 },
      { period: 'M5', primary: 58, secondary: 72 },
      { period: 'M6', primary: 79, secondary: 64 },
      { period: 'M7', primary: 74, secondary: 86 },
      { period: 'M8', primary: 92, secondary: 82 },
    ],
  },
  'bottom-bar-donut': {
    id: 'bottom-bar-donut',
    moduleCode: 'HUD-09 // SEGMENT MATRIX',
    title: 'Segment Performance & Share Mix',
    chartType: 'Pie & Bar Matrix',
    subtitle: 'Combined bar comparison and proportional pie distribution across segments',
    insight: 'Segment D leads bar output (158 units), while Core Analytics accounts for 46% of total pie share.',
    sampleNotice: 'Illustrative sample combined analytics view',
    highestCategory: 'Segment D (158)',
    bars: [
      { label: 'Seg A', value: 86, color: '#38F2FF' },
      { label: 'Seg B', value: 112, color: '#00C6B8' },
      { label: 'Seg C', value: 98, color: '#38F2FF' },
      { label: 'Seg D', value: 158, color: '#00C6B8' },
      { label: 'Seg E', value: 132, color: '#38F2FF' },
    ],
    slices: [
      { label: 'Core Analytics', percentage: 46, color: '#38F2FF' },
      { label: 'Forecasting', percentage: 30, color: '#FF5CA8' },
      { label: 'Visual Reporting', percentage: 24, color: '#A855F7' },
    ],
  },
};

export const HERO_CHART_LIST: HeroChartSpec[] = Object.values(HERO_CHARTS);
