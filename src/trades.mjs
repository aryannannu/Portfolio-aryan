// What makes each project's industry recognisable: the molecule shapes, the marker in the side index and the small drawings.
export const trades = {
  'sline-sales': { label: 'Elevator sales', shapes: ['lift', 'ship'], rider: 'lift', industry: 'Elevators', icons: { problem: 'phone', pipeline: 'floors', delivery: 'ship', decisions: 'lift', mobile: 'mobile', now: 'tower' } },
  'sline-services': { label: 'Elevator service', shapes: ['liftfix', 'pin'], rider: 'lift', icons: { problem: 'phone', decision: 'pin', client: 'sos', technician: 'wrench', change: 'signal' } },
  'arcgrow': { label: 'Architecture', shapes: ['plan', 'tower'], rider: 'level', industry: 'Architecture', icons: { problem: 'plan', approach: 'compass', modules: 'tower', mobile: 'helmet' } },
  'psquare-website': { label: 'Design studio', shapes: ['web', 'theme'], rider: 'cursor', industry: 'Design and software studio', icons: { first: 'web', work: 'screens', themes: 'theme' } },
  'enterprise-hr': { label: 'Human resources', shapes: ['badge', 'org'], rider: 'person', industry: 'Human resources', icons: { problem: 'copies', decision: 'org', experience: 'clock', change: 'badge' } },
  'procurement': { label: 'Procurement', shapes: ['cart', 'scale'], rider: 'doc', industry: 'Procurement', icons: { problem: 'copies', decision: 'nodes', workflow: 'scale', change: 'cart' } },
  'real-estate': { label: 'Real estate', shapes: ['home', 'key'], rider: 'pin', industry: 'Real estate', icons: { problem: 'pin', decision: 'key', broker: 'tower', buyer: 'home', change: 'signal' } },
  'workflow-automation': { label: 'Workflow automation', shapes: ['nodes', 'gantt'], rider: 'node', industry: 'Process automation', icons: { problem: 'clock', decision: 'org', builder: 'gantt', dependency: 'nodes', change: 'signal' } },
  'construction-erp': { label: 'Construction', shapes: ['crane', 'qr'], rider: 'hook', industry: 'Construction', icons: { problem: 'crane', decision: 'qr', site: 'helmet', resources: 'boxes', change: 'wrench' } },
  'sline-tech': { label: 'Service software', shapes: ['webgear', 'lift'], rider: 'cursor', industry: 'Service software', icons: { problems: 'wrench' } },
};
// Drawn on a 64 grid. The part with class mv is the one that moves.
const draw = {
  lift: '<path d="M12 6h30v52H12zM20 12h14"/><g class="mv door-l"><path d="M16 18h11v40"/></g><g class="mv door-r"><path d="M38 18H27v40"/></g><path d="m50 26 4-5 4 5M50 36l4 5 4-5"/>',
  floors: '<path d="M8 58V6M56 58V6M8 58h48M8 41h48M8 24h48M8 6h48"/><g class="mv up"><path d="M25 45h14v13H25zM32 45v13"/></g>',
  ship: '<g class="mv bob"><path d="M8 38h48l-6 14H14zM16 38V26h12v12M28 38V26h12v12M22 26V14h12v12M46 38V22h5v16"/></g><path d="M4 58c5-4 9-4 14 0s9 4 14 0 9-4 14 0 9 4 14 0"/>',
  phone: '<rect x="20" y="16" width="24" height="42" rx="5"/><path d="M29 52h6"/><g class="mv ring"><path d="M14 14c10-10 26-10 36 0M20 8c7-5 17-5 24 0"/></g>',
  mobile: '<rect x="18" y="6" width="28" height="52" rx="6"/><path d="M28 52h8"/><g class="mv up"><path d="M25 40h14M25 33h14"/></g><path d="M25 16h14"/>',
  tower: '<path d="M14 58V12h22v46M36 26h14v32M8 58h48"/><g class="mv glow"><path d="M21 21h2M28 21h2M21 31h2M28 31h2M21 41h2M28 41h2M42 35h2M42 45h2"/></g>',
  pin: '<path d="M6 50l16-6 20 8 16-6V30M6 50V26l8-3"/><g class="mv drop"><path d="M32 40S19 28 19 18a13 13 0 0 1 26 0c0 10-13 22-13 22z"/><circle cx="32" cy="18" r="4.500"/></g>',
  sos: '<circle cx="32" cy="32" r="13"/><path d="M32 26v7M32 38v.1"/><g class="mv pulse"><circle cx="32" cy="32" r="22"/></g>',
  wrench: '<g class="mv turn"><path d="M52 16 43 25l-5-5 9-9a13 13 0 0 0-17 17L10 48a4.500 4.500 0 0 0 6 6l20-20a13 13 0 0 0 16-18z"/></g>',
  signal: '<path d="M32 50v.1"/><g class="mv glow"><path d="M23 41c5-5 13-5 18 0M15 32c10-9 24-9 34 0M7 23c14-13 36-13 50 0"/></g>',
  plan: '<path d="M8 8h48v48H36M24 56H8V8M8 32h18M36 32h20M34 8v12"/><g class="mv swing"><path d="M36 56V44"/></g><path d="M24 56a12 12 0 0 1 12-12"/>',
  compass: '<circle cx="32" cy="10" r="4"/><g class="mv swing"><path d="M32 14 20 52"/></g><path d="M32 14l12 38M12 46c12 10 28 10 40 0"/>',
  helmet: '<path d="M10 44v-4a22 22 0 0 1 44 0v4M4 44h56v7H4z"/><g class="mv up"><path d="M26 34V18h12v16"/></g>',
  web: '<rect x="6" y="10" width="52" height="42" rx="5"/><path d="M6 20h52M14 30h20M14 38h14"/><g class="mv point"><path d="M38 32l14 6-6 2-2 6z"/></g>',
  screens: '<rect x="6" y="12" width="38" height="28" rx="4"/><path d="M18 50h16M26 40v10"/><g class="mv up"><rect x="42" y="26" width="16" height="30" rx="4"/></g>',
  badge: '<rect x="14" y="12" width="36" height="46" rx="5"/><path d="M26 12V6h12v6"/><g class="mv up"><circle cx="32" cy="29" r="6"/><path d="M21 49c0-8 4-12 11-12s11 4 11 12"/></g>',
  org: '<rect x="22" y="6" width="20" height="14" rx="3"/><path d="M32 20v24M12 44V32h40v12"/><g class="mv glow"><path d="M4 44h16v13H4zM24 44h16v13H24zM44 44h16v13H44z"/></g>',
  clock: '<circle cx="32" cy="32" r="25"/><g class="mv turn"><path d="M32 32V15"/></g><path d="M32 32l12 7"/>',
  copies: '<path d="M8 14h28v36H8zM15 24h14M15 32h14"/><g class="mv up"><path d="M42 20h14v36H28v-6"/></g>',
  nodes: '<rect x="4" y="8" width="20" height="16" rx="4"/><rect x="4" y="40" width="20" height="16" rx="4"/><rect x="42" y="24" width="18" height="16" rx="4"/><g class="mv glow"><path d="M24 16c12 0 8 16 18 16M24 48c12 0 8-16 18-16"/></g>',
  scale: '<path d="M32 8v48M20 56h24"/><g class="mv swing"><path d="M10 16h44M10 16L4 36h12zM54 16l-6 20h12z"/></g>',
  cart: '<g class="mv bob"><path d="M4 12h9l8 30h29l8-22H15"/><circle cx="25" cy="52" r="4"/><circle cx="46" cy="52" r="4"/></g>',
  key: '<g class="mv swing"><circle cx="20" cy="32" r="12"/><path d="M32 32h28M48 32v11M57 32v8"/></g>',
  home: '<path d="M5 32L32 8l27 24M12 27v30h40V27"/><g class="mv glow"><path d="M26 57V40h12v17"/></g>',
  gantt: '<path d="M6 6v52h52"/><g class="mv point"><path d="M14 14h20v8H14zM26 28h22v8H26zM38 42h18v8H38z"/></g>',
  crane: '<path d="M20 58V8M28 58V18M6 18h54M24 6L6 18M24 6l34 12M12 58h24"/><g class="mv up"><path d="M50 18v18M43 36h14v10H43z"/></g>',
  qr: '<path d="M8 8h18v18H8zM38 8h18v18H38zM8 38h18v18H8zM38 38h7v7h-7zM50 50h6v6h-6zM50 38h6M38 54h5"/><g class="mv up"><path d="M4 32h56"/></g>',
  boxes: '<path d="M6 34h24v24H6zM34 34h24v24H34zM18 34v8M46 34v8"/><g class="mv up"><path d="M20 8h24v24H20zM32 8v8"/></g>',
  theme: '<circle cx="32" cy="32" r="22"/><g class="mv turn"><path d="M32 10v44M32 18l12-3M32 26h21M32 36h21M32 46l13 2"/></g>',
};
export const icon = n => `<svg class="trade" viewBox="0 0 64 64" aria-hidden="true">${draw[n]}</svg>`;
const riders = { person: '<svg viewBox="0 0 22 26"><path d="M11 2a5 5 0 1 0 .01 0zM2 24c0-7 4-10 9-10s9 3 9 10z"/></svg>', doc: '<svg viewBox="0 0 22 26"><path d="M3 2h11l5 5v17H3zM7 12h8M7 17h8"/></svg>', pin: '<svg viewBox="0 0 22 26"><path d="M11 25S2 16 2 10a9 9 0 0 1 18 0c0 6-9 15-9 15z"/></svg>', node: '<svg viewBox="0 0 22 26"><path d="M2 7h18v12H2zM11 7V2M11 19v5"/></svg>', hook: '<svg viewBox="0 0 22 26"><path d="M11 1v8M3 9h16v14H3z"/></svg>', lift: '<svg viewBox="0 0 22 26"><rect x="1" y="1" width="20" height="24" rx="2"/><path class="dl" d="M4 5h7v17H4z"/><path class="dr" d="M11 5h7v17h-7z"/></svg>', level: '<svg viewBox="0 0 22 26"><path d="M2 6h18L11 18zM11 18v7M3 25h16"/></svg>', cursor: '<svg viewBox="0 0 22 26"><path d="M3 3l16 9-7 2-3 8z"/></svg>' };
export const rider = n => `<i class="rider r-${n}" aria-hidden="true">${riders[n]}</i>`;
