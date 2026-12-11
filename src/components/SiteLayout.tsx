import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { PRIMARY_NAV, SITE_SETTINGS } from '../data/pbmContent';
import { Link, useRouter } from './RouterContext';
import { trackEvent } from '../utils/validation';
import { openSupportWidget } from '../utils/chatWidget';
import { BlueprintScrollRail, PBM_EASE } from './ScrollAnimations';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { path, route } = useRouter();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('Platform');
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 16;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isGroupActive = (groupPath: string) => {
    if (groupPath === '/') return path === '/';
    return path === groupPath || path.startsWith(`${groupPath}/`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111827]">
        <BlueprintScrollRail />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0F2744] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <div ref={navRef} className="sticky top-0 z-40">
          <header
            className={`h-[72px] border-b pbm-header-glass ${
              isScrolled
                ? 'pbm-header-scrolled border-[#E6E2D8]'
                : 'border-[#E6E2D8]/50'
            }`}
          >
            <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
              {/* Zone 1: Brand logo returning Home */}
              <Link
                to="/"
                aria-label="Personal Build Manager Home"
                className="flex items-center shrink-0 focus-visible:rounded transition-opacity hover:opacity-85"
              >
                <img
                  src={SITE_SETTINGS.logoPath}
                  alt="Personal Build Manager"
                  className="h-8 sm:h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </Link>

              {/* Zone 2: Primary navigation links (exact IA order) */}
              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center gap-7 text-sm font-medium"
              >
                {PRIMARY_NAV.map((group) => {
                  const active = isGroupActive(group.path);
                  const hasChildren = Boolean(group.children && group.children.length > 0);
                  const isOpen = openMenu === group.label;

                  if (!hasChildren) {
                    return (
                      <Link
                        key={group.label}
                        to={group.path}
                        className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'text-[#0F2744] font-semibold'
                            : 'text-[#4B5563] hover:text-[#0F2744]'
                        }`}
                      >
                        <span>{group.label}</span>
                        {active && (
                          <motion.span
                            layoutId="pbm-nav-active-underline"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            aria-hidden="true"
                            className="absolute bottom-0 inset-x-0 h-[2px] bg-[#246CC3] rounded-full"
                          />
                        )}
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={group.label}
                      className="relative flex items-center"
                      onMouseEnter={() => setOpenMenu(group.label)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <Link
                        to={group.path}
                        className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'text-[#0F2744] font-semibold'
                            : 'text-[#4B5563] hover:text-[#0F2744]'
                        }`}
                      >
                        <span>{group.label}</span>
                        {active && (
                          <motion.span
                            layoutId="pbm-nav-active-underline"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            aria-hidden="true"
                            className="absolute bottom-0 inset-x-0 h-[2px] bg-[#246CC3] rounded-full"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${group.label} submenu`}
                        aria-expanded={isOpen}
                        onClick={() => setOpenMenu(isOpen ? null : group.label)}
                        className="p-1 ml-0.5 text-[#52525B]/70 hover:text-[#0F2744] rounded transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#246CC3]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && group.children && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.985 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.985 }}
                            transition={{ duration: 0.16, ease: PBM_EASE }}
                            className={`absolute top-full left-0 pt-2.5 z-50 ${
                              group.label === 'Platform' ? 'w-[552px]' : 'w-[308px]'
                            }`}
                          >
                            <div className="bg-white border border-[#E6E2D8] rounded-xl shadow-[0_20px_50px_-20px_rgba(15,39,68,0.16)] p-3">
                              <div
                                className={
                                  group.label === 'Platform'
                                    ? 'grid grid-cols-2 gap-1.5'
                                    : 'flex flex-col gap-1'
                                }
                              >
                                {group.children.map((child) => {
                                  if (child.path === '/ai-chat-assistant') {
                                    return (
                                      <button
                                        key={child.path}
                                        type="button"
                                        onClick={() => {
                                          setOpenMenu(null);
                                          openSupportWidget();
                                        }}
                                        className="w-full text-left block p-2.5 rounded-lg transition-colors hover:bg-[#FAF9F6] text-[#111827] cursor-pointer"
                                      >
                                        <div className="text-sm font-semibold text-[#0F2744]">
                                          {child.label}
                                        </div>
                                        <div className="text-xs text-[#4B5563] mt-0.5 leading-snug">
                                          {child.description}
                                        </div>
                                      </button>
                                    );
                                  }

                                  return (
                                    <Link
                                      key={child.path}
                                      to={child.path}
                                      className={`block p-2.5 rounded-lg transition-colors ${
                                        path === child.path
                                          ? 'bg-[#F3F1EC] text-[#0F2744]'
                                          : 'hover:bg-[#FAF9F6] text-[#111827]'
                                      }`}
                                    >
                                      <div className="text-sm font-semibold text-[#0F2744]">
                                        {child.label}
                                      </div>
                                      <div className="text-xs text-[#4B5563] mt-0.5 leading-snug">
                                        {child.description}
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              {/* Zone 3: Log In utility + Primary CTA */}
              <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                <Link
                  to="/support"
                  className="hidden sm:inline-flex items-center text-sm font-medium text-[#4B5563] hover:text-[#0F2744] transition-colors whitespace-nowrap shrink-0"
                >
                  Log In
                </Link>
                <Link
                  to="/book-demo"
                  onClick={() => trackEvent('demo_start', path, { placement: 'header' })}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  Book a Demo
                </Link>
                <button
                  type="button"
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-nav-drawer"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E2D8] bg-white/70 text-[#0F2744] hover:bg-[#F3F1EC]"
                >
                  {mobileOpen ? (
                    <X className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Menu className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* Mobile navigation drawer rendered outside backdrop-filter header */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: PBM_EASE }}
                className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#FAF9F6] border-t border-[#E6E2D8] overflow-y-auto z-50"
              >
                <div className="px-5 py-6 space-y-2">
                  {PRIMARY_NAV.map((group) => {
                    const hasChildren = Boolean(group.children && group.children.length > 0);
                    const expanded = mobileExpanded === group.label;

                    return (
                      <div key={group.label} className="border-b border-[#E6E2D8]/80 pb-2">
                        <div className="flex items-center justify-between">
                          <Link
                            to={group.path}
                            className={`py-2.5 text-base font-semibold ${
                              isGroupActive(group.path) ? 'text-[#246CC3]' : 'text-[#0F2744]'
                            }`}
                          >
                            {group.label}
                          </Link>
                          {hasChildren && (
                            <button
                              type="button"
                              aria-label={`Expand ${group.label} links`}
                              aria-expanded={expanded}
                              onClick={() => setMobileExpanded(expanded ? null : group.label)}
                              className="w-11 h-11 inline-flex items-center justify-center text-[#4B5563]"
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${
                                  expanded ? 'rotate-180 text-[#246CC3]' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                        {hasChildren && expanded && group.children && (
                          <div className="pl-3 pb-2 space-y-1">
                            {group.children.map((child) => {
                              if (child.path === '/ai-chat-assistant') {
                                return (
                                  <button
                                    key={child.path}
                                    type="button"
                                    onClick={() => {
                                      setMobileOpen(false);
                                      openSupportWidget();
                                    }}
                                    className="w-full text-left block py-2 text-sm text-[#4B5563] hover:text-[#0F2744] cursor-pointer"
                                  >
                                    {child.label}
                                  </button>
                                );
                              }

                              return (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  className={`block py-2 text-sm ${
                                    path === child.path
                                      ? 'text-[#246CC3] font-semibold'
                                      : 'text-[#4B5563] hover:text-[#0F2744]'
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="pt-5 flex flex-col gap-3">
                    <Link
                      to="/book-demo"
                      onClick={() => trackEvent('demo_start', path, { placement: 'mobile_menu' })}
                      className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-lg"
                    >
                      Book a Demo
                    </Link>
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        to="/support"
                        className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#0F2744] bg-white border border-[#DDD8CC] rounded-lg"
                      >
                        Log In
                      </Link>
                      <Link
                        to="/support"
                        className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#4B5563] bg-white border border-[#DDD8CC] rounded-lg"
                      >
                        Support
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Contextual Breadcrumbs on non-home pages */}
        {route.breadcrumbs.length > 0 && (
          <div className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#4B5563] overflow-x-auto">
                {route.breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === route.breadcrumbs.length - 1;
                  return (
                    <React.Fragment key={crumb.path}>
                      {idx > 0 && (
                        <ChevronRight className="w-3.5 h-3.5 text-[#52525B]/50 shrink-0" aria-hidden="true" />
                      )}
                      {isLast ? (
                        <span aria-current="page" className="font-medium text-[#0F2744] whitespace-nowrap">
                          {crumb.label}
                        </span>
                      ) : (
                        <Link
                          to={crumb.path}
                          className="hover:text-[#246CC3] transition-colors whitespace-nowrap"
                        >
                          {crumb.label}
                        </Link>
                      )}
                    </React.Fragment>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        <main id="main-content" className="flex-1">
          {children}
        </main>

        {/* Spacious Architectural Deep-Navy Editorial Footer */}
        <footer className="bg-[#0F2744] text-white border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/12">
              <div className="lg:col-span-4 space-y-5">
                <Link to="/" className="inline-block bg-white px-3.5 py-2 rounded-lg">
                  <img
                    src={SITE_SETTINGS.logoPath}
                    alt="Personal Build Manager"
                    className="h-7 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                  Construction project management and business intelligence from{' '}
                  <strong className="font-medium text-white">{SITE_SETTINGS.companyName}</strong>.
                  Built so developers, contractors, and site teams see budget drift, overdue tasks,
                  and material shortages while there is time to act.
                </p>
                <div className="pt-1">
                  <Link
                    to="/book-demo"
                    onClick={() => trackEvent('demo_start', path, { placement: 'footer' })}
                    className="inline-flex items-center px-4 py-2.5 text-sm font-semibold bg-[#246CC3] hover:bg-[#1D5AA3] text-white rounded-lg transition-colors"
                  >
                    Book a Demo
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-3 space-y-4">
                <h2 className="text-sm font-semibold text-white">Platform</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link to="/platform" className="hover:text-white transition-colors">
                      Platform Overview
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/tour" className="hover:text-white transition-colors">
                      Product Tour
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/project-management" className="hover:text-white transition-colors">
                      Project Management
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/task-management-scheduling" className="hover:text-white transition-colors">
                      Task Management &amp; Scheduling
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/inventory-management" className="hover:text-white transition-colors">
                      Inventory Management
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/cost-control" className="hover:text-white transition-colors">
                      Expenditure &amp; Cost Control
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/automated-reporting" className="hover:text-white transition-colors">
                      Automated Reporting
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/business-intelligence" className="hover:text-white transition-colors">
                      Business Intelligence
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/procurement" className="hover:text-white transition-colors">
                      Procurement
                    </Link>
                  </li>
                  <li>
                    <Link to="/platform/document-management" className="hover:text-white transition-colors">
                      Document Management
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-sm font-semibold text-white">Solutions &amp; Proof</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link to="/who-we-serve" className="hover:text-white transition-colors">
                      Who We Serve
                    </Link>
                  </li>
                  <li>
                    <Link to="/projects" className="hover:text-white transition-colors">
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link to="/implementation" className="hover:text-white transition-colors">
                      Implementation
                    </Link>
                  </li>
                  <li>
                    <Link to="/resources" className="hover:text-white transition-colors">
                      Resources
                    </Link>
                  </li>
                  <li>
                    <Link to="/resources/pbm-vs-spreadsheets" className="hover:text-white transition-colors">
                      PBM vs. Spreadsheets
                    </Link>
                  </li>
                  <li>
                    <Link to="/resources/webinars" className="hover:text-white transition-colors">
                      Webinars
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-4">
                <h2 className="text-sm font-semibold text-white">Company &amp; Support</h2>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link to="/company" className="hover:text-white transition-colors">
                      Company
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition-colors">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link to="/support" className="hover:text-white transition-colors">
                      Support
                    </Link>
                  </li>
                  <li>
                    <Link to="/support" className="hover:text-white transition-colors">
                      Subscriber Log In
                    </Link>
                  </li>
                  <li>
                    <Link to="/careers" className="hover:text-white transition-colors">
                      Careers
                    </Link>
                  </li>
                </ul>
                <div className="pt-3 text-xs text-white/55 space-y-1.5">
                  <div>Sales: {SITE_SETTINGS.salesEmail}</div>
                  <div>Support: {SITE_SETTINGS.supportEmail}</div>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
              <div>
                © {SITE_SETTINGS.copyrightYear} {SITE_SETTINGS.companyName}. Personal Build Manager (PBM). All rights reserved.
              </div>
              <div className="flex items-center gap-6">
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
