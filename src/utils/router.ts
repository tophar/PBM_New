export interface BreadcrumbItem {
  label: string;
  path: string;
}

export interface RouteMeta {
  canonicalPath: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  redirectedFrom?: string;
}

export const LEGACY_REDIRECTS: Record<string, string> = {
  '/how-it-works': '/platform/tour',
  '/cost-management': '/platform/cost-control',
  '/project-tracking': '/platform/project-management',
  '/document-management': '/platform/document-management',
  '/procurement': '/platform/procurement',
  '/about': '/company',
  '/vs-spreadsheets': '/resources/pbm-vs-spreadsheets',
  '/events': '/resources/webinars',
  '/training': '/implementation',
  '/contact-support': '/support',
  '/pricing': '/book-demo',
};

const MODULE_TITLES: Record<string, string> = {
  'project-management': 'Project Management',
  'task-management-scheduling': 'Task Management & Scheduling',
  'inventory-management': 'Inventory Management',
  'cost-control': 'Project Expenditure & Cost Control',
  'automated-reporting': 'Automated Reporting',
  'business-intelligence': 'Business Intelligence',
  'procurement': 'Procurement',
  'document-management': 'Document Management',
};

const PROJECT_TITLES: Record<string, string> = {
  'mcculloch-circle-custom-home': 'McCulloch Circle Custom Home',
  'atlantis-tower': 'Atlantis Tower',
};

export function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  return withLeading.length > 1 && withLeading.endsWith('/')
    ? withLeading.slice(0, -1)
    : withLeading;
}

export function resolveRoute(rawPath: string): RouteMeta {
  const normalized = normalizePath(rawPath);
  const redirectedTo = LEGACY_REDIRECTS[normalized];
  const canonicalPath = redirectedTo ?? normalized;
  const redirectedFrom = redirectedTo ? normalized : undefined;

  if (canonicalPath === '/') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Personal Build Manager (PBM) | Construction Project Management & Business Intelligence',
      description:
        'See where spending is drifting from budget, which tasks are overdue, and what materials are running low across your construction projects.',
      breadcrumbs: [],
    };
  }

  if (canonicalPath === '/platform') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Platform Overview | Personal Build Manager (PBM)',
      description:
        'One view of project execution, costs, procurement, documents, materials, and performance across eight connected construction modules.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Platform', path: '/platform' },
      ],
    };
  }

  if (canonicalPath === '/platform/tour') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Interactive Product Tour | Personal Build Manager (PBM)',
      description:
        'Walk through the portfolio dashboard, investigate a budget variance, locate an overdue task owner, and review a scheduled low-stock alert.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Platform', path: '/platform' },
        { label: 'Product Tour', path: '/platform/tour' },
      ],
    };
  }

  if (canonicalPath.startsWith('/platform/')) {
    const slug = canonicalPath.replace('/platform/', '');
    const moduleTitle = MODULE_TITLES[slug];
    if (moduleTitle) {
      return {
        canonicalPath,
        redirectedFrom,
        title: `${moduleTitle} | Personal Build Manager (PBM)`,
        description: `Explore how PBM ${moduleTitle} gives developers, contractors, and site teams timely visibility and control.`,
        breadcrumbs: [
          { label: 'Home', path: '/' },
          { label: 'Platform', path: '/platform' },
          { label: moduleTitle, path: canonicalPath },
        ],
      };
    }
  }

  if (canonicalPath === '/who-we-serve') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Who We Serve | Personal Build Manager (PBM)',
      description:
        'How real estate developers, general contractors, and custom builders use PBM to control budgets, schedules, and materials.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Who We Serve', path: '/who-we-serve' },
      ],
    };
  }

  if (canonicalPath === '/projects') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Projects | Personal Build Manager (PBM)',
      description:
        'Real residential and development builds managed with construction project oversight and disciplined execution.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Projects', path: '/projects' },
      ],
    };
  }

  if (canonicalPath.startsWith('/projects/')) {
    const slug = canonicalPath.replace('/projects/', '');
    const projectTitle = PROJECT_TITLES[slug];
    if (projectTitle) {
      return {
        canonicalPath,
        redirectedFrom,
        title: `${projectTitle} | Projects | Personal Build Manager (PBM)`,
        description: `Project overview, construction milestones, and PBM workflow insights for ${projectTitle}.`,
        breadcrumbs: [
          { label: 'Home', path: '/' },
          { label: 'Projects', path: '/projects' },
          { label: projectTitle, path: canonicalPath },
        ],
      };
    }
  }

  if (canonicalPath === '/implementation' || canonicalPath === '/implementation/experience') {
    return {
      canonicalPath: '/implementation',
      redirectedFrom: canonicalPath === '/implementation/experience' ? canonicalPath : redirectedFrom,
      title: 'Implementation & 21-Day Executive Proof of Concept | PBM',
      description:
        'Structured onboarding from discovery and data collection through eight-module configuration, departmental training, and Executive Proof of Concept.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Implementation', path: '/implementation' },
      ],
    };
  }

  if (canonicalPath === '/resources') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Resources | Personal Build Manager (PBM)',
      description:
        'Workflow comparisons, webinars, and user assistance for construction teams evaluating or operating PBM.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Resources', path: '/resources' },
      ],
    };
  }

  if (canonicalPath === '/resources/pbm-vs-spreadsheets') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'PBM vs. Spreadsheets | Personal Build Manager (PBM)',
      description:
        'Compare how construction teams track portfolio status, investigate budget variances, and alert material owners in PBM versus disconnected spreadsheets.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Resources', path: '/resources' },
        { label: 'PBM vs. Spreadsheets', path: '/resources/pbm-vs-spreadsheets' },
      ],
    };
  }

  if (canonicalPath === '/resources/webinars') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Webinars & Events | Personal Build Manager (PBM)',
      description:
        'Register for upcoming live construction analytics briefings or watch on-demand PBM workflow recordings.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Resources', path: '/resources' },
        { label: 'Webinars', path: '/resources/webinars' },
      ],
    };
  }

  if (canonicalPath === '/company') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Company | Personal Build Manager & DPAnalytics Solutions LLC',
      description:
        'Learn about DPAnalytics Solutions LLC, the construction and analytics leadership behind Personal Build Manager.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Company', path: '/company' },
      ],
    };
  }

  if (canonicalPath === '/contact') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Contact | Personal Build Manager (PBM)',
      description:
        'Connect with DPAnalytics Solutions LLC for sales discovery, partnership enquiries, or existing-user support routing.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Company', path: '/company' },
        { label: 'Contact', path: '/contact' },
      ],
    };
  }

  if (canonicalPath === '/support') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Support | Personal Build Manager (PBM)',
      description:
        'Existing-user assistance, onboarding resources, and direct sign-in access for PBM subscribers.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Support', path: '/support' },
      ],
    };
  }

  if (canonicalPath === '/book-demo') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Book a Demo | Personal Build Manager (PBM)',
      description:
        'Schedule a live walkthrough of Personal Build Manager tailored to your construction portfolio, schedules, budgets, and materials.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Book a Demo', path: '/book-demo' },
      ],
    };
  }

  if (canonicalPath === '/privacy') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Privacy Policy | Personal Build Manager (PBM)',
      description: 'How DPAnalytics Solutions LLC collects, protects, and governs Personal Build Manager data.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Privacy Policy', path: '/privacy' },
      ],
    };
  }

  if (canonicalPath === '/terms') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Terms of Use | Personal Build Manager (PBM)',
      description: 'Website and service terms for Personal Build Manager and DPAnalytics Solutions LLC.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Terms of Use', path: '/terms' },
      ],
    };
  }

  if (canonicalPath === '/careers') {
    return {
      canonicalPath,
      redirectedFrom,
      title: 'Careers | DPAnalytics Solutions LLC',
      description: 'Explore opportunities with the team building Personal Build Manager.',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Company', path: '/company' },
        { label: 'Careers', path: '/careers' },
      ],
    };
  }

  return {
    canonicalPath: '/404',
    redirectedFrom,
    title: 'Page Not Found | Personal Build Manager (PBM)',
    description: 'The requested page could not be found.',
    breadcrumbs: [{ label: 'Home', path: '/' }],
  };
}
