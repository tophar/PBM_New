import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  LifeBuoy,
  LogIn,
  Mail,
} from 'lucide-react';
import { Link } from '../components/RouterContext';
import { DemoCloseBand, FaqAccordion } from '../components/SharedSections';
import {
  AnimatedStatNumber,
  ElevationReveal,
  PBM_EASE,
  ScrollSplitPanel,
} from '../components/ScrollAnimations';
import { PLATFORM_FAQS, SITE_SETTINGS } from '../data/pbmContent';
import {
  trackEvent,
  validateContactForm,
  validateDemoForm,
  type ContactFormInput,
  type DemoFormInput,
} from '../utils/validation';

export function CompanyPage() {
  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ElevationReveal className="max-w-3xl space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              Construction execution discipline paired with business intelligence.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              Personal Build Manager (PBM) is developed and implemented by{' '}
              <strong className="font-semibold text-[#111827]">{SITE_SETTINGS.companyName}</strong>.
              Our mission is straightforward: help real estate developers, general contractors, and
              custom builders spot budget drift, overdue tasks, and material shortages while there
              is still time to act.
            </p>
          </ElevationReveal>

          <div className="mt-16 pt-12 border-t border-[#E6E2D8]">
            <ScrollSplitPanel
              mode="converge"
              distance={18}
              showCenterAxis={false}
              left={
                <div className="space-y-4 lg:pr-6">
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0F2744]">
                    Built from real job-site and analytics experience
                  </h2>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                    Many construction platforms either act as document storage cabinets without
                    financial intelligence or as complex enterprise suites that take a year to
                    deploy. PBM brings six operational modules together with embedded analytics and
                    a structured 21-day implementation path to Executive Proof of Concept.
                  </p>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                    Our product direction is informed by direct residential and multi-unit
                    construction management experience, including Arinze Charles Chidolue’s completed
                    construction portfolio spanning 37 units across 12 developments, alongside
                    DPAnalytics Solutions LLC’s structured onboarding and departmental training
                    delivery.
                  </p>
                  <div className="pt-4 flex flex-wrap gap-6 text-sm font-semibold">
                    <Link to="/projects" className="text-[#246CC3] hover:text-[#0F2744]">
                      Explore Featured Projects →
                    </Link>
                    <Link to="/implementation" className="text-[#0F2744] hover:text-[#246CC3]">
                      View 21-Day Implementation →
                    </Link>
                  </div>
                </div>
              }
              right={
                <div className="bg-[#0F2744] text-white rounded-2xl p-8 sm:p-10 space-y-6 shadow-[0_24px_60px_-20px_rgba(15,39,68,0.24)]">
                  <div className="space-y-5">
                    <div className="pb-5 border-b border-white/15">
                      <div className="text-2xl font-bold font-mono tabular-nums">
                        <AnimatedStatNumber value={37} suffix=" Units" /> ·{' '}
                        <AnimatedStatNumber value={12} suffix=" Developments" />
                      </div>
                      <div className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                        Completed construction portfolio attributed to Arinze Charles Chidolue
                      </div>
                    </div>
                    <div className="pb-5 border-b border-white/15">
                      <div className="text-2xl font-bold font-mono tabular-nums">
                        <AnimatedStatNumber value={21} suffix="-Day Roadmap" />
                      </div>
                      <div className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                        Structured path from discovery to Executive Proof of Concept for agreed
                        initial scope
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold font-mono tabular-nums">
                        <AnimatedStatNumber value={6} suffix=" Connected Modules" />
                      </div>
                      <div className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                        Projects, tasks, inventory, expenditure, automated reporting, and embedded
                        BI
                      </div>
                    </div>
                  </div>
                </div>
              }
            />
          </div>
        </div>
      </section>

      <DemoCloseBand />
    </div>
  );
}

const ROLE_OPTIONS = [
  'Real Estate Developer / Owner',
  'General Contractor / Custom Builder',
  'Project Manager / Site Superintendent',
  'Finance / Quantity Surveying',
  'Operations / Executive Sponsor',
  'Other Construction Role',
];

export function BookDemoPage() {
  const [form, setForm] = useState<DemoFormInput>({
    name: '',
    email: '',
    company: '',
    role: '',
    priorities: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormInput, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateDemoForm(form);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const referenceCode = `PBM-${Math.floor(100000 + Math.random() * 900000)}`;
    trackEvent('demo_submit_success', '/book-demo', {
      hasPriorities: Boolean(form.priorities.trim()),
    });
    setSubmittedRef(referenceCode);
  };

  return (
    <section className="bg-[#FAF9F6] min-h-[75vh]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: What to expect (open editorial hierarchy) */}
          <ElevationReveal className="lg:col-span-5 space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              See PBM in action.
            </h1>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Our delivery team will walk through the workflows that match your active builds,
              discuss data readiness, and outline how the 21-day Executive Proof of Concept fits
              your organization.
            </p>

            <div className="pt-6 border-t border-[#E6E2D8] space-y-3">
              <h2 className="text-base font-bold text-[#0F2744]">
                What we cover in the walkthrough
              </h2>
              <ul className="space-y-2.5 text-sm text-[#4B5563] leading-relaxed">
                <li>Portfolio Business Intelligence without a separate Power BI login</li>
                <li>Budget and BOQ variance drill-downs in Cost Control</li>
                <li>Overdue task ownership and scheduled low-stock alert emails</li>
                <li>Subscription packaging and 21-day onboarding scope</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E6E2D8] text-sm text-[#4B5563] space-y-1">
              <div className="font-semibold text-[#0F2744]">Prefer to email directly?</div>
              <p>
                Write to{' '}
                <a
                  href={`mailto:${SITE_SETTINGS.salesEmail}`}
                  className="font-semibold text-[#246CC3] hover:underline"
                >
                  {SITE_SETTINGS.salesEmail}
                </a>{' '}
                and our sales team will reply within one business day.
              </p>
            </div>
          </ElevationReveal>

          {/* Right: Accessible Validated Demo Form (single crisp elevated sheet) */}
          <div className="lg:col-span-7 bg-white border border-[#E6E2D8] rounded-2xl p-7 sm:p-10 shadow-[0_20px_50px_-20px_rgba(15,39,68,0.12)]">
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="demo-confirmed"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: PBM_EASE }}
                  className="space-y-6 py-4"
                >
                  <div className="inline-flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Demo request received · Reference {submittedRef}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F2744]">
                    Thank you, {form.name.trim()}.
                  </h2>
                  <p className="text-base text-[#4B5563] leading-relaxed">
                    Your walkthrough request for{' '}
                    <strong className="text-[#111827]">{form.company.trim()}</strong> has been
                    routed to our DPAnalytics Solutions LLC sales and implementation team. We will
                    follow up at <strong className="text-[#111827]">{form.email.trim()}</strong>{' '}
                    within one business day with session times tailored to your role ({form.role}).
                  </p>
                  <div className="pt-4 border-t border-[#E6E2D8] flex flex-wrap gap-3">
                    <Link
                      to="/platform/tour"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors"
                    >
                      <span>Explore the Interactive Product Tour</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({ name: '', email: '', company: '', role: '', priorities: '' });
                      }}
                      className="px-4 py-2.5 text-sm font-semibold text-[#0F2744] border border-[#DDD8CC] rounded-md hover:bg-[#F3F1EC] cursor-pointer transition-colors"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="demo-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: PBM_EASE }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                    Request your live walkthrough
                  </h2>

                  <AnimatePresence>
                    {Object.keys(errors).length > 0 && (
                      <motion.div
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: PBM_EASE }}
                        className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800"
                      >
                        Please review the highlighted required fields below before submitting.
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Full name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="demo-name"
                        name="name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'demo-name-error' : undefined}
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Jordan Mensah"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border text-[#111827] ${
                          errors.name
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-[#DDD8CC] bg-[#FAF9F6]/60 focus:bg-white'
                        }`}
                      />
                      {errors.name && (
                        <p id="demo-name-error" className="mt-1.5 text-xs text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Work email <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="demo-email"
                        name="email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'demo-email-error' : undefined}
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="jordan@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border text-[#111827] ${
                          errors.email
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-[#DDD8CC] bg-[#FAF9F6]/60 focus:bg-white'
                        }`}
                      />
                      {errors.email && (
                        <p id="demo-email-error" className="mt-1.5 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="demo-company"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Company <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="demo-company"
                        name="company"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'demo-company-error' : undefined}
                        value={form.company}
                        onChange={(e) => {
                          setForm({ ...form, company: e.target.value });
                          if (errors.company) setErrors({ ...errors, company: undefined });
                        }}
                        placeholder="Horizon Custom Homes"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border text-[#111827] ${
                          errors.company
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-[#DDD8CC] bg-[#FAF9F6]/60 focus:bg-white'
                        }`}
                      />
                      {errors.company && (
                        <p id="demo-company-error" className="mt-1.5 text-xs text-red-700">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-role"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Role <span className="text-red-700">*</span>
                      </label>
                      <select
                        id="demo-role"
                        name="role"
                        required
                        aria-invalid={Boolean(errors.role)}
                        aria-describedby={errors.role ? 'demo-role-error' : undefined}
                        value={form.role}
                        onChange={(e) => {
                          setForm({ ...form, role: e.target.value });
                          if (errors.role) setErrors({ ...errors, role: undefined });
                        }}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border text-[#111827] ${
                          errors.role
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-[#DDD8CC] bg-[#FAF9F6]/60 focus:bg-white'
                        }`}
                      >
                        <option value="">Select your role</option>
                        {ROLE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.role && (
                        <p id="demo-role-error" className="mt-1.5 text-xs text-red-700">
                          {errors.role}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-priorities"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Project priorities{' '}
                      <span className="text-[#6B7280] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="demo-priorities"
                      name="priorities"
                      rows={4}
                      value={form.priorities}
                      onChange={(e) => setForm({ ...form, priorities: e.target.value })}
                      placeholder="Share your active project count, budget or schedule pain points, or modules you want to inspect first."
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DDD8CC] bg-[#FAF9F6]/60 focus:bg-white text-[#111827]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Book a Demo</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#6B7280]">
                      Protected under our{' '}
                      <Link to="/privacy" className="underline hover:text-[#0F2744]">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    company: '',
    topic: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm(form);
    if (!res.isValid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <section className="bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <ElevationReveal className="max-w-3xl space-y-5">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
            Connect with the right PBM team.
          </h1>
          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
            Route sales evaluations, existing-user assistance, or general DPAnalytics Solutions LLC
            enquiries directly to the team that can help fastest.
          </p>
        </ElevationReveal>

        <div className="mt-14 pt-10 pb-14 border-t border-b border-[#E6E2D8] grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#E6E2D8]">
          <div className="space-y-3 md:pr-8">
            <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0F2744]">
              Product Demo &amp; Sales
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Evaluating PBM for upcoming builds, subscription packaging, or a 21-day Proof of
              Concept.
            </p>
            <Link
              to="/book-demo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744]"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3 md:px-8">
            <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0F2744]">
              Existing PBM Users
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Need help with your active workspace, reporting cadence, or subscriber sign-in?
            </p>
            <Link
              to="/support"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744]"
            >
              <span>Go to Support &amp; Log In</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3 md:pl-8">
            <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0F2744]">
              Direct Email Contacts
            </h2>
            <div className="text-sm text-[#4B5563] space-y-1.5">
              <div>Sales: {SITE_SETTINGS.salesEmail}</div>
              <div>Support: {SITE_SETTINGS.supportEmail}</div>
              <div>General: {SITE_SETTINGS.generalEmail}</div>
            </div>
          </div>
        </div>

        <div className="mt-14 max-w-2xl bg-white border border-[#E6E2D8] rounded-2xl p-7 sm:p-9 shadow-[0_20px_50px_-20px_rgba(15,39,68,0.10)]">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="contact-sent"
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: PBM_EASE }}
                className="space-y-3"
              >
                <div className="inline-flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Enquiry sent to {SITE_SETTINGS.companyName}</span>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Thank you, {form.name}. We have routed your {form.topic.toLowerCase()} message and
                  will reply to {form.email} within one business day.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: PBM_EASE }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  Send a general enquiry
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#111827] mb-1"
                    >
                      Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6]/60 focus:bg-white border border-[#DDD8CC] rounded-md text-[#111827]"
                    />
                    {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#111827] mb-1"
                    >
                      Email <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6]/60 focus:bg-white border border-[#DDD8CC] rounded-md text-[#111827]"
                    />
                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-semibold text-[#111827] mb-1"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6]/60 focus:bg-white border border-[#DDD8CC] rounded-md text-[#111827]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-[#111827] mb-1"
                    >
                      Topic <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6]/60 focus:bg-white border border-[#DDD8CC] rounded-md text-[#111827]"
                    >
                      <option value="">Select topic</option>
                      <option value="Sales & Subscriptions">Sales &amp; Subscriptions</option>
                      <option value="Implementation & Training">
                        Implementation &amp; Training
                      </option>
                      <option value="Partnerships">Partnerships</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                    {errors.topic && <p className="text-xs text-red-700 mt-1">{errors.topic}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#111827] mb-1"
                  >
                    Message <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6]/60 focus:bg-white border border-[#DDD8CC] rounded-md text-[#111827]"
                  />
                  {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#153D6F] rounded-md transition-colors cursor-pointer"
                >
                  Send Enquiry
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function SupportPage() {
  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ElevationReveal className="max-w-3xl space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              Existing-user sign-in and support.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              Sign in to your organization’s Personal Build Manager workspace or reach our
              DPAnalytics Solutions LLC support team for technical, reporting, or departmental
              training assistance.
            </p>
          </ElevationReveal>

          <div className="mt-14">
            <ScrollSplitPanel
              mode="converge"
              distance={18}
              showCenterAxis={false}
              left={
                <div className="h-full bg-[#0F2744] text-white rounded-2xl p-8 sm:p-10 space-y-4 shadow-[0_24px_60px_-20px_rgba(15,39,68,0.24)]">
                  <LogIn className="w-5 h-5 text-blue-200" aria-hidden="true" />
                  <h2 className="text-2xl font-bold tracking-[-0.02em]">
                    Subscriber Application Sign-In
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Access your organization’s live PBM projects, schedules, inventory alerts, and
                    embedded Business Intelligence dashboards.
                  </p>
                  <div className="pt-1">
                    <a
                      href={SITE_SETTINGS.loginUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#246CC3] hover:bg-[#1D5AA3] text-white rounded-md transition-colors"
                    >
                      <span>Open PBM Sign-In Portal</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              }
              right={
                <div className="h-full bg-white border border-[#E6E2D8] rounded-2xl p-8 sm:p-10 space-y-4 shadow-[0_20px_50px_-20px_rgba(15,39,68,0.10)]">
                  <LifeBuoy className="w-5 h-5 text-[#246CC3]" aria-hidden="true" />
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#111827]">
                    Technical &amp; Departmental Help
                  </h2>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    Need user provisioning, inventory alert threshold updates, or refresher training
                    for a new project manager? Reach our support desk directly.
                  </p>
                  <div className="space-y-1.5 text-sm pt-1">
                    <a
                      href={`mailto:${SITE_SETTINGS.supportEmail}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#246CC3] hover:underline"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{SITE_SETTINGS.supportEmail}</span>
                    </a>
                    <div className="text-xs text-[#6B7280]">
                      Include your organization name and affected project or module for fastest
                      routing.
                    </div>
                  </div>
                </div>
              }
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F3F1EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0F2744] mb-6">
              Frequently asked questions
            </h2>
            <FaqAccordion items={PLATFORM_FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <section className="bg-[#FAF9F6]">
      <div className="max-w-[68ch] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-6">
        <ElevationReveal className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#6B7280] pb-4 border-b border-[#E6E2D8]">
            Effective December 2, 2026 · {SITE_SETTINGS.companyName}
          </p>
          <p className="text-base text-[#4B5563] leading-relaxed">
            DPAnalytics Solutions LLC respects the privacy of website visitors, demo prospects, and
            Personal Build Manager (PBM) subscribers. Information submitted through our Book a Demo
            or Contact forms is used exclusively to respond to your enquiry and coordinate product
            walkthroughs or support.
          </p>
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] pt-4">
            Organization-Scoped Data Access
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed">
            Operational project records, budgets, schedules, inventory counts, and embedded Business
            Intelligence dashboards inside PBM are scoped strictly to each subscribing organization
            according to agreed access permissions.
          </p>
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] pt-4">
            Website Analytics
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed">
            We measure page navigation, product tour step usage, and demo conversion completions to
            improve site clarity. Form field values and personal contact details are excluded from
            website analytics events.
          </p>
          <p className="text-sm text-[#6B7280] pt-2">
            Questions about privacy may be sent to {SITE_SETTINGS.generalEmail}.
          </p>
        </ElevationReveal>
      </div>
    </section>
  );
}

export function TermsPage() {
  return (
    <section className="bg-[#FAF9F6]">
      <div className="max-w-[68ch] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-6">
        <ElevationReveal className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827]">
            Terms of Use
          </h1>
          <p className="text-sm text-[#6B7280] pb-4 border-b border-[#E6E2D8]">
            Effective December 2, 2026 · {SITE_SETTINGS.companyName}
          </p>
          <p className="text-base text-[#4B5563] leading-relaxed">
            This website provides informational overviews and clearly labeled sample workspace
            demonstrations of Personal Build Manager (PBM). Production subscription entitlements,
            implementation timelines, reporting cadences, and support commitments are governed by
            the written agreement executed between your organization and DPAnalytics Solutions LLC.
          </p>
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] pt-4">
            Implementation Scope
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed">
            References to the 21-day roadmap describe the structured path to an Executive Proof of
            Concept for an agreed initial scope, subject to client data readiness and stakeholder
            participation.
          </p>
        </ElevationReveal>
      </div>
    </section>
  );
}

export function CareersPage() {
  return (
    <section className="bg-[#FAF9F6]">
      <div className="max-w-[68ch] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-8">
        <ElevationReveal className="space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.1] text-balance">
            Help build practical software for construction teams.
          </h1>
          <p className="text-base text-[#4B5563] leading-relaxed">
            At {SITE_SETTINGS.companyName}, we value engineers, analytics specialists, and
            implementation advisors who care about real job-site clarity, reliable financial data,
            and respectful client training.
          </p>
          <div className="pt-8 border-t border-[#E6E2D8] space-y-3">
            <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0F2744]">
              Connect with our team
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              While we publish specific openings as roles open, we welcome introductions from
              construction technologists, Power BI / data engineers, and implementation leads at{' '}
              <a
                href={`mailto:${SITE_SETTINGS.generalEmail}`}
                className="font-semibold text-[#246CC3] hover:underline"
              >
                {SITE_SETTINGS.generalEmail}
              </a>
              .
            </p>
          </div>
        </ElevationReveal>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <ElevationReveal className="space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827]">
            We could not find that page.
          </h1>
          <p className="text-base text-[#4B5563] max-w-md mx-auto">
            The link may have moved during our site update. Explore the Platform overview or return
            home.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/platform"
              className="px-5 py-2.5 text-sm font-semibold text-[#0F2744] bg-white border border-[#DDD8CC] rounded-md hover:border-[#0F2744] transition-colors"
            >
              Explore Platform
            </Link>
          </div>
        </ElevationReveal>
      </div>
    </section>
  );
}
