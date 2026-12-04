# PBM Website Build Brief

2 December 2026 · Design, copy, development, and launch handoff

## 1. Build objective

Build a marketing website for Personal Build Manager (PBM), a construction project management and business intelligence platform from DPAnalytics Solutions LLC. Help real estate developers, general contractors, and builders see how PBM fits their work and book a discovery conversation and product demo. Use a demo-led subscription journey for launch. Sales should confirm pricing, packaging, and any self-service signup path before those appear on the website.

The site should answer four buyer questions in order: What can I manage? What will I see and do in the product? Where has it been used? How do I get started? Lead with actual workflows and approved product views, then use Projects and Implementation to support the buying decision.

**Primary action:** Book a Demo. **Secondary actions:** Take the Product Tour and View Projects. **Existing users:** Log In and Support.

## 2. Navigation and routes

Header order: **Platform · Who We Serve · Projects · Implementation · Resources · Company**. The logo returns Home. Place Log In and Book a Demo at the right edge. On mobile, expose the same groups in a keyboard-accessible menu. Link the group label to its overview where there is a submenu. Use breadcrumbs on detail pages.

| Group | Routes | Launch treatment |
|---|---|---|
| Home | / | Public landing page |
| Platform | /platform, /platform/tour | Overview and guided tour |
| Modules | /platform/project-management, /platform/task-management-scheduling, /platform/inventory-management, /platform/cost-control, /platform/automated-reporting, /platform/business-intelligence | Six detail pages with a shared template |
| Who We Serve | /who-we-serve | One overview with developer and contractor/builder sections |
| Projects | /projects, /projects/{slug} | Index and one detail per approved build. Expose navigation and homepage feature when the first story is cleared. |
| Implementation | /implementation | Delivery roadmap, readiness, training, support, and approved engagement proof |
| Resources | /resources, /resources/pbm-vs-spreadsheets, /resources/webinars | Resource hub, comparison, and event listing |
| Company | /company, /contact | Company, people, and enquiry routing |
| Utilities | /book-demo, /support, /privacy, /terms, /careers | Demo, help, and footer routes. Surface Careers when maintained. |

Footer: repeat the primary groups, add Contact, Support, Log In, and legal links. Verify the app login destination before launch. Use the companion Information Architecture for legacy route mapping.

## 3. Homepage blueprint and starter copy

| Order | Section | Copy and build direction |
|---|---|---|
| 1 | Hero | **Know what needs attention across your construction projects.** See where spending is drifting from budget, which tasks are overdue, and what materials are running low. PBM brings those details into one place so your team can follow up while there’s time to act. Buttons: **Book a Demo** and **Take the Product Tour**. Visual: approved portfolio dashboard with a clear focal point. |
| 2 | Three decisions | **Investigate budget changes.** Compare expenditure with budget and open the cost detail behind a variance. **Follow up on overdue work.** See which tasks are behind and who owns the next step. **Know what to reorder.** Receive scheduled emails for assigned items below their stock thresholds. |
| 3 | Featured project | Use an approved exterior photograph. Show project name, location, duration, manager, and one verified PBM workflow. Use **View Project** and **Explore All Projects**. Keep this section unpublished until the story is approved. |
| 4 | Platform | **From project setup to portfolio reporting.** Show the six modules and link to their pages. Label each card by the work it helps a buyer do. |
| 5 | Who We Serve | **See how PBM fits your team.** Route developers to portfolio oversight and contractors/builders to site execution, materials, and costs. |
| 6 | Implementation | **A structured path from discovery to executive review.** Preview what gets configured, who gets trained, and what leadership sees at the Executive Proof of Concept. Link to Implementation. |
| 7 | Demo close | **See PBM with your project priorities in mind.** In a live walkthrough, review the workflows that matter most to your team. Button: **Book a Demo**. |

## 4. Product pages and demonstration

**Platform overview.** Open with “One view of project execution, costs, materials, and performance.” Show how a project record feeds tasks, spend, inventory, reporting, and portfolio insight. Include approved web and mobile coverage, module links, and a buyer FAQ. Explain that users can open analytics in PBM without a separate Power BI sign-in and dashboard access is scoped to their organization. Verify release coverage before naming available platforms or linking app stores.

**Product tour.** Use four simple walkthrough steps: open the portfolio dashboard, investigate a cost variance, identify the owner of an overdue task, then review an example low-stock email. Use scrubbed screenshots or a clearly labeled sample environment. Explain that stock alerts are scheduled and depend on refreshed data. Offer transcript or equivalent text for video and link each step to its module. End with Book a Demo.

| Module | Starter headline | Workflow and evidence to show |
|---|---|---|
| Project Management | **See where each project stands.** | Set up a project and move from phases to milestones and progress. Show an approved project overview. |
| Task Management & Scheduling | **Find overdue work and who owns it.** | Follow a late task from milestone to owner and due date. Show a task list or schedule view. |
| Inventory Management | **Know which materials are running low.** | Show how an assigned stock item below its threshold appears in the owner’s scheduled email. Use a redacted alert and inventory view. |
| Project Expenditure & Cost Control | **See what’s behind a budget variance.** | Compare budget and expenditure, then open the underlying cost detail. Show both views and explain budget or BOQ alignment where relevant. |
| Automated Reporting | **Spend less time assembling project updates.** | Show a representative progress, expenditure, or inventory report and explain its audience and confirmed delivery cadence. |
| Business Intelligence | **See which projects need attention across the portfolio.** | Show the portfolio dashboard and the move to project-level cost or milestone details. Explain in-app access without a separate reporting login. |

Every module page uses a hero and outcome, one annotated workflow, relevant capabilities, related modules or verified projects, and a demo button. Use approved subscriber entitlements when describing availability. Keep cloud licensing out of module navigation. Include it under Implementation only if offered to customers.

## 5. Projects and case-study template

The index uses a featured project and a grid of approved case studies. Cards show a photo, location, build type, status, and what the team used PBM for. Add filters for location and build type when the collection warrants them.

**Detail page order:** exterior hero → project facts → build context → milestone gallery → how PBM was used → documented outcome or approved quote → related modules → demo.

- Put **location, duration, project manager, and scale** in the facts strip. Include build dates, status, and approved contractor or developer credit below it. On mobile, use two columns or stacked facts.
- Give the PBM story a specific sequence: what the team saw, who took action, and what happened next. Use a build photo and a redacted PBM view from the same stage when available. Publish measured outcomes only with supporting evidence.
- Store the project title, slug, location, status, date range, duration, role credits, metrics, workflows, linked modules, and claims approval. Store usage rights, credit, crop, alt text, and caption for each image.

**First candidate: McCulloch Circle Custom Home.** The Houston project is listed in Arinze Charles Chidolue’s completed construction portfolio and the HAR listing describes a 2025, three-story, 5,431-square-foot home. Draft the story with these facts. Before public release, confirm construction dates or duration, Arinze’s exact project credit and the project manager’s name, one workflow used on this build, and rights to selected photographs. Attribute the wider 37-unit and 12-development figures to Arinze’s construction portfolio. [HAR listing and photograph reference](https://www.har.com/homedetail/3209-mcculloch-cir-houston-tx-77056/3197621).

## 6. Other page requirements

| Page | Content and action |
|---|---|
| Who We Serve | Developer section leads with portfolio risk and cost visibility. Contractor/builder section leads with schedules, accountability, and materials. Each section links to relevant modules, a verified project when available, and the demo. |
| Implementation | Show discovery and data collection, validation and six-module configuration, departmental training and testing, then Executive Proof of Concept. Describe 21 days as the path to the executive review for the agreed initial scope, subject to data readiness and participation. Go-live follows approval. Explain rollout and support afterward. Add approved Periwinkle Empire evidence here. |
| Resources | Group the comparison, events, and help by reader need. Compare workflows such as gathering portfolio status, tracing a variance, and alerting stock owners. Give webinar records a state, date, timezone, and registration or replay action. |
| Company | Describe PBM, DPAnalytics, the delivery team, and construction experience. Link to Projects and Implementation. |
| Contact and Support | Route general enquiries, sales, and existing-user issues. Display confirmed contact methods and provide a clear sign-in route. |
| Book a Demo | Heading: **See PBM in action.** Explain that the team will walk through relevant workflows and discuss fit. Fields: name, work email, company, role, and optional project priorities. Provide accessible validation, clear error and success states, and an alternate contact method. Route submissions to the agreed sales inbox or CRM. |

## 7. Design and implementation

- Use a photo-led layout for Projects and a product-led layout for Platform. Use large finished-build photographs and purposeful annotations on authentic product screenshots. Carry the approved PBM identity through typography, colors, and controls.
- Build reusable navigation, CTA, module card, project card, fact strip, screenshot, gallery, roadmap, FAQ, and form components. Use a consistent hierarchy and readable mobile layouts. Gallery controls must support keyboard use, visible focus, and accessible labels.
- Use reusable content types for Modules, Projects, Webinars, and People. Support draft and published states and preview. Link modules and projects in both directions. Use a shared settings record for app and support links, demo destination, and footer information.
- Use responsive images and lazy-load lower-page media. Keep the first view usable with text and a static visual. Apply unique page titles and descriptions, canonical URLs, open-graph images, sitemap entries, and tested redirects. Keep drafts out of the sitemap and public navigation.
- Track demo starts and successful submissions, project opens, project-to-module visits, and tour step usage. Exclude form field values from analytics events.

## 8. Launch checklist and owners

| Owner | Approval or test |
|---|---|
| Product and data | Verify released workflows, access scope, email cadence, entitlements, screenshots, and mobile coverage. |
| Sales and implementation | Confirm demo routing and response process, subscription packaging, roadmap wording, and approved client proof. |
| Project team and marketing | Verify case-study facts, claims, credits, and photo permissions. Select the homepage feature. |
| Design and content | Check page hierarchy, reusable templates, responsive galleries, readable dashboard crops, and consistent copy. |
| Development and QA | Verify links, menu and gallery keyboard operation, form success and failure states, analytics events, redirects, sitemap, and private draft behavior. |

Build sequence: establish shared navigation and content models, build Home and Platform with the demo path, add modules and Implementation, then assemble the verified Projects collection and remaining utility pages. Run an end-to-end test from homepage through a successful demo submission and confirm delivery of the lead.

**Source inputs:** PBM Corporate Profile v4, PBM data implementation notes, Arinze Chidolue’s construction portfolio, HAR project listing, and the existing PBM site audit. The companion IA contains the full migration map and launch scope.
