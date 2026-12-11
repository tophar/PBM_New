import { RouterProvider, useRouter } from './components/RouterContext';
import { SiteLayout } from './components/SiteLayout';
import { VisitorTracker } from './components/VisitorTracker';
import { HomePage } from './pages/HomePage';
import {
  ModuleDetailPage,
  PlatformOverviewPage,
  ProductTourPage,
} from './pages/PlatformPages';
import { ProjectDetailPage, ProjectsIndexPage } from './pages/ProjectsPages';
import {
  ImplementationPage,
  WhoWeServePage,
} from './pages/AudienceAndImplementationPages';
import {
  ComparisonPage,
  ResourcesHubPage,
  WebinarsPage,
} from './pages/ResourcesPages';
import {
  BookDemoPage,
  CareersPage,
  CompanyPage,
  ContactPage,
  NotFoundPage,
  PrivacyPage,
  SupportPage,
  TermsPage,
} from './pages/CompanyAndUtilityPages';

function PageSwitch() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/platform') return <PlatformOverviewPage />;
  if (path === '/platform/tour') return <ProductTourPage />;
  if (path.startsWith('/platform/')) {
    return <ModuleDetailPage slug={path.replace('/platform/', '')} />;
  }
  if (path === '/who-we-serve') return <WhoWeServePage />;
  if (path === '/projects') return <ProjectsIndexPage />;
  if (path.startsWith('/projects/')) {
    return <ProjectDetailPage slug={path.replace('/projects/', '')} />;
  }
  if (path === '/implementation') return <ImplementationPage />;
  if (path === '/resources') return <ResourcesHubPage />;
  if (path === '/resources/pbm-vs-spreadsheets') return <ComparisonPage />;
  if (path === '/resources/webinars') return <WebinarsPage />;
  if (path === '/company') return <CompanyPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/support') return <SupportPage />;
  if (path === '/book-demo') return <BookDemoPage />;
  if (path === '/privacy') return <PrivacyPage />;
  if (path === '/terms') return <TermsPage />;
  if (path === '/careers') return <CareersPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <VisitorTracker />
      <SiteLayout>
        <PageSwitch />
      </SiteLayout>
    </RouterProvider>
  );
}
