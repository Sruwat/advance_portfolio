export const workCategories = ['Websites', 'E-commerce', 'Mobile Apps', 'SaaS'] as const;
export type WorkCategory = typeof workCategories[number];

export type WorkProject = {
  id: string;
  name: string;
  category: WorkCategory;
  label: string;
  summary: string;
  tone: 'violet' | 'blue' | 'mint' | 'gold' | 'rose';
  icon: 'bank' | 'build' | 'energy' | 'vehicle' | 'globe' | 'milk' | 'truck' | 'bag' | 'ai' | 'match' | 'rider' | 'people' | 'boxes' | 'pipeline' | 'docs';
  site?: string;
  domain?: string;
  casePath?: string;
  status?: string;
};

export const showcaseProjects: WorkProject[] = [
  { id: 'nxte-web', name: 'NXTE Mobility', category: 'Websites', label: 'Electric mobility', summary: 'Vehicle discovery and test-ride booking for an electric mobility brand.', tone: 'blue', icon: 'vehicle', site: 'https://nxtemobility.com' },
  { id: 'dis', name: 'Data Intelligence System', category: 'SaaS', label: 'Agentic RAG', summary: 'Document search and citation-backed answers for industrial teams.', tone: 'violet', icon: 'docs', casePath: '/project/document-intelligence' },
  { id: 'hrms', name: 'Aiwana HRMS', category: 'SaaS', label: 'People operations', summary: 'Attendance, leave and payroll software used in NXTMobility operations.', tone: 'violet', icon: 'people', casePath: '/project/hrms', site: 'https://hrms.aiwanasolution.com', status: 'In production' },
  { id: 'bcc', name: 'BCC Buildtech', category: 'Websites', label: 'Infrastructure', summary: 'A corporate website showcasing roads, bridges and infrastructure projects.', tone: 'gold', icon: 'build', site: 'https://bcc-buildtech.com' },
  { id: 'wheatraja', name: 'WheatRaja', category: 'E-commerce', label: 'Online store', summary: 'An e-commerce website for WheatRaja.', tone: 'gold', icon: 'bag', site: 'https://wheatraja.com' },
  { id: 'shffl', name: 'Shffl', category: 'Mobile Apps', label: 'Social discovery', summary: 'A vibe-matching app for finding people you click with.', tone: 'rose', icon: 'match' },
  { id: 'aura', name: 'Aura Fintec Services', category: 'Websites', label: 'Financial services', summary: 'A business website for Aura Fintec Services.', tone: 'mint', icon: 'bank', site: 'https://aurafintecservices.com' },
  { id: 'shubh', name: 'Shubh Power', category: 'Websites', label: 'Clean energy', summary: 'A website for solar power and EV charging services.', tone: 'gold', icon: 'energy', site: 'https://shubhpower.com' },
  { id: 'kwick', name: 'KWICK', category: 'Websites', label: 'Vehicle rental', summary: 'A mobility platform for vehicle rental and booking workflows.', tone: 'mint', icon: 'vehicle', site: 'https://kwick.in' },
  { id: 'iconica', name: 'Iconica Globex', category: 'Websites', label: 'Electric mobility', summary: 'An EV company website for vehicles, dealers, charging and test rides.', tone: 'blue', icon: 'globe', site: 'https://www.iconicaglobex.com' },
  { id: 'fresh-web', name: 'Fresh Day', category: 'Websites', label: 'Dairy brand', summary: 'The website for Fresh Day, a dairy farm brand.', tone: 'mint', icon: 'milk', domain: 'freshday.com', status: 'Site unavailable' },
  { id: 'weload-web', name: 'Weload24', category: 'Websites', label: 'Logistics', summary: 'The website for the Weload24 logistics platform.', tone: 'blue', icon: 'truck', domain: 'weload24.com', status: 'Site unavailable' },
  { id: 'aiwana', name: 'Aiwana Solution', category: 'Websites', label: 'AI & software', summary: 'The company website for Aiwana’s AI automation and software services.', tone: 'violet', icon: 'ai', site: 'https://aiwanasolution.com' },
  { id: 'astrink-web', name: 'Astrink', category: 'Websites', label: 'Product website', summary: 'A website for tattoo designs inspired by astrology.', tone: 'violet', icon: 'globe', site: 'https://astrink.com' },
  { id: 'goride', name: 'GoRidePE', category: 'Websites', label: 'EV mobility', summary: 'A mobility platform for customer discovery and booking.', tone: 'mint', icon: 'vehicle', site: 'https://goridepe.com' },
  { id: 'weload-customer', name: 'Weload24 Customer', category: 'Mobile Apps', label: 'Logistics / Customer', summary: 'The customer-facing app in the Weload24 logistics platform.', tone: 'blue', icon: 'truck' },
  { id: 'weload-rider', name: 'Weload24 Rider', category: 'Mobile Apps', label: 'Logistics / Rider', summary: 'A separate mobile app for Weload24 delivery riders.', tone: 'mint', icon: 'rider' },
  { id: 'fresh-app', name: 'Fresh Day App', category: 'Mobile Apps', label: 'Dairy e-commerce', summary: 'A mobile storefront for ordering products from the Fresh Day dairy farm.', tone: 'mint', icon: 'milk' },
  { id: 'nxte-app', name: 'NXTE Vehicle App', category: 'Mobile Apps', label: 'Connected vehicles', summary: 'A connected vehicle app for location, battery range and remote controls.', tone: 'blue', icon: 'vehicle', site: 'https://nxtemobility.com/technology' },
  { id: 'astrink-app', name: 'Astrink App', category: 'Mobile Apps', label: 'Mobile product', summary: 'Currently building the Astrink app. Targeting a production launch by December 17, 2026.', tone: 'violet', icon: 'ai', status: 'In development' },
  { id: 'erp', name: 'Aiwana ERP', category: 'SaaS', label: 'Business operations', summary: 'Purchase, inventory, production and finance software used at NXTMobility.', tone: 'blue', icon: 'boxes', casePath: '/project/erp', site: 'https://erp.aiwanasolution.com', status: 'In production' },
  { id: 'crm', name: 'Aiwana CRM', category: 'SaaS', label: 'Sales operations', summary: 'Lead capture, scoring, follow-up and pipeline management.', tone: 'rose', icon: 'pipeline', casePath: '/project/crm', domain: 'crm.aiwanasolution.com', status: 'Preview' },
];
