import type { ProjectRecord, ScheduleTask, InventoryItem } from '../utils/portfolioMath';
import mccullochFrontElevation from '../assets/images/mcculloch/mcculloch-front-elevation.jpg';
import mccullochRearElevation from '../assets/images/mcculloch/mcculloch-rear-elevation.jpg';
import mccullochCoveredLoggia from '../assets/images/mcculloch/mcculloch-covered-loggia.jpg';
import mccullochPatioWalkway from '../assets/images/mcculloch/mcculloch-patio-walkway.jpg';
import mccullochBalconyTerrace from '../assets/images/mcculloch/mcculloch-balcony-terrace.jpg';
import atlantisExterior from '../assets/images/atlantis/atlantis-tower-exterior.jpg';
import atlantisInterior from '../assets/images/atlantis/atlantis-tower-interior.jpg';

export const SITE_SETTINGS = {
  brandName: 'Personal Build Manager',
  shortName: 'PBM',
  companyName: 'DPAnalytics Solutions LLC',
  logoPath: '/assets/aistudio/PBM-Logo_5cb62b6a.png',
  loginUrl: 'https://personalbuildmanager.com/',
  salesEmail: 'sales@personalbuildmanager.com',
  supportEmail: 'support@personalbuildmanager.com',
  generalEmail: 'hello@dpanalyticssolutions.com',
  location: 'Houston, Texas',
  copyrightYear: '2026',
};

export interface NavGroup {
  label: string;
  path: string;
  children?: { label: string; path: string; description: string }[];
}

export const PRIMARY_NAV: NavGroup[] = [
  {
    label: 'Platform',
    path: '/platform',
    children: [
      {
        label: 'Platform Overview',
        path: '/platform',
        description: 'How project setup feeds schedules, materials, expenditure, and BI.',
      },
      {
        label: 'Interactive Product Tour',
        path: '/platform/tour',
        description: 'Four guided workflows from portfolio dashboard to low-stock alerts.',
      },
      {
        label: 'Project Management',
        path: '/platform/project-management',
        description: 'Phases, milestones, and site-to-office progress tracking.',
      },
      {
        label: 'Task Management & Scheduling',
        path: '/platform/task-management-scheduling',
        description: 'Work breakdown, task owners, due dates, and overdue visibility.',
      },
      {
        label: 'Inventory Management',
        path: '/platform/inventory-management',
        description: 'Stock movements, site allocation, and scheduled threshold emails.',
      },
      {
        label: 'Expenditure & Cost Control',
        path: '/platform/cost-control',
        description: 'Budget and BOQ alignment with expenditure variance drill-through.',
      },
      {
        label: 'Automated Reporting',
        path: '/platform/automated-reporting',
        description: 'Progress, expenditure, and inventory reports assembled automatically.',
      },
      {
        label: 'Business Intelligence',
        path: '/platform/business-intelligence',
        description: 'In-app executive dashboards scoped securely to your organization.',
      },
      {
        label: 'Procurement',
        path: '/platform/procurement',
        description: 'Material requisitions, vendor purchase orders, approvals, and delivery tracking.',
      },
      {
        label: 'Document Management',
        path: '/platform/document-management',
        description: 'Centralized drawings, permits, specifications, and controlled revision history.',
      },
    ],
  },
  {
    label: 'Who We Serve',
    path: '/who-we-serve',
  },
  {
    label: 'Projects',
    path: '/projects',
  },
  {
    label: 'Implementation',
    path: '/implementation',
  },
  {
    label: 'Resources',
    path: '/resources',
    children: [
      {
        label: 'Resource Hub',
        path: '/resources',
        description: 'Evaluation guides, webinars, and existing-user assistance.',
      },
      {
        label: 'PBM vs. Spreadsheets',
        path: '/resources/pbm-vs-spreadsheets',
        description: 'Compare workflow speed across budgets, tasks, and material stock.',
      },
      {
        label: 'Webinars & Events',
        path: '/resources/webinars',
        description: 'Upcoming live briefings and past product walkthrough recordings.',
      },
      {
        label: 'AI Chat Assistant',
        path: '/ai-chat-assistant',
        description: 'Ask instant questions about PBM workflows, modules, or onboarding.',
      },
    ],
  },
  {
    label: 'Company',
    path: '/company',
    children: [
      {
        label: 'About PBM & DPAnalytics',
        path: '/company',
        description: 'Our team, construction background, and product mission.',
      },
      {
        label: 'Contact Us',
        path: '/contact',
        description: 'Sales discovery, general enquiries, and existing-user routing.',
      },
      {
        label: 'Careers',
        path: '/careers',
        description: 'Open roles and how to connect with DPAnalytics Solutions LLC.',
      },
    ],
  },
];

export type ModuleVisualKey =
  | 'project-management'
  | 'task-management-scheduling'
  | 'inventory-management'
  | 'cost-control'
  | 'automated-reporting'
  | 'business-intelligence'
  | 'procurement'
  | 'document-management';

export interface ModuleItem {
  slug: ModuleVisualKey;
  index: string;
  name: string;
  shortName: string;
  path: string;
  workLabel: string;
  headline: string;
  buyerProblem: string;
  outcome: string;
  workflowTitle: string;
  workflowSteps: string[];
  capabilities: { title: string; detail: string }[];
  entitlementNote: string;
  relatedSlugs: ModuleVisualKey[];
  relatedProjectSlugs: string[];
}

export const MODULES: ModuleItem[] = [
  {
    slug: 'project-management',
    index: '01',
    name: 'Project Management',
    shortName: 'Project Setup & Phases',
    path: '/platform/project-management',
    workLabel: 'Structure phases, milestones, and active project progress',
    headline: 'See where each project stands.',
    buyerProblem:
      'Status updates scattered across messages, site notebooks, and weekly calls leave leadership guessing whether a build is actually moving through its planned phases.',
    outcome:
      'Set up every build with a consistent hierarchy of phases, milestones, and owners so site activity feeds straight into management visibility.',
    workflowTitle: 'From project setup to milestone progress',
    workflowSteps: [
      'Create the project record with build scope, baseline dates, and assigned project manager.',
      'Organize construction into clear phases, from site prep and structural framing through MEP rough-in and final finishes.',
      'Track milestone completion percentages as site teams update progress from office or field.',
      'Surface phase-level progress directly into Automated Reporting and Portfolio Business Intelligence.',
    ],
    capabilities: [
      {
        title: 'Structured project records',
        detail: 'Maintain one authoritative record per build connecting scope, team roles, baseline budget, and schedule milestones.',
      },
      {
        title: 'Phase and milestone tracking',
        detail: 'Break multi-month residential or commercial developments into clear stage gates with target completion dates.',
      },
      {
        title: 'Site-to-office alignment',
        detail: 'Capture progress updates in one workspace so project managers, finance leads, and owners review the same status.',
      },
      {
        title: 'Shared foundation across PBM',
        detail: 'Project structures automatically anchor tasks, material allocations, expenditure entries, and executive dashboards.',
      },
    ],
    entitlementNote:
      'Included as the core project foundation across PBM subscriptions; specific role permissions are confirmed during implementation.',
    relatedSlugs: ['task-management-scheduling', 'business-intelligence', 'automated-reporting'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home'],
  },
  {
    slug: 'task-management-scheduling',
    index: '02',
    name: 'Task Management & Scheduling',
    shortName: 'Tasks & Schedules',
    path: '/platform/task-management-scheduling',
    workLabel: 'Assign deliverables, track due dates, and spot overdue work',
    headline: 'Find overdue work and who owns it.',
    buyerProblem:
      'When a trade handoff or inspection slips, general contractors waste hours figuring out which task stalled, who owns the follow-up, and which downstream milestone is exposed.',
    outcome:
      'Link every deliverable to a milestone, a named owner, and a due date so overdue items stand out immediately for targeted follow-up.',
    workflowTitle: 'Tracing a late task from milestone to owner',
    workflowSteps: [
      'Open the project schedule or portfolio exception queue to filter tasks past their due date.',
      'Inspect the affected milestone, such as MEP rough-in inspection or glazing sign-off, and view the exact days overdue.',
      'Identify the responsible site owner or subcontractor coordinator directly on the task row.',
      'Follow up with clear context before a localized task slip delays the critical path.',
    ],
    capabilities: [
      {
        title: 'Work breakdown & task ownership',
        detail: 'Assign every action item to an individual owner with unambiguous due dates and status.',
      },
      {
        title: 'Overdue visibility',
        detail: 'Highlight behind-schedule work immediately so project leads address bottlenecks before weekly review meetings.',
      },
      {
        title: 'Milestone dependencies',
        detail: 'See how individual site tasks connect back to phase completion targets across the build.',
      },
      {
        title: 'Portfolio-wide task rollups',
        detail: 'Count and review overdue tasks per project inside Business Intelligence without exporting spreadsheets.',
      },
    ],
    entitlementNote:
      'Available across standard PBM project workspaces with role-based assignment permissions.',
    relatedSlugs: ['project-management', 'business-intelligence', 'automated-reporting'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home'],
  },
  {
    slug: 'inventory-management',
    index: '03',
    name: 'Inventory Management',
    shortName: 'Materials & Stock',
    path: '/platform/inventory-management',
    workLabel: 'Monitor material balances and receive scheduled reorder alerts',
    headline: 'Know which materials are running low.',
    buyerProblem:
      'Crews lose full workdays when essential framing lumber, structural fasteners, or finish materials run out unexpectedly because stock counts live on clipboards.',
    outcome:
      'Track item records, site allocations, and stock movements, and receive scheduled low-stock alert emails scoped strictly to the materials assigned to each owner.',
    workflowTitle: 'From stock threshold breach to scheduled owner email',
    workflowSteps: [
      'Define reorder thresholds and assign an accountable material owner for each tracked SKU.',
      'Log material receipts and site allocations as crews draw stock during active construction phases.',
      'On the scheduled refresh cycle, PBM evaluates refreshed stock balances against configured thresholds.',
      'Assigned owners receive a concise email listing only their below-threshold items so reordering starts on time.',
    ],
    capabilities: [
      {
        title: 'Centralized item & stock records',
        detail: 'Maintain consistent item definitions, units of measure, and on-hand quantities across active sites.',
      },
      {
        title: 'Movement and site allocation tracking',
        detail: 'Record deliveries, transfers, and project usage so material consumption stays tied to the right build.',
      },
      {
        title: 'Scheduled low-stock email alerts',
        detail: 'Automated scheduled emails notify assigned item owners when refreshed inventory drops below threshold.',
      },
      {
        title: 'Scoped responsibility',
        detail: 'Each owner receives alerts for the items assigned to them, avoiding noisy company-wide inbox fatigue.',
      },
    ],
    entitlementNote:
      'Low-stock notifications run as scheduled emails based on refreshed inventory data; exact alert cadence is configured during onboarding.',
    relatedSlugs: ['cost-control', 'automated-reporting', 'project-management'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home'],
  },
  {
    slug: 'cost-control',
    index: '04',
    name: 'Project Expenditure & Cost Control',
    shortName: 'Budgets & Cost Control',
    path: '/platform/cost-control',
    workLabel: 'Compare spend against budget and inspect cost variances',
    headline: 'See what’s behind a budget variance.',
    buyerProblem:
      'By the time monthly accounting reconciliations arrive, cost overruns on concrete, steel, or subcontractor packages have already compounded past easy correction.',
    outcome:
      'Compare actual expenditure directly against approved budgets and BOQ cost codes, then drill into the exact underlying line items driving any variance.',
    workflowTitle: 'Investigating a budget variance down to line-item detail',
    workflowSteps: [
      'Review budget-versus-expenditure totals across active builds to identify projects drifting over baseline.',
      'Select a flagged project to view spend broken down by cost category or BOQ alignment.',
      'Open the specific over-budget line item, such as structural steel fabrication or millwork, to inspect recorded expenses and notes.',
      'Coordinate with quantity surveyors, finance, and site managers while corrective options remain open.',
    ],
    capabilities: [
      {
        title: 'Budget & BOQ alignment',
        detail: 'Structure project budgets to reflect your Bill of Quantities or cost-code hierarchy for accurate tracking.',
      },
      {
        title: 'Expenditure vs. budget comparison',
        detail: 'Monitor committed and recorded spend side by side against approved baseline allocations.',
      },
      {
        title: 'Line-item variance drill-through',
        detail: 'Move straight from a summary variance figure into the underlying transactions and cost codes responsible.',
      },
      {
        title: 'Executive cost visibility',
        detail: 'Feed verified project spend directly into Automated Reporting and portfolio Business Intelligence views.',
      },
    ],
    entitlementNote:
      'Budget structures and cost-code mappings are configured alongside your finance and quantity surveying team during implementation.',
    relatedSlugs: ['business-intelligence', 'automated-reporting', 'inventory-management'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home'],
  },
  {
    slug: 'automated-reporting',
    index: '05',
    name: 'Automated Reporting',
    shortName: 'Automated Reports',
    path: '/platform/automated-reporting',
    workLabel: 'Generate consistent progress, spend, and inventory updates',
    headline: 'Spend less time assembling project updates.',
    buyerProblem:
      'Project managers spend Friday afternoons copying numbers from five spreadsheets into status decks, and stakeholders still question whether the figures are current.',
    outcome:
      'Produce consistent progress, expenditure, schedule, and inventory summaries directly from live PBM project data on your confirmed reporting cadence.',
    workflowTitle: 'Delivering structured project summaries without manual assembly',
    workflowSteps: [
      'Site progress, schedule completions, stock usage, and expenditure entries update the shared project record.',
      'PBM compiles structured operational summaries for progress, budget variance, and inventory status.',
      'Review and share consistent weekly or monthly reporting packs tailored for project leads, finance, or ownership.',
      'Eliminate copy-paste discrepancies between field trackers and executive reviews.',
    ],
    capabilities: [
      {
        title: 'Progress & milestone summaries',
        detail: 'Report phase completion and key deliverables across single builds or multi-project programs.',
      },
      {
        title: 'Expenditure & variance packs',
        detail: 'Summarize approved budget, actual spend, and variance hotspots for finance and quantity surveyors.',
      },
      {
        title: 'Inventory movement summaries',
        detail: 'Provide procurement and warehouse leads with clear stock balances and below-threshold lists.',
      },
      {
        title: 'Confirmed delivery cadence',
        detail: 'Align reporting outputs with weekly site meetings and monthly leadership reviews configured during onboarding.',
      },
    ],
    entitlementNote:
      'Report templates and stakeholder delivery cadences are tailored to your organizational workflow during implementation.',
    relatedSlugs: ['business-intelligence', 'cost-control', 'task-management-scheduling'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home'],
  },
  {
    slug: 'business-intelligence',
    index: '06',
    name: 'Business Intelligence',
    shortName: 'Portfolio Analytics',
    path: '/platform/business-intelligence',
    workLabel: 'Spot risk, spend drift, and delays across every active build',
    headline: 'See which projects need attention across the portfolio.',
    buyerProblem:
      'Developers and principals running multiple concurrent builds lack a single, trustworthy view showing where budgets are drifting, milestones are slipping, or stock needs intervention.',
    outcome:
      'Open embedded portfolio dashboards directly inside PBM, with no separate Power BI sign-in required and access scoped strictly to your organization.',
    workflowTitle: 'Moving from portfolio overview to project-level action',
    workflowSteps: [
      'Sign in to PBM and open the embedded Business Intelligence dashboard, with no separate analytics credentials needed.',
      'Scan consolidated portfolio KPIs: total budget vs. actual spend, milestone trends, overdue task counts, and low-stock alerts.',
      'Click any project showing spend drift or overdue work to drill straight into its cost or milestone detail.',
      'Brief owners and executives using organization-scoped dashboards backed by refreshed operational records.',
    ],
    capabilities: [
      {
        title: 'Consolidated portfolio dashboards',
        detail: 'Compare budget variance, schedule health, and milestone progress side by side across all active builds.',
      },
      {
        title: 'In-app analytics access',
        detail: 'Users view interactive dashboards inside PBM without needing a separate Power BI sign-in.',
      },
      {
        title: 'Organization-scoped visibility',
        detail: 'Dashboard data access is strictly scoped to your organization’s projects and configured user permissions.',
      },
      {
        title: 'Direct drill-through to detail',
        detail: 'Move immediately from high-level KPIs to underlying project cost categories and overdue task owners.',
      },
    ],
    entitlementNote:
      'Embedded analytics access is scoped to your organization inside PBM; subscription packaging and licensing scope are confirmed during discovery.',
    relatedSlugs: ['cost-control', 'task-management-scheduling', 'automated-reporting'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home'],
  },
  {
    slug: 'procurement',
    index: '07',
    name: 'Procurement',
    shortName: 'Requisitions & POs',
    path: '/platform/procurement',
    workLabel: 'Coordinate material requisitions, vendor purchase orders, and delivery approvals',
    headline: 'Keep purchasing aligned with project budgets and site schedules.',
    buyerProblem:
      'Material requests sent over chat and disconnected vendor quotes lead to duplicate orders, unapproved spend commitments, and late site deliveries that stall active trades.',
    outcome:
      'Manage site requisitions, vendor purchase orders, approval sign-offs, and expected deliveries directly against project BOQ cost codes and inventory records.',
    workflowTitle: 'Moving from site requisition to approved vendor purchase order',
    workflowSteps: [
      'Site or inventory leads raise a material requisition tied to a specific build, phase, and BOQ cost category.',
      'Procurement and finance teams review vendor pricing, verify remaining budget headroom, and approve the purchase order.',
      'Track PO status from issue through dispatch and site receipt so superintendents know exactly when materials arrive.',
      'Feed received quantities straight into Inventory Management and committed spend into Cost Control.',
    ],
    capabilities: [
      {
        title: 'Structured material requisitions',
        detail: 'Capture site purchase requests with exact quantities, required delivery dates, and linked project cost codes.',
      },
      {
        title: 'Vendor purchase orders & approvals',
        detail: 'Route purchase orders through clear management approval workflows before capital is committed to suppliers.',
      },
      {
        title: 'Delivery & receipt tracking',
        detail: 'Monitor open POs and confirm partial or full deliveries on site so crews never wait unexpectedly on materials.',
      },
      {
        title: 'Connected to budgets & stock',
        detail: 'Tie every purchase order directly to Cost Control expenditure tracking and Inventory Management stock balances.',
      },
    ],
    entitlementNote:
      'Procurement workflows, vendor lists, and approval thresholds are configured to match your internal purchasing policy during implementation.',
    relatedSlugs: ['inventory-management', 'cost-control', 'document-management'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home', 'atlantis-tower'],
  },
  {
    slug: 'document-management',
    index: '08',
    name: 'Document Management',
    shortName: 'Drawings & Permits',
    path: '/platform/document-management',
    workLabel: 'Organize architectural drawings, permits, specs, and controlled file revisions',
    headline: 'Keep every team working from the current approved drawings.',
    buyerProblem:
      'Construction drawings, permits, shop submittals, and BOQ revisions buried across email threads and messaging apps cause costly rework when crews build from outdated files.',
    outcome:
      'Store architectural drawings, engineering permits, specifications, and site records in one project-scoped repository with clear revision history and role-based access.',
    workflowTitle: 'Publishing and verifying a revised drawing set across project teams',
    workflowSteps: [
      'Upload architectural, structural, or MEP drawing revisions into the structured project document library.',
      'Tag files by discipline, milestone, and review status so engineers, contractors, and owners locate the latest issue immediately.',
      'Track approval sign-offs and preserve prior versions cleanly for audit trails and compliance verification.',
      'Give field teams and office reviewers controlled access to the exact current set without hunting through email attachments.',
    ],
    capabilities: [
      {
        title: 'Centralized project file repository',
        detail: 'Keep drawings, permits, contracts, BOQs, and submittals organized cleanly under each active build.',
      },
      {
        title: 'Revision & version control',
        detail: 'Distinguish current approved drawings from superseded issues so site teams never build from stale plans.',
      },
      {
        title: 'Discipline & status organization',
        detail: 'Filter documents by architectural, structural, MEP, permits, or review status across concurrent projects.',
      },
      {
        title: 'Organization-scoped permissions',
        detail: 'Control who can upload, review, or approve sensitive project records across internal and site stakeholders.',
      },
    ],
    entitlementNote:
      'Document folders, naming conventions, and role permissions are tailored to your delivery workflow during onboarding.',
    relatedSlugs: ['project-management', 'procurement', 'automated-reporting'],
    relatedProjectSlugs: ['mcculloch-circle-custom-home', 'atlantis-tower'],
  },
];

export function getModuleBySlug(slug: string): ModuleItem | undefined {
  return MODULES.find((m) => m.slug === slug);
}

/**
 * Sample workspace environment powering the interactive Hero dashboard,
 * 4-step Product Tour, and Module page previews (clearly labeled as Sample Environment).
 */
export const SAMPLE_PROJECTS: ProjectRecord[] = [
  {
    id: 'prj-mcculloch',
    name: 'McCulloch Circle Residence',
    location: 'Houston, TX',
    phase: 'Interior Millwork & Finishes',
    progressPct: 84,
    budgetTotal: 1480000,
    spentTotal: 1564200,
    overdueTasks: 2,
    lowStockItems: 2,
    manager: 'A. Chidolue',
    costLines: [
      {
        id: 'cl-1',
        code: 'BOQ-03',
        category: 'Concrete & Foundation',
        budget: 245000,
        actual: 241800,
        owner: 'R. Alvarez',
        note: 'Post-tension slab completed within baseline.',
      },
      {
        id: 'cl-2',
        code: 'BOQ-05',
        category: 'Structural Steel & Framing',
        budget: 390000,
        actual: 446500,
        owner: 'M. Okafor',
        note: 'Cantilever beam reinforcement + steel delivery surcharge.',
      },
      {
        id: 'cl-3',
        code: 'BOQ-08',
        category: 'Architectural Glazing & Doors',
        budget: 285000,
        actual: 309400,
        owner: 'K. Tran',
        note: 'Third-floor corner window package upgrade approved.',
      },
      {
        id: 'cl-4',
        code: 'BOQ-15',
        category: 'MEP Rough-In & Trim',
        budget: 310000,
        actual: 318500,
        owner: 'D. Brooks',
        note: 'Multi-zone HVAC duct balancing in progress.',
      },
      {
        id: 'cl-5',
        code: 'BOQ-09',
        category: 'Interior Millwork & Oak Flooring',
        budget: 250000,
        actual: 248000,
        owner: 'S. Mercer',
        note: 'White oak stair treads delivered and staged.',
      },
    ],
  },
  {
    id: 'prj-westheimer',
    name: 'Westheimer Townhomes (Phase II)',
    location: 'Houston, TX',
    phase: 'MEP Rough-In',
    progressPct: 58,
    budgetTotal: 2150000,
    spentTotal: 2128000,
    overdueTasks: 1,
    lowStockItems: 1,
    manager: 'D. Okoro',
    costLines: [
      {
        id: 'cl-w1',
        code: 'BOQ-02',
        category: 'Site Utilities & Civil',
        budget: 410000,
        actual: 404500,
        owner: 'L. Garza',
        note: 'Stormwater detention inspection cleared.',
      },
      {
        id: 'cl-w2',
        code: 'BOQ-06',
        category: 'Multi-Unit Timber Framing',
        budget: 890000,
        actual: 878000,
        owner: 'M. Okafor',
        note: 'Roof decking completed across all 4 units.',
      },
      {
        id: 'cl-w3',
        code: 'BOQ-15',
        category: 'Electrical & Plumbing Rough-In',
        budget: 850000,
        actual: 845500,
        owner: 'D. Brooks',
        note: 'Tracking on schedule for municipal inspection.',
      },
    ],
  },
  {
    id: 'prj-cypress',
    name: 'Cypress Ridge Spec Homes',
    location: 'Cypress, TX',
    phase: 'Structural Framing',
    progressPct: 37,
    budgetTotal: 1120000,
    spentTotal: 1152400,
    overdueTasks: 2,
    lowStockItems: 1,
    manager: 'T. Nguyen',
    costLines: [
      {
        id: 'cl-c1',
        code: 'BOQ-03',
        category: 'Foundation & Pier Drilling',
        budget: 340000,
        actual: 364200,
        owner: 'R. Alvarez',
        note: 'Additional soil stabilization piers required.',
      },
      {
        id: 'cl-c2',
        code: 'BOQ-06',
        category: 'Framing Package & Trusses',
        budget: 495000,
        actual: 503200,
        owner: 'M. Okafor',
        note: 'Lumber restock scheduled for Lot 4.',
      },
      {
        id: 'cl-c3',
        code: 'BOQ-07',
        category: 'Roofing & Exterior Envelope',
        budget: 285000,
        actual: 285000,
        owner: 'K. Tran',
        note: 'Subcontract committed at baseline.',
      },
    ],
  },
];

export const SAMPLE_TASKS: ScheduleTask[] = [
  {
    id: 'tsk-101',
    projectId: 'prj-mcculloch',
    projectName: 'McCulloch Circle Residence',
    milestone: 'Envelope & Glazing Sign-Off',
    title: 'Submit third-floor balcony glass balustrade shop drawings',
    owner: 'Kevin Tran',
    ownerRole: 'Glazing & Envelope Lead',
    dueDate: 'Nov 24, 2026',
    daysOverdue: 6,
    status: 'Overdue',
  },
  {
    id: 'tsk-102',
    projectId: 'prj-mcculloch',
    projectName: 'McCulloch Circle Residence',
    milestone: 'MEP Trim & Commissioning',
    title: 'Confirm 400A main electrical panel final load schedule',
    owner: 'Derrick Brooks',
    ownerRole: 'MEP Coordinator',
    dueDate: 'Nov 27, 2026',
    daysOverdue: 3,
    status: 'Overdue',
  },
  {
    id: 'tsk-103',
    projectId: 'prj-cypress',
    projectName: 'Cypress Ridge Spec Homes',
    milestone: 'Structural Framing Inspection',
    title: 'Upload structural engineer letter for Lot 4 shear wall bolts',
    owner: 'Michael Okafor',
    ownerRole: 'Site Superintendent',
    dueDate: 'Nov 26, 2026',
    daysOverdue: 4,
    status: 'Overdue',
  },
  {
    id: 'tsk-104',
    projectId: 'prj-westheimer',
    projectName: 'Westheimer Townhomes (Phase II)',
    milestone: 'MEP Rough-In',
    title: 'Schedule city plumbing top-out pressure test for Units C & D',
    owner: 'Derrick Brooks',
    ownerRole: 'MEP Coordinator',
    dueDate: 'Nov 28, 2026',
    daysOverdue: 2,
    status: 'Overdue',
  },
  {
    id: 'tsk-105',
    projectId: 'prj-mcculloch',
    projectName: 'McCulloch Circle Residence',
    milestone: 'Interior Millwork & Finishes',
    title: 'Verify white oak stair tread stain sample with homeowner',
    owner: 'Simone Mercer',
    ownerRole: 'Finish Coordinator',
    dueDate: 'Dec 04, 2026',
    daysOverdue: 0,
    status: 'In Progress',
  },
];

export const SAMPLE_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-01',
    sku: 'MAT-0412',
    material: '3/4" Tongue-and-Groove Subfloor Sheathing (4x8)',
    projectName: 'Cypress Ridge Spec Homes',
    onHand: 18,
    threshold: 45,
    unit: 'sheets',
    assignedOwner: 'Michael Okafor',
    ownerEmail: 'm.okafor@[redacted-company].com',
    lastRefreshed: 'Dec 1, 2026 · 06:00 CST',
  },
  {
    id: 'inv-02',
    sku: 'MAT-0889',
    material: '5/8" Type-X Fire-Rated Gypsum Board (4x12)',
    projectName: 'McCulloch Circle Residence',
    onHand: 24,
    threshold: 60,
    unit: 'boards',
    assignedOwner: 'Simone Mercer',
    ownerEmail: 's.mercer@[redacted-company].com',
    lastRefreshed: 'Dec 1, 2026 · 06:00 CST',
  },
  {
    id: 'inv-03',
    sku: 'MAT-1024',
    material: 'Architectural Bronze Window Flashing Tape (4" Roll)',
    projectName: 'McCulloch Circle Residence',
    onHand: 7,
    threshold: 15,
    unit: 'rolls',
    assignedOwner: 'Kevin Tran',
    ownerEmail: 'k.tran@[redacted-company].com',
    lastRefreshed: 'Dec 1, 2026 · 06:00 CST',
  },
  {
    id: 'inv-04',
    sku: 'MAT-0550',
    material: '12/2 NM-B Copper Romex Wire (250 ft Coil)',
    projectName: 'Westheimer Townhomes (Phase II)',
    onHand: 11,
    threshold: 20,
    unit: 'coils',
    assignedOwner: 'Derrick Brooks',
    ownerEmail: 'd.brooks@[redacted-company].com',
    lastRefreshed: 'Dec 1, 2026 · 06:00 CST',
  },
  {
    id: 'inv-05',
    sku: 'MAT-0209',
    material: 'Portland Type I/II Masonry Cement (94 lb Bag)',
    projectName: 'Westheimer Townhomes (Phase II)',
    onHand: 82,
    threshold: 50,
    unit: 'bags',
    assignedOwner: 'Rafael Alvarez',
    ownerEmail: 'r.alvarez@[redacted-company].com',
    lastRefreshed: 'Dec 1, 2026 · 06:00 CST',
  },
];

export interface ProjectImageAsset {
  src: string;
  alt: string;
  caption: string;
  stage: string;
  credit: string;
  rightsStatus: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  location: string;
  buildType: string;
  constructionCompany: string;
  status: string;
  year: string;
  duration: string;
  scale: string;
  scaleLabel?: string;
  stories: string;
  heroObjectPosition?: string;
  projectManager: string;
  portfolioCredit: string;
  summary: string;
  buildContext: string;
  challenge: string;
  heroImage: ProjectImageAsset;
  gallery: ProjectImageAsset[];
  pbmWorkflow: {
    stage: string;
    whatTeamSaw: string;
    whoActed: string;
    whatHappenedNext: string;
  };
  linkedModuleSlugs: ModuleVisualKey[];
  referenceLink: { label: string; url: string };
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: 'mcculloch-circle-custom-home',
    title: 'McCulloch Circle',
    location: 'Houston, Texas',
    buildType: 'Custom Home',
    constructionCompany: 'DOLUE GROUP LLC',
    status: 'Completed (2025)',
    year: '2025',
    duration: 'Multi-Phase Custom Build',
    scale: '5,431 sq ft',
    scaleLabel: 'Completion & Scale',
    stories: '3 Stories',
    heroObjectPosition: '50% 38%',
    projectManager: 'Arinze Charles Chidolue Portfolio',
    portfolioCredit: 'Completed construction portfolio of Arinze Charles Chidolue',
    summary:
      'A 5,431-square-foot, three-story contemporary custom residence in Houston combining structural steel spans, expansive glazing, and bespoke interior millwork.',
    buildContext:
      'Constructing a three-story, 5,431-square-foot custom home inside an established Houston neighborhood demands tight sequencing across foundation engineering, steel-and-timber framing, glazing lead times, and multi-zone MEP rough-ins.',
    challenge:
      'High-specification custom residences carry hundreds of concurrent material selections, subcontractor handoffs, and cost-code adjustments. Without consolidated phase, spend, and material tracking, cost drift on structural or glazing packages can erode build margins before finish stages begin.',
    heroImage: {
      src: mccullochFrontElevation,
      alt: '3209 McCulloch Circle modern three-story stepped white stucco custom home in Houston, Texas with frosted-glass garage door, matte-black entry canopy, and front lawn',
      caption: 'Front elevation of 3209 McCulloch Circle featuring stepped white stucco massing, frosted-glass garage door, and minimalist matte-black entry canopy.',
      stage: '01. Front Elevation',
      credit: 'DOLUE GROUP LLC · 3209 McCulloch Circle, Houston, TX',
      rightsStatus: 'Approved project photography',
    },
    gallery: [
      {
        src: mccullochFrontElevation,
        alt: 'Front elevation of 3209 McCulloch Circle three-story stepped white stucco custom home with frosted-glass garage door and black entry canopy',
        caption: 'Stepped three-story white stucco front facade with recessed matte-black soffits, frosted-glass garage door, and 3209 entry column.',
        stage: '01. Front Elevation',
        credit: 'DOLUE GROUP LLC · 3209 McCulloch Circle, Houston, TX',
        rightsStatus: 'Approved project photography',
      },
      {
        src: mccullochRearElevation,
        alt: 'Three-story rear elevation of McCulloch Circle custom home overlooking the backyard lawn with upper balcony and covered lower terrace',
        caption: 'Three-story rear elevation framing expansive glazing, private second-story balcony, and covered lower terrace overlooking the lawn.',
        stage: '02. Rear Elevation',
        credit: 'DOLUE GROUP LLC · 3209 McCulloch Circle, Houston, TX',
        rightsStatus: 'Approved project photography',
      },
      {
        src: mccullochCoveredLoggia,
        alt: 'Symmetrical twin covered rear patio bays with matte-black soffits, ceiling fans, bronze-framed sliding glass doors, and upper balcony',
        caption: 'Symmetrical twin covered loggia bays with matte-black soffits, recessed downlights, ceiling fans, and bronze-framed glass sliders.',
        stage: '03. Covered Loggia',
        credit: 'DOLUE GROUP LLC · 3209 McCulloch Circle, Houston, TX',
        rightsStatus: 'Approved project photography',
      },
      {
        src: mccullochPatioWalkway,
        alt: 'Covered ground-level patio colonnade walkway lined with floor-to-ceiling sliding glass doors, matte-black soffit ceiling, and crisp white stucco columns',
        caption: 'Covered patio colonnade connecting indoor living areas to the backyard through floor-to-ceiling bronze-framed sliding glass doors.',
        stage: '04. Patio Walkway',
        credit: 'DOLUE GROUP LLC · 3209 McCulloch Circle, Houston, TX',
        rightsStatus: 'Approved project photography',
      },
      {
        src: mccullochBalconyTerrace,
        alt: 'Covered second-story balcony terrace with matte-black horizontal steel railing, matte-black soffit ceiling, and full-height glass sliders',
        caption: 'Covered upper balcony terrace finished with matte-black horizontal steel railings, dark soffit ceiling, and full-height sliding glass doors.',
        stage: '05. Upper Balcony Terrace',
        credit: 'DOLUE GROUP LLC · 3209 McCulloch Circle, Houston, TX',
        rightsStatus: 'Approved project photography',
      },
    ],
    pbmWorkflow: {
      stage: 'Structural Steel to Envelope & Glazing Transition',
      whatTeamSaw:
        'Inside the PBM cost-control and schedule workspace, budget-versus-expenditure comparisons flagged variance emerging on structural framing and custom glazing packages while two envelope sign-off tasks approached their milestone due date.',
      whoActed:
        'The project manager and cost lead drilled straight from the project summary into the BOQ cost lines and assigned task owners to review steel adjustments and glazing shop-drawing sign-off.',
      whatHappenedNext:
        'Scope adjustments and threshold reorders for gypsum and flashing materials were coordinated ahead of interior finish mobilization, keeping leadership aligned through handover.',
    },
    linkedModuleSlugs: [
      'project-management',
      'cost-control',
      'task-management-scheduling',
      'inventory-management',
    ],
    referenceLink: {
      label: 'View 3209 McCulloch Circle HAR Property Reference',
      url: 'https://www.har.com/homedetail/3209-mcculloch-cir-houston-tx-77056/3197621',
    },
  },
  {
    slug: 'atlantis-tower',
    title: 'Atlantis Tower',
    location: 'Victoria Island',
    buildType: '1, 2, 3 bedroom Condos',
    constructionCompany: 'Periwinkle Empire',
    status: 'Ongoing Project',
    year: 'Ongoing',
    duration: 'Multi-Tower High-Rise Development',
    scale: '2 Towers',
    scaleLabel: 'Status & Towers',
    stories: '',
    heroObjectPosition: '50% 40%',
    projectManager: 'Periwinkle Empire Delivery Team',
    portfolioCredit: 'Periwinkle Empire · Victoria Island residential development',
    summary:
      'A twin-tower contemporary residential development in Victoria Island featuring sculptural angled balconies, elevated podium amenities, and 1-, 2-, and 3-bedroom luxury condominiums.',
    buildContext:
      'Delivering two concurrent high-rise residential towers in Victoria Island requires synchronized structural concrete pours, angled-balcony facade packages, multi-floor MEP risers, and luxury interior fit-outs across 1-, 2-, and 3-bedroom residences.',
    challenge:
      'Managing parallel tower budgets, multi-trade subcontractor handoffs, and high-volume site materials across two towers quickly breaks down in disconnected spreadsheets, leaving leadership without live visibility into cost drift or schedule bottlenecks.',
    heroImage: {
      src: atlantisExterior,
      alt: 'Atlantis Tower twin sculptural contemporary residential towers in Victoria Island with angled white balconies and landscaped podium',
      caption: 'Twin-tower architectural elevation of Atlantis Tower in Victoria Island featuring sculptural angled balconies and elevated podium.',
      stage: '01. Twin-Tower Exterior Elevation',
      credit: 'Periwinkle Empire · Atlantis Tower, Victoria Island',
      rightsStatus: 'Approved project photography',
    },
    gallery: [
      {
        src: atlantisExterior,
        alt: 'Atlantis Tower twin sculptural contemporary residential towers in Victoria Island with angled white balconies and landscaped podium',
        caption: 'Twin-tower exterior elevation showing rhythmic angled concrete balconies, full-height glazing core, and landscaped podium base.',
        stage: '01. Twin-Tower Exterior Elevation',
        credit: 'Periwinkle Empire · Atlantis Tower, Victoria Island',
        rightsStatus: 'Approved project photography',
      },
      {
        src: atlantisInterior,
        alt: 'Contemporary luxury condominium living room at Atlantis Tower with floor-to-ceiling windows, architectural linear lighting, brass disc pendants, and warm neutral furnishings',
        caption: 'Spacious open-plan condo living area finished with floor-to-ceiling glazing, recessed linear track lighting, sculptural brass pendants, and bespoke millwork.',
        stage: '02. Residence Living Interior',
        credit: 'Periwinkle Empire · Atlantis Tower, Victoria Island',
        rightsStatus: 'Approved project photography',
      },
    ],
    pbmWorkflow: {
      stage: 'Concurrent Twin-Tower Cost, Schedule & Material Alignment',
      whatTeamSaw:
        'Inside PBM, Periwinkle Empire leadership and project managers monitor twin-tower budgets, structural and MEP trade milestones, and critical site material levels across both towers in one organization-scoped workspace.',
      whoActed:
        'Delivery leads and quantity surveyors drill from portfolio dashboards into tower-level BOQ cost lines, follow up with assigned task owners on overdue deliverables, and act on scheduled low-stock email alerts.',
      whatHappenedNext:
        'Expenditure variance, trade handoffs, and material reorders stay visible across both towers in real time, giving leadership consistent executive reporting throughout ongoing construction.',
    },
    linkedModuleSlugs: [
      'project-management',
      'cost-control',
      'task-management-scheduling',
      'inventory-management',
      'business-intelligence',
    ],
    referenceLink: {
      label: 'Explore PBM Implementation Experience',
      url: '/implementation',
    },
  },
];

export interface RoadmapStep {
  phase: string;
  days: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const IMPLEMENTATION_ROADMAP: RoadmapStep[] = [
  {
    phase: 'Stage 01',
    days: 'Days 1–5',
    title: 'Discovery & Data Collection',
    summary:
      'Align on the agreed initial project scope, executive reporting priorities, user roles, and existing cost, schedule, and inventory records.',
    deliverables: [
      'Initial project scope and KPI alignment',
      'Collection of baseline budgets, BOQs, schedules, and material lists',
      'Organization access boundaries and stakeholder calendar confirmation',
    ],
  },
  {
    phase: 'Stage 02',
    days: 'Days 6–12',
    title: 'Validation & Eight-Module Configuration',
    summary:
      'Validate project data structures and configure all eight PBM modules, including procurement, document controls, scheduled inventory alert thresholds, and embedded analytics views.',
    deliverables: [
      'Cleaned project records, phases, milestones, and cost categories',
      'Configuration of all eight connected PBM modules',
      'Organization-scoped Business Intelligence dashboard setup',
    ],
  },
  {
    phase: 'Stage 03',
    days: 'Days 13–18',
    title: 'Departmental Training & Acceptance Testing',
    summary:
      'Run hands-on sessions with project managers, site leads, finance/quantity surveying, and inventory owners using your real project workflows.',
    deliverables: [
      'Role-specific departmental training sessions',
      'End-to-end user acceptance testing on active workflows',
      'Verification of scheduled reporting and low-stock email routing',
    ],
  },
  {
    phase: 'Stage 04',
    days: 'Days 19–21',
    title: 'Executive Proof of Concept Review',
    summary:
      'Present live dashboards, cost-variance drill-downs, and schedule visibility to leadership for sign-off before full production go-live.',
    deliverables: [
      'Live executive walkthrough using validated project data',
      'Sign-off on reporting cadence and user permissions',
      'Transition plan into production go-live and ongoing support',
    ],
  },
];

export interface ComparisonRow {
  workflow: string;
  spreadsheets: string;
  pbm: string;
  modulePath: string;
  moduleName: string;
}

export const SPREADSHEET_COMPARISON: ComparisonRow[] = [
  {
    workflow: 'Gathering portfolio status across builds',
    spreadsheets:
      'Manually merge separate workbook tabs from every site manager each Friday, risking broken formulas and stale versions.',
    pbm:
      'Open embedded Business Intelligence inside PBM to compare progress, spend, and risk across every active project in one scoped view.',
    modulePath: '/platform/business-intelligence',
    moduleName: 'Business Intelligence',
  },
  {
    workflow: 'Tracing a budget variance to its cause',
    spreadsheets:
      'Hunt across disconnected invoice sheets, email attachments, and outdated BOQ tabs to determine why a trade went over budget.',
    pbm:
      'Compare expenditure directly against approved budgets and drill straight into the underlying cost line items and notes.',
    modulePath: '/platform/cost-control',
    moduleName: 'Expenditure & Cost Control',
  },
  {
    workflow: 'Finding overdue tasks and owners',
    spreadsheets:
      'Scan static Gantt exports or meeting minutes that go out of date the moment a trade shifts dates on site.',
    pbm:
      'Filter overdue work immediately by project or milestone to see who owns the next step and how many days it has slipped.',
    modulePath: '/platform/task-management-scheduling',
    moduleName: 'Task Management & Scheduling',
  },
  {
    workflow: 'Alerting owners when materials run low',
    spreadsheets:
      'Discover shortages only when a site supervisor calls from the field asking why drywall or framing lumber ran out.',
    pbm:
      'Assign stock thresholds per SKU so PBM sends scheduled low-stock emails directly to the accountable material owner.',
    modulePath: '/platform/inventory-management',
    moduleName: 'Inventory Management',
  },
  {
    workflow: 'Assembling executive and stakeholder reports',
    spreadsheets:
      'Spend hours copying charts into slide decks while stakeholders debate which spreadsheet revision is current.',
    pbm:
      'Generate structured progress, expenditure, and inventory updates directly from refreshed operational records.',
    modulePath: '/platform/automated-reporting',
    moduleName: 'Automated Reporting',
  },
];

export interface WebinarItem {
  id: string;
  title: string;
  state: 'Upcoming' | 'On-Demand Replay';
  date: string;
  timeAndZone: string;
  duration: string;
  audience: string;
  summary: string;
  topics: string[];
}

export const WEBINARS: WebinarItem[] = [
  {
    id: 'web-portfolio-variance',
    title: 'Catching Budget Drift Before Monthly Close: Live PBM Walkthrough',
    state: 'Upcoming',
    date: 'December 17, 2026',
    timeAndZone: '11:00 AM CST (UTC-6)',
    duration: '45 minutes',
    audience: 'Real Estate Developers, Finance Leads & Quantity Surveyors',
    summary:
      'See how project teams align BOQ budgets with live expenditure entries and move from executive dashboards straight into line-item variances.',
    topics: [
      'Structuring budgets and cost codes during initial project setup',
      'Drilling from portfolio KPIs to specific trade overruns',
      'Preparing for a 21-day Executive Proof of Concept',
    ],
  },
  {
    id: 'web-site-inventory',
    title: 'Stopping Job-Site Stockouts with Scheduled Inventory Alerts',
    state: 'Upcoming',
    date: 'January 14, 2027',
    timeAndZone: '1:00 PM CST (UTC-6)',
    duration: '35 minutes',
    audience: 'General Contractors, Site Superintendents & Procurement',
    summary:
      'A practical walkthrough of setting material thresholds, assigning accountable item owners, and running reliable scheduled low-stock emails.',
    topics: [
      'Recording stock receipts and site allocations consistently',
      'Scoping scheduled alerts to assigned owners',
      'Connecting material usage to project expenditure summaries',
    ],
  },
  {
    id: 'web-21-day-poc',
    title: 'Inside the 21-Day Path to an Executive Proof of Concept',
    state: 'On-Demand Replay',
    date: 'Recorded October 22, 2026',
    timeAndZone: 'CST (UTC-6)',
    duration: '40 minutes',
    audience: 'Executive Sponsors & Implementation Leads',
    summary:
      'DPAnalytics Solutions LLC walks through the exact data prerequisites, departmental training format, and executive review milestones required for fast adoption.',
    topics: [
      'Data readiness checklist: budgets, schedules, and inventory lists',
      'Configuring all eight PBM modules for an initial pilot scope',
      'Departmental training and acceptance testing lessons learned',
    ],
  },
  {
    id: 'web-bi-no-login',
    title: 'Embedded Construction Business Intelligence Without Extra BI Logins',
    state: 'On-Demand Replay',
    date: 'Recorded September 18, 2026',
    timeAndZone: 'CST (UTC-6)',
    duration: '30 minutes',
    audience: 'Owners, Developers & Operations Directors',
    summary:
      'Explore how PBM embeds organization-scoped executive dashboards directly inside the application so every authorized leader views current project health immediately.',
    topics: [
      'How organization-level data scoping protects portfolio privacy',
      'Combining milestone trends, overdue counts, and spend ratios',
      'Moving from portfolio dashboards to site accountability',
    ],
  },
];

export const PLATFORM_FAQS = [
  {
    question: 'Do users need a separate Power BI login to view analytics in PBM?',
    answer:
      'No. Analytics dashboards are embedded directly inside Personal Build Manager so authorized users can open portfolio and project views without maintaining a separate Power BI sign-in.',
  },
  {
    question: 'How is portfolio and dashboard data kept private to our organization?',
    answer:
      'Dashboard visibility and operational records are scoped strictly to your organization. Users only see the projects, cost data, and analytics permitted for their organization and role.',
  },
  {
    question: 'How do low-stock material alerts work?',
    answer:
      'Inventory alerts run as scheduled emails evaluated against refreshed stock data. Each assigned material owner receives a focused notification listing only their items that have dropped below threshold.',
  },
  {
    question: 'Can field teams and leadership access PBM from both office and mobile?',
    answer:
      'PBM is built for coordinated office-to-site execution across web and mobile workflows. During your discovery call, our team confirms exact platform coverage and user roles for your deployment scope.',
  },
  {
    question: 'How are subscriptions, pricing, and implementation scoped?',
    answer:
      'PBM uses a discovery-led subscription model delivered with DPAnalytics Solutions LLC. Book a demo to review your project volume, module priorities, and 21-day Executive Proof of Concept scope so our team can confirm tailored packaging.',
  },
];
