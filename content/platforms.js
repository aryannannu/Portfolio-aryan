// Five platform case studies, written from "portfolio_work_section_ai_brief.docx".
// Their screens are illustrative: drawn by scripts/screens/make.mjs with made-up sample data.
const change = list => ({ id: 'change', nav: 'What to change', title: 'Where it should go next', text: 'Design opportunities, not shipped features.', list });
const base = { role: '', ext: 'webp', concept: true };
export default [
{
  ...base, slug: 'enterprise-hr', dir: 'enterprise-hr', field: 'blue', title: 'Enterprise HR management platform',
  promise: 'Employee records, shifts, leave, benefits and payroll for several companies, connected in one system.',
  line: 'Employee records, attendance, benefits and payroll across several companies.', cover: ['web-01-dashboard'],
  stops: ['Overview', 'Organisation', 'Shifts', 'Payroll'],
  facts: [['Product', 'Multi-company HRMS'], ['Type', 'Enterprise SaaS']],
  summary: [['What it is', 'One place to manage people data and the payroll that depends on it.'], ['Who it serves', 'HR and payroll teams looking after more than one company.'], ['What it covers', 'Records, attendance, shifts, leave, benefits, loans, medical details and payroll.']],
  hero: ['web-01-dashboard', 'HR overview: attendance, requests and payroll across companies'],
  sections: [
    { id: 'problem', nav: 'Problem', title: 'The same person, entered many times', text: 'Payroll is only as right as the records underneath it, and those records lived in different places.', list: [['Scattered records', 'Employee information sat across separate modules and company files.'], ['Tangled dependencies', 'Attendance, shifts and payroll affect each other, but were managed apart.'], ['Repeated entry', 'Departments typed the same data again, and it stopped matching.'], ['Several companies, many rules', 'Payroll rules, benefits and structures differed, with no organised way to hold them.']] },
    { id: 'decision', nav: 'The decision', title: 'Start from the organisation, not the module', text: 'One company-aware structure sits under everything. Records, shifts and payroll all read from it.', list: [['One organisation chart', 'Departments and sub-departments stay in sync across the product.'], ['Connected employee records', 'A change in one module is seen by the others.'], ['Flexible salary rules', 'Payroll is configured for each company, not hard-coded.'], ['Payroll that explains itself', 'Clear states, checks and errors, so a held payment has a visible reason.']], shots: [['web-02-directory', 'The organisation chart, the team and one employee record']] },
    { id: 'experience', nav: 'Employee experience', title: 'From a shift to a payslip', text: 'Each step feeds the next, so a problem is found where it starts and not on pay day.', chain: [['Employee record', 'Role, team, pay group'], ['Shift and attendance', 'Hours, leave, clashes'], ['Benefits and loans', 'Additions, recoveries'], ['Payroll', 'Checked, then approved']], shots: [['web-03-shifts', 'Shift planning, with a clash caught before the week is published'], ['web-04-payroll', 'A payroll run: who is held, why, and what fixes it']] },
    change([['Show how records relate', 'Make links between modules visible, not only the data.'], ['Analytics that lead to action', 'Point to what needs a decision.'], ['Simpler payroll setup', 'Bring complex rules down to a few clear choices.'], ['Better exceptions and self-service', 'Let employees fix what only they know.']]),
  ],
},
{
  ...base, slug: 'procurement', dir: 'procurement', field: 'green', title: 'Procurement & purchase management platform',
  promise: 'Purchase requests, quotes and orders for several companies, joined in one trail.',
  line: 'Requests, quotes and purchase orders kept as one connected trail.', cover: ['web-04-comparison'],
  stops: ['Comparison', 'Request', 'Quotation', 'Order'],
  facts: [['Product', 'Procurement SaaS'], ['Type', 'Multi-company operations']],
  summary: [['What it is', 'One structured path from needing something to ordering it.'], ['Who it serves', 'Procurement teams buying for more than one company.'], ['What it covers', 'Item master, vendors, requisitions, quotations, comparison, orders and history.']],
  hero: ['web-04-comparison', 'Quotation comparison: three vendors against the average price'],
  sections: [
    { id: 'problem', nav: 'Problem', title: 'Every stage forgot the one before it', text: 'An order could be correct and still leave nobody sure why it was placed.', list: [['Disconnected stages', 'Requests, quotations and orders were managed as separate processes.'], ['Hidden preferences', 'It was hard to see which vendor suited which item.'], ['Prices without context', 'Comparing quotes took effort every time.'], ['Many companies, many records', 'Purchasing history grew harder to follow with each one.']] },
    { id: 'decision', nav: 'The decision', title: 'Give every step a parent', text: 'Each purchasing document keeps its link to the stage it came from.', chain: [['Purchase request', 'What is needed, and why'], ['Request for quotation', 'Several requests can join'], ['Comparison', 'Vendors side by side'], ['Purchase order', 'With its full history']], list: [['A central item master', 'Items are managed company by company in one place.'], ['Preferred vendors, per item', 'The choice sits on the item, not in someone\'s memory.'], ['More than one way to an order', 'From a request, a quotation or a techno-commercial review.'], ['History by company', 'Past purchases stay with the company that made them.']] },
    { id: 'workflow', nav: 'Procurement workflow', title: 'One pump, followed from request to order', text: 'The same purchase runs through these screens. The strip at the top always says where it is.', shots: [['web-02-request', 'Purchase request, with preferred vendors from the item master'], ['web-03-quotation', 'Three requests combined into one request for quotation'], ['web-05-order', 'Purchase order, and how it came about'], ['web-01-dashboard', 'All purchases in progress, by stage'], ] },
    change([['Spending insight', 'Show where money goes, across companies.'], ['Vendor performance', 'Track delivery and quality, not only price.'], ['Configurable approvals', 'Let each company set its own path.'], ['Clearer waiting states', 'Say who a purchase is waiting for.']]),
  ],
},
{
  ...base, slug: 'real-estate', dir: 'real-estate', field: 'yellow', title: 'Real estate operations platform',
  promise: 'A workspace for Dubai brokers and agencies, joined to the place where buyers look for a home.',
  line: 'Property inventory, customer relationships and agency workflows, with operations shaped by role.', cover: ['web-01-inventory', 'mobile-01-explore'],
  stops: ['Inventory', 'Leads', 'Site visits', 'Buyer website'],
  facts: [['Product', 'Real estate SaaS'], ['Market', 'Dubai property']],
  summary: [['What it is', 'Inventory, leads and visits in one workspace, with a buyer side attached.'], ['Who it serves', 'Property brokers, agencies and the people buying from them.'], ['What it covers', 'Listings, map, leads, contacts, calendar, agency profile, and buyer web and mobile.']],
  hero: ['web-01-inventory', 'Property inventory beside its map'],
  sections: [
    { id: 'problem', nav: 'Problem', title: 'A listing here, a buyer there', text: 'Selling a home joins a place, a person and a time. Each one was kept somewhere else.', list: [['Two sets of records', 'Property details and customer records were hard to manage together.'], ['Leads without a view', 'Brokers could not easily see how each sale was moving.'], ['Agency work in pieces', 'Listings, team members and customer contact were handled separately.'], ['A hard start for buyers', 'Finding a property and reaching its agency took too many steps.']] },
    { id: 'decision', nav: 'The decision', title: 'One property, two points of view', text: 'Brokers and buyers see the same listing, shaped for what each of them has to do.', list: [['Start on the map', 'Inventory and agencies can both be found by place.'], ['A structured pipeline', 'Every lead sits in a stage with a next step.'], ['Access by role', 'Each role gets its own tools and permissions.'], ['Verification when it helps', 'Agency setup works without KYB, which can be added.']] },
    { id: 'broker', nav: 'Broker experience', title: 'A day that runs from one place', text: 'Listings, leads, contacts and visits stay connected, so a broker arrives knowing the buyer and the home.', shots: [['web-02-leads', 'Leads by stage, each with its property and next step'], ['web-03-visits', 'Site visits on a calendar, with what to bring']] },
    { id: 'buyer', nav: 'Buyer experience', title: 'Look first, sign in when it matters', text: 'Anyone can browse. An account is needed only to keep a wishlist and a profile.', shots: [['web-04-buyer', 'Buyer website: homes, map and agency together']], phones: [['mobile-01-explore', 'Explore'], ['mobile-02-home', 'Property details'], ['mobile-03-saved', 'Saved homes']] },
    change([['Smarter discovery', 'Recommend homes from what a buyer keeps returning to.'], ['Deeper lead analytics', 'Show where leads slow down.'], ['Better conversations', 'Bring broker and client messages closer to the listing.'], ['Inventory and agency insight', 'Help an agency see how its listings and team are doing.']]),
  ],
},
{
  ...base, slug: 'workflow-automation', dir: 'workflow', field: 'green', title: 'Workflow automation & task management',
  promise: 'Build a process once, reuse it for every project, and let it decide when each task may start.',
  line: 'Reusable templates, dependencies and levels, and the logic that decides when a task may start.', cover: ['web-01-builder'],
  stops: ['Builder', 'Timeline', 'Dependencies', 'Validation'],
  facts: [['Product', 'Workflow SaaS'], ['Type', 'Process automation']],
  summary: [['What it is', 'A builder for project templates that carry their own order and rules.'], ['Who it serves', 'Teams that repeat complex work across departments.'], ['What it covers', 'Templates, departments, stages, levels, tasks, dependencies, timeline and validation.']],
  hero: ['web-01-builder', 'Workflow builder: levels, tasks and what connects them'],
  sections: [
    { id: 'problem', nav: 'Problem', title: 'Can I start yet?', text: 'Too much coordination went into a question the process itself should answer.', list: [['Coordination by hand', 'People kept projects moving with reminders and follow-ups.'], ['Invisible dependencies', 'Links between tasks were hard to define and harder to see.'], ['Rebuilt every time', 'Reusing a workflow meant configuring it again.'], ['Lost at scale', 'More departments and levels made a workflow difficult to manage.']] },
    { id: 'decision', nav: 'The decision', title: 'Keep four things apart', text: 'Structure, assignment, status and dependency are separate layers, so one can change without breaking the rest.', chain: [['Workflow', ''], ['Sub-workflow', ''], ['Department', ''], ['Stage', ''], ['Level', ''], ['Tasks', '']], list: [['Templates without dates', 'A template holds order and length. The start date belongs to the project.'], ['Side by side, or one by one', 'Work inside a level can run in parallel or in sequence.']] },
    { id: 'builder', nav: 'Workflow builder', title: 'The shape of the work, then its timing', text: 'Build the structure on a canvas, then read the same workflow as a Gantt chart counted in days.', shots: [['web-01-builder', 'Template structure beside its connected tasks'], ['web-03-timeline', 'Timeline preview: day 1 is whenever a project begins']] },
    { id: 'dependency', nav: 'Dependency system', title: 'Three rules cover the start of any task', text: 'Each rule is shown as a small picture and repeated as a plain sentence before it is saved.', list: [['After all selected tasks complete', 'The last one to finish starts it.'], ['After any selected task completes', 'The first one to finish starts it.'], ['When a selected task starts', 'They begin together.']], shots: [['web-02-dependency', 'Setting a rule, with its meaning in plain words'], ['web-04-check', 'Validation finds a circular rule before the template can be used']] },
    change([['Conditional automation', 'Allow rules that depend on an outcome.'], ['Larger maps', 'Keep dependencies readable when a workflow grows.'], ['Performance analytics', 'Show where workflows tend to wait.'], ['Watch blocked work', 'Surface delayed tasks early.']]),
  ],
},
{
  ...base, slug: 'construction-erp', dir: 'construction', field: 'blue', title: 'Construction operations & ERP platform',
  promise: 'Sites, materials, machines and crews, tracked from the office to the gate.',
  line: 'Sites, materials, equipment and field teams in one operational workflow.', cover: ['web-01-dashboard', 'mobile-02-scan'],
  stops: ['Overview', 'Materials', 'QR ticket'],
  facts: [['Product', 'Construction ERP'], ['Type', 'Field operations']],
  summary: [['What it is', 'A central system for what each construction site has, needs and is waiting for.'], ['Who it serves', 'Site teams, storekeepers and the people running several projects.'], ['What it covers', 'Sites, materials, tools, machinery, requests, QR tickets and tracking.']],
  hero: ['web-01-dashboard', 'Overview: site progress, open requests, stock and equipment'],
  sections: [
    { id: 'problem', nav: 'Problem', title: 'Where did the steel go?', text: 'Material moves all day. The record of it often did not.', list: [['Resources out of sight', 'It was hard to know what each site really had.'], ['Unclear movement', 'Material use and transfers needed better visibility.'], ['Separate equipment records', 'Tools and machinery were tracked in places that did not connect.'], ['Gaps in accountability', 'Manual tracking lost the moment something changed hands.']] },
    { id: 'decision', nav: 'The decision', title: 'Make every handover leave a mark', text: 'Resources and site work share one system, and a simple scan keeps it honest.', list: [['One inventory', 'Materials, tools and machinery are held together and split by site.'], ['Tickets with a QR code', 'Material carries its own record as it moves.'], ['Connected records', 'A request, its approval and its delivery can be traced as one.'], ['Only the essentials on site', 'Field teams see what they need for the task in hand.']] },
    { id: 'site', nav: 'Site operations', title: 'Big buttons, short sentences', text: 'On site, the phone asks one thing at a time: what is coming, scan it, count it.', phones: [['mobile-01-site', 'Today on site'], ['mobile-02-scan', 'Scanning a ticket'], ['mobile-03-receive', 'Confirming what arrived']] },
    { id: 'resources', nav: 'Resource management', title: 'Move it before you buy it', text: 'Stock is compared across sites first, then a ticket follows the material to the gate.', chain: [['Request', 'From the site'], ['Approval', 'By the project team'], ['Issue', 'From the store'], ['Receipt', 'Scanned at the gate']], shots: [['web-02-materials', 'Material inventory, compared by site'], ['web-03-ticket', 'A QR material ticket and everyone who handled it']] },
    change([['Live site inventory', 'Reduce the delay between use and record.'], ['Consumption and wastage', 'Show where material is lost.'], ['Equipment maintenance', 'Plan service before a machine stops.'], ['Field reporting', 'Make daily reports quicker to give and easier to use.']]),
  ],
}];
