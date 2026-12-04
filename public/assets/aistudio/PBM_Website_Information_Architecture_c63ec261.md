# PBM Website Information Architecture

Version 1.1 · Redesign handoff · 2 December 2026

## 1. Purpose and positioning

The website should help construction buyers understand what PBM controls, see how it has been used on real builds, and book a discovery conversation and live demonstration. PBM connects project planning, scheduling, materials, expenditure, reporting, and business intelligence. DPAnalytics Solutions LLC delivers configuration, departmental training, and ongoing support under the agreed scope.

Lead with a single category, **construction project management and business intelligence**, and explain the value in practical terms: see what is happening on site, what is being spent, and what needs attention across projects.

The launch architecture assumes a discovery-led subscription journey based on the corporate profile. Buyers see the product, evaluate fit, and book a demo before discussing subscription and implementation options. If PBM confirms standalone signup, add a separate plan comparison and signup path.

Lead the evaluation journey with three decisions subscribers can make sooner: investigate a budget variance, follow up with the owner of an overdue task, or decide what to reorder. Keep the six product modules as the navigation taxonomy. Surface the decision workflows across the homepage, tour, and relevant module pages.

## 2. Audiences and journeys

| Audience | What they need to establish | Recommended path |
|---|---|---|
| Real estate developers and owners | Can I see progress, spend, and risk across developments? | Home → Developers → Business Intelligence → Projects → Demo |
| General contractors and builders | Can we coordinate schedules, materials, and site activity? | Home → Contractors and Builders → Scheduling or Inventory → Project → Demo |
| Finance and quantity surveying | Can we track expenditure against approved budgets and BOQs? | Cost Control → Platform Overview → Demo |
| Project and site teams | What does daily use look like, including on mobile? | Project Management → Product Tour → Projects |
| Executive sponsors and implementation leads | What will adoption require, and who supports it? | Implementation → Roadmap → Implementation Experience → Demo |
| Existing users | Where do I sign in or get help? | Log In or Support |

## 3. Launch sitemap and navigation

Primary navigation order: **Platform · Who We Serve · Projects · Implementation · Resources · Company**. Use the logo for Home, Log In as a utility link, and Book a Demo as the primary action. The mobile menu exposes the same destinations and keeps the demo action visible when the menu is open.

| Group | URL | Child pages or sections |
|---|---|---|
| Home | `/` | Positioning, platform, featured projects, implementation, proof, demo |
| Platform | `/platform` | Product overview, web and mobile, six modules, product tour |
| Product Tour | `/platform/tour` | Guided workflow walkthrough and demo |
| Project Management | `/platform/project-management` | Setup, phases, milestones, progress, coordination |
| Task Management & Scheduling | `/platform/task-management-scheduling` | Work breakdown, assignments, deadlines, schedule visibility |
| Inventory Management | `/platform/inventory-management` | Item records, stock movements, allocation, usage |
| Project Expenditure & Cost Control | `/platform/cost-control` | Budget setup, BOQ alignment, spend, variance |
| Automated Reporting | `/platform/automated-reporting` | Progress, schedule, spend, inventory, operational summaries |
| Business Intelligence | `/platform/business-intelligence` | Executive dashboards, KPIs, consolidated project insights |
| Who We Serve | `/who-we-serve` | Real Estate Developers; General Contractors & Builders. Start with sections on one page. |
| Projects | `/projects` | Featured build and approved project cards |
| Project detail | `/projects/{project-slug}` | One page per build with confirmed PBM use |
| Implementation | `/implementation` | Roadmap, readiness, training, approval, rollout, support |
| Implementation Experience | `/implementation/experience` | Optional detail when an approved client story is ready. Otherwise use a section on Implementation. |
| Resources | `/resources` | PBM vs. Spreadsheets, Webinars, Support |
| PBM vs. Spreadsheets | `/resources/pbm-vs-spreadsheets` | Compare how teams track schedules, materials, and expenditure |
| Webinars | `/resources/webinars` | Upcoming events and past recordings |
| Company | `/company` | PBM and DPAnalytics, team, construction experience |
| Contact | `/contact` | Business enquiries with links to sales and support |
| Support | `/support` | Existing-user assistance and approved support contacts |
| Book a Demo | `/book-demo` | Discovery and live product demonstration |
| Footer utilities | `/privacy`, `/terms`, `/careers` | Legal and careers. Surface Careers when there is maintained content. |

Footer groups mirror the main navigation and include Contact, Support, Log In, and legal links. Keep resource and company labels identical across desktop, mobile, and footer. Use breadcrumbs on module, project, and resource detail pages.

## 4. Page requirements

### Home

1. Explain PBM, the intended buyers, and the operational outcome. Offer Book a Demo and Explore Platform.
2. Lead with the portfolio dashboard and show three subscriber workflows: investigate a budget variance, find an overdue task owner, and receive a scheduled low-stock alert. Link to the six modules.
3. Feature a verified project with a strong photograph, location, duration, project manager, and one sentence on PBM use. Link to the full story and Projects index.
4. Show how developers and contractors use the platform. Link to Who We Serve.
5. Introduce the 21-day path to an Executive Proof of Concept and link to Implementation.
6. Show approved construction or implementation credentials and close with Book a Demo.

### Platform and module pages

The overview shows how the six modules share project data. Use an approved screenshot or tour that follows one workflow from field entry to management insight. Explain which workflows are available on web and mobile and verify store links before publishing.

Each module page has a buyer problem, validated capabilities, one workflow example, an approved product visual, connections to related modules, and a demo action. Link to projects that demonstrate that module. Keep document handling, procurement, collaboration, integrations, and advanced feature claims within the relevant workflow only where current availability is confirmed.

| Capability | Primary home | Supporting placement |
|---|---|---|
| Portfolio view, milestone trends and task ownership | Business Intelligence | Tour, Home, Task Management & Scheduling |
| Budget-versus-spend view and cost drill-through | Project Expenditure & Cost Control | Tour, Business Intelligence |
| Scheduled low-stock emails scoped to assigned items | Inventory Management | Home, Tour, related projects when verified |
| In-app analytics without a separate Power BI sign-in | Platform Overview | Tour, Business Intelligence |
| Organization-scoped analytics visibility | Platform buyer FAQ | Business Intelligence, procurement conversations |

Explain inventory alerts as scheduled emails based on refreshed data. Discuss cloud licensing under Implementation only if it is a purchasable service. Confirm plan entitlements before publishing availability claims.

### Who We Serve

Use a shared overview with two launch sections for developers and for contractors and builders, including homebuilders. Each section needs a distinct buyer problem, relevant roles, key workflows, matching modules, a project link where available, and the demo action. Add individual audience pages once PBM has enough distinct examples and content to support them.

### Projects

The index opens with a featured project, then a grid of verified builds. Cards show image, name, location, build type, status, and a short note on verified PBM use. Add filters for location and build type when the catalog is large enough for filtering to help. Use a single strong feature if only one story is ready.

Each project page follows this sequence:

1. Hero photo, project name, and concise project summary.
2. Facts strip with location, duration, project manager, and scale. Include dates and status in the extended facts.
3. The build and the challenge the team needed to manage.
4. Key construction milestones with approved images and captions.
5. How the team used PBM. Describe the user, the action in PBM, the information captured, and how the team used it. Pair with a relevant screenshot where approved.
6. Verified outcomes or an approved project-team quote, when available.
7. Related modules, more projects, and Book a Demo.

**Project content model.** Required editorial fields are title, slug, summary, location, type, status, date range or verified duration, project manager credit, build scale, approved hero image, and at least one verified PBM workflow. Optional fields include developer and contractor, milestone gallery, module tags, outcomes, quotes, and related stories. Store image owner, permission status, credit, caption, and alt text for each asset. Store source notes and approvals alongside each workflow and outcome.

**Initial candidate.** McCulloch Circle Custom Home, Houston, Texas. Arinze Charles Chidolue’s portfolio identifies it as a completed custom home. The HAR listing identifies a 2025 build with three stories and 5,431 square feet. Keep the project in draft until PBM confirms the build duration, project manager credit, and its role on this specific build. Obtain permission for selected listing images or use approved originals. The broader 37-unit, 12-development portfolio supports Company credentials and should be attributed to Arinze’s construction experience.

### Implementation

Explain the sequence from discovery and data collection through validation, configuration of six modules, departmental training, acceptance testing, and Executive Proof of Concept. The 21-day roadmap ends at the executive review for the agreed initial scope. Go-live follows approval. Show prerequisites such as project data, budgets, schedules, inventory records, and stakeholder availability. Explain rollout and ongoing support separately. Use the Periwinkle Empire engagement here once approved, with its figures labeled as implementation scope and training.

### Resources, Company, and Support

Resources helps prospects evaluate PBM and find webinars. Event pages distinguish upcoming registrations from past recordings. Company explains the relationship between PBM and DPAnalytics and introduces the team and its construction experience. Contact routes general enquiries, sales prospects, and existing users to their appropriate destinations. Support explains the current help channels and gives users a clear path back to Log In.

### Book a Demo

Explain what the conversation covers and what happens next. Ask for name, business email, company, and role. Make project priorities optional. Provide a confirmation with the next step and an alternate contact route if the form fails. Keep one consistent demo destination across the site.

## 5. Content migration and redirects

| Current content | Redesign treatment |
|---|---|
| `/how-it-works` | Redirect to `/platform/tour`. Reuse verified product walkthrough content. |
| `/cost-management`, `/project-tracking` | Redirect to `/platform/cost-control` and `/platform/project-management`, respectively. |
| `/document-management`, `/procurement` | Review feature status, traffic, and backlinks. Redirect each to a genuinely equivalent page or section after content mapping. |
| Collaboration card and external analytics demo | Explain verified collaboration workflows in context. Give Business Intelligence an on-site page and link to the external demo only if the sample remains approved. |
| `/about` | Redirect to `/company`. Place selected framework language in the company or product story when it clarifies the offer. |
| `/vs-spreadsheets`, `/events` | Redirect to their new Resources destinations. Preserve event registration and replay links where relevant. |
| `/training`, `/contact-support` | Map training to Implementation or Support according to the audience. Consolidate support requests at `/support`. |
| `/pricing` | Review demand and agree the buyer-facing approach before changing the URL. Remove internal business-model language and reconcile any signup promises with the sales journey. |
| `/book-demo`, `/contact`, `/support`, legal routes | Retain routes and update content and internal links. |

Use permanent redirects for confirmed URL moves. Update links to their final destinations, regenerate the sitemap, and test redirects and forms before launch. Check legacy home anchors against the new navigation.

## 6. Launch scope and acceptance

**Launch scope.** Home, Platform and module content, Who We Serve, Implementation, Company, Resources, Contact, Support, and Demo. Publish Projects with at least one approved build story. Until then, keep its draft pages private and hold the public nav link and featured home slot. Add audience detail pages, project filtering, and further case studies as content grows.

**Content sign-off.** Product confirms module availability and approves screenshots. Implementation confirms roadmap wording and client engagement claims. The project team confirms project dates, credits, workflows, and outcome evidence. Marketing clears photo rights and placement. Sales confirms the demo process and pricing visibility.

**Verification.** Test key journeys on desktop and mobile. Confirm keyboard access, navigation labels, breadcrumbs, accessible gallery controls, and image alt text. Verify every demo link, support path, app link, and redirect. Track project opens, project-to-module clicks, demo starts, and successful demo submissions to see which content helps visitors take the next step.

## 7. Source references

- PBM Corporate Profile v4, especially the platform, six modules, portfolio experience, onboarding, and engagement process.
- Arinze Chidolue General Contractor Resume, completed construction portfolio.
- PBM data implementation notes covering inventory alerts, portfolio reporting, organization-level data access, embedded analytics, and cloud licensing.
- [Current PBM website](https://personalbuildmanager.com/) and [pricing page](https://personalbuildmanager.com/pricing).
- [HAR listing and photo gallery for 3209 McCulloch Circle](https://www.har.com/homedetail/3209-mcculloch-cir-houston-tx-77056/3197621).
