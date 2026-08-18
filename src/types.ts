export interface ProjectMeta {
  title: string;
  subtitle: string;
  clientBrand: string;
  industry: string;
  platform: string;
  services: string[];
  projectType: string;
  year: string;
  tags: string[];
}

export interface ProblemSolution {
  id: string;
  problem: string;
  problemDetail: string;
  frictionMetric: string;
  solution: string;
  solutionDetail: string;
  impactArea: string;
  iconName: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  keyLevers: string[];
}

export interface JourneyNode {
  id: string;
  stepNumber: number;
  label: string;
  stage: 'Discovery' | 'Engagement' | 'Conversion' | 'Retention';
  description: string;
  uxLever: string;
  automationTrigger: string;
  dataCaptured: string[];
  frictionFix: string;
  icon: string;
}

export interface StoreView {
  id: 'home' | 'collection' | 'pdp' | 'cart' | 'mobile';
  name: string;
  description: string;
  conversionFocus: string;
  uxDecisions: {
    title: string;
    description: string;
    croBenefit: string;
  }[];
}

export interface AutomationWorkflow {
  id: string;
  number: string;
  title: string;
  category: string;
  trigger: string;
  steps: {
    order: number;
    title: string;
    detail: string;
    tool: string;
    channel?: string;
  }[];
  logicRules: string[];
  projectedBenefit: string;
}

export interface AICapability {
  id: string;
  title: string;
  shortDesc: string;
  detailedHow: string;
  humanInTheLoop: string;
  sampleInput: string;
  sampleOutput: string;
  icon: string;
}

export interface BeforeAfterItem {
  id: string;
  area: string;
  before: {
    title: string;
    description: string;
    bottleneck: string;
  };
  after: {
    title: string;
    description: string;
    automation: string;
  };
  projectedOpportunity: string;
}

export interface KPIMetric {
  id: string;
  metric: string;
  targetBenchmark: string;
  measurementMethod: string;
  whyItMatters: string;
  monitoringCadence: string;
  category: 'Conversion' | 'Efficiency' | 'Retention' | 'Value';
}

export interface TechTool {
  name: string;
  category: 'Platform' | 'Automation' | 'Messaging & CRM' | 'AI & Intelligence' | 'Analytics';
  role: string;
  badge: string;
  description: string;
}
