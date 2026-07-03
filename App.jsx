import { useState, useMemo, Fragment } from 'react'



/* ---------------- Icons (inline, no deps) ---------------- */
const Icon = ({ d }) => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const ICONS = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  folder: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  clock: "M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  invoice: "M6 2h9l3 3v17H6zM9 8h6M9 12h6M9 16h4",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1 1.56V21a2 2 0 11-4 0v-.09a1.7 1.7 0 00-1-1.56 1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.7 1.7 0 00.34-1.87 1.7 1.7 0 00-1.56-1H3a2 2 0 110-4h.09a1.7 1.7 0 001.56-1 1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06a1.7 1.7 0 001.87.34H9a1.7 1.7 0 001-1.56V3a2 2 0 114 0v.09a1.7 1.7 0 001 1.56 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06a1.7 1.7 0 00-.34 1.87V9a1.7 1.7 0 001.56 1H21a2 2 0 110 4h-.09a1.7 1.7 0 00-1.56 1z",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  box: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"
};

/* ---------------- Mock data ---------------- */
const WEEK_HOURS = [3.5, 5.2, 4.8, 6.5, 7.1, 2.4, 1.2]; // Mon..Sun
const DAY_LABELS = ["M","T","W","T","F","S","S"];

const TASKS = [
  { name: "Wire up cart persistence — EShop.jsx", pri: "high", done: false },
  { name: "Refactor BINSTOCK filter module", pri: "med", done: false },
  { name: "Write README for UserManager repo", pri: "low", done: true },
  { name: "Fix mobile nav overlap — portfolio", pri: "med", done: false },
  { name: "Deploy weather app to GH Pages", pri: "high", done: false },
  { name: "Review PrivatePay contract tests", pri: "low", done: true },
];

const PROJECTS = [
  { name: "EShop Storefront", client: "Personal / OSS", pct: 72, color: "var(--accent)" },
  { name: "BINSTOCK Console", client: "Warehouse client", pct: 91, color: "var(--teal)" },
  { name: "Pulse Analytics", client: "Internal tool", pct: 45, color: "var(--accent)" },
  { name: "PrivatePay (FHE)", client: "Research build", pct: 30, color: "var(--teal)" },
];

const FIRST = ["Aarav","Isha","Rohan","Meera","Kabir","Ananya","Vivaan","Diya","Arjun","Sara",
  "Reyansh","Priya","Aditya","Kavya","Yash","Tara","Ishaan","Nisha","Dev","Riya"];
const LAST = ["Sharma","Patel","Verma","Nair","Iyer","Gupta","Rao","Mehta","Joshi","Singh",
  "Kapoor","Chauhan","Desai","Bhatt","Pillai","Reddy","Malhotra","Sinha","Kulkarni","Agarwal"];
const ROLES = ["Admin","Editor","Viewer"];
const STATUSES = ["active","away","offline"];
const AV_COLORS = ["#ff6b35","#2dd4bf","#8b8dff","#ff9a5c","#4fd1c5"];

function genUsers(n){
  let s = 7;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const list = [];
  for (let i = 0; i < n; i++){
    const f = FIRST[i % FIRST.length];
    const l = LAST[(i * 3 + 2) % LAST.length];
    const role = ROLES[Math.floor(rand() * ROLES.length)];
    const status = STATUSES[Math.floor(rand() * (rand() > 0.15 ? 2 : 3))];
    const day = 1 + Math.floor(rand() * 27);
    list.push({
      id: i + 1,
      name: `${f} ${l}`,
      email: `${f.toLowerCase()}.${l.toLowerCase()}@forge.dev`,
      role,
      status,
      projects: 1 + Math.floor(rand() * 5),
      joined: `${String(day).padStart(2,"0")} Jun 2026`,
      color: AV_COLORS[i % AV_COLORS.length],
    });
  }
  return list;
}
const USERS = genUsers(20);

const PRODUCT_BASE = [
  "Wireless Mechanical Keyboard","4K Webcam Pro","USB-C Hub 8-in-1","Ergo Wireless Mouse",
  "27\" QHD Monitor","Noise-Cancelling Headset","Portable SSD 1TB","Laptop Stand — Aluminium",
  "RGB Desk Lamp","Bluetooth Speaker Mini","Mechanical Numpad","Webcam Privacy Cover",
  "USB-C Charging Cable 2m","Wireless Charging Pad","34\" Ultrawide Monitor",
  "Gaming Headset RGB","External HDD 2TB","Adjustable Monitor Arm","Smart LED Strip",
  "Portable Bluetooth Mic","Split Ergonomic Keyboard","Vertical Wireless Mouse",
  "Dual USB-C Dock","Curved 32\" Monitor","Studio Headphones","NVMe SSD 512GB",
  "Foldable Laptop Riser","Ambient Desk Light","Travel Speaker Pouch","Wireless Trackball",
  "Compact Mechanical Board","4-Port USB Hub","Wireless Presenter Remote","Cable Management Box",
  "Desk Mat XL","Monitor Light Bar","Portable Power Bank 20K","USB Microphone",
  "Ring Light Kit","Screen Cleaning Kit","Wireless Earbuds","Docking Station Pro",
  "Anti-Glare Screen Filter","Adjustable Footrest","Standing Desk Converter","Cable Clips Set"
];
const CATEGORIES = ["Peripherals","Audio","Storage","Displays","Accessories"];

function genProducts(n){
  let s = 19;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  return PRODUCT_BASE.slice(0, n).map((name, i) => {
    const stock = Math.floor(rand() * 120);
    const status = stock === 0 ? "outstock" : stock < 15 ? "low" : "instock";
    return {
      id: i + 1,
      name,
      category: CATEGORIES[i % CATEGORIES.length],
      price: 499 + Math.floor(rand() * 4500),
      stock,
      status,
    };
  });
}
const PRODUCTS_LIST = genProducts(45);

// deterministic pseudo-random heat data, 17 weeks x 7 days
function genHeat(seed){
  let s = seed;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const weeks = [];
  for (let w = 0; w < 18; w++){
    const days = [];
    for (let d = 0; d < 7; d++){
      const r = rand();
      let level = 0;
      if (r > 0.85) level = 4;
      else if (r > 0.65) level = 3;
      else if (r > 0.45) level = 2;
      else if (r > 0.25) level = 1;
      days.push(level);
    }
    weeks.push(days);
  }
  return weeks;
}
const HEAT = genHeat(42);
const HEAT_COLORS = ["#202128", "#3a2a1f", "#6b3f22", "#b0522b", "#ff6b35"];

/* ---------------- Waveform / bar chart ---------------- */
function HoursChart(){
  const max = Math.max(...WEEK_HOURS);
  const w = 520, h = 150, padL = 30, padB = 24, padT = 10;
  const barW = (w - padL) / WEEK_HOURS.length;

  const points = WEEK_HOURS.map((v, i) => {
    const x = padL + i * barW + barW / 2;
    const y = padT + (1 - v / max) * (h - padT - padB);
    return [x, y];
  });
  const linePath = points.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(" ");
  const areaPath = `${linePath} L${points[points.length-1][0]},${h-padB} L${points[0][0]},${h-padB} Z`;

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{overflow:"visible"}}>
      {[0,1,2,3].map(i => (
        <line key={i} x1={padL} x2={w} y1={padT + i*(h-padT-padB)/3} y2={padT + i*(h-padT-padB)/3}
          stroke="var(--border)" strokeWidth="1" />
      ))}
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff6b35" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#areaFill)" />
      <path d={linePath} fill="none" stroke="#ff6b35" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#101114" stroke="#ff6b35" strokeWidth="2" />
      ))}
      {DAY_LABELS.map((d, i) => (
        <text key={i} x={padL + i*barW + barW/2} y={h-4} fontSize="10" fill="#56575f"
          fontFamily="JetBrains Mono" textAnchor="middle">{d}</text>
      ))}
      {[0,1,2,3].map(i => (
        <text key={i} x={0} y={padT + i*(h-padT-padB)/3 + 3} fontSize="9" fill="#56575f" fontFamily="JetBrains Mono">
          {Math.round(max - i*(max/3))}h
        </text>
      ))}
    </svg>
  );
}

/* ---------------- Stat card ---------------- */
function StatCard({ label, value, sub, dir }){
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value display">{value}</div>
      <div className={`stat-sub ${dir}`}>
        {dir === "up" && "▲"} {dir === "down" && "▼"} {dir === "flat" && "—"} {sub}
      </div>
    </div>
  );
}

/* ---------------- Users view ---------------- */
function UsersView(){
  return (
    <div>
      <div className="page-title display">Users</div>
      <div className="page-sub">{USERS.length} members · {USERS.filter(u=>u.status==="active").length} active right now</div>
      <div className="panel">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th><th>Role</th><th>Status</th><th>Projects</th><th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="cell-user">
                      <div className="row-avatar" style={{background:u.color}}>
                        {u.name.split(" ").map(n=>n[0]).join("")}
                      </div>
                      <div>
                        <div className="cell-name">{u.name}</div>
                        <div className="cell-sub">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="role-tag">{u.role}</span></td>
                  <td>
                    <span className={`pill ${u.status}`}>
                      <span className="status-dot" style={{
                        background: u.status==="active" ? "var(--teal)" : u.status==="away" ? "var(--accent)" : "var(--text-faint)",
                        boxShadow: u.status==="active" ? "0 0 6px var(--teal)" : "none"
                      }}></span>
                      {u.status}
                    </span>
                  </td>
                  <td className="mono">{u.projects}</td>
                  <td className="cell-sub">{u.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Products view ---------------- */
function ProductsView(){
  const statusLabel = { instock: "In stock", low: "Low stock", outstock: "Out of stock" };
  return (
    <div>
      <div className="page-title display">Products</div>
      <div className="page-sub">{PRODUCTS_LIST.length} SKUs · {PRODUCTS_LIST.filter(p=>p.status==="low"||p.status==="outstock").length} need restocking</div>
      <div className="panel">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS_LIST.map(p => (
                <tr key={p.id}>
                  <td className="cell-name">{p.name}</td>
                  <td><span className="role-tag">{p.category}</span></td>
                  <td className="mono">₹{p.price.toLocaleString("en-IN")}</td>
                  <td className="mono">{p.stock}</td>
                  <td><span className={`pill ${p.status}`}>{statusLabel[p.status]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Settings view ---------------- */
function SettingsView({ email, setEmail }){
  return (
    <div>
      <div className="page-title display">Settings</div>
      <div className="page-sub">Manage your account details</div>
      <div className="panel">
        <div className="settings-field">
          <div className="settings-label">Email address</div>
          <input
            className="settings-input"
            type="email"
            placeholder="hp123@gmail.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <div className="settings-hint">This is the email used for login and notifications.</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Main App ---------------- */
function App(){
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const projectHits = PROJECTS
      .filter(p => p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q))
      .map(p => ({ type: "Project", label: p.name, sub: p.client }));
    const productHits = PRODUCTS_LIST
      .filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .map(p => ({ type: "Product", label: p.name, sub: p.category }));
    return [...projectHits, ...productHits].slice(0, 8);
  }, [query]);
  const nav = [
    { label: "Overview", icon: ICONS.grid },
    { label: "Projects", icon: ICONS.folder },
    { label: "Users", icon: ICONS.users },
    { label: "Products", icon: ICONS.box },
    { label: "Time", icon: ICONS.clock },
    { label: "Settings", icon: ICONS.gear },
  ];

  const totalHeat = useMemo(() => HEAT.flat().reduce((a,b)=>a + (b>0?1:0), 0), []);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">HP</div>
          <div className="brand-name">HP</div>
        </div>
        <nav className="nav">
          {nav.map(item => (
            <div key={item.label}
              className={`nav-item ${active === item.label ? "active" : ""}`}
              onClick={() => setActive(item.label)}>
              <Icon d={item.icon} />
              {item.label}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div><span className="status-dot"></span>Deployed · GH Pages</div>
          <div style={{marginTop:6}} className="mono">v0.4.2</div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <div className="greeting-label">Friday, July 3</div>
            <div className="greeting display">Evening build, <span className="accent-word">Harsh</span>.</div>
          </div>
          <div className="topbar-right">
            <div className="search-wrap">
              <div className="search">
                <Icon d={ICONS.search} style={{width:14,height:14}} />
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search projects, products…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                />
              </div>
              {query.trim() && (
                <div className="search-dropdown">
                  {searchResults.length === 0 ? (
                    <div className="search-empty">No matches for "{query}"</div>
                  ) : (
                    searchResults.map((r, i) => (
                      <div className="search-row" key={i}>
                        <span className={`role-tag search-type ${r.type === "Product" ? "type-product" : "type-project"}`}>{r.type}</span>
                        <div>
                          <div className="cell-name">{r.label}</div>
                          <div className="cell-sub">{r.sub}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            <div className="avatar">HJ</div>
          </div>
        </div>

        {active === "Users" ? (
          <UsersView />
        ) : active === "Products" ? (
          <ProductsView />
        ) : active === "Settings" ? (
          <SettingsView email={email} setEmail={setEmail} />
        ) : (
          <Fragment>
            <div className="stat-grid">
              <StatCard label="Active Projects" value="4" sub="1 due this week" dir="flat" />
              <StatCard label="Hours logged" value="30.7h" sub="12% vs last week" dir="up" />
              <StatCard label="Pending Invoices" value="₹18,400" sub="2 overdue" dir="down" />
              <StatCard label="Tasks closed" value="14/20" sub="70% complete" dir="up" />
            </div>

            <div className="grid-2">
              <div className="panel">
                <div className="panel-head">
                  <div>
                    <div className="panel-title display">Coding hours</div>
                    <div className="panel-title-sub">This week vs 7h/day target</div>
                  </div>
                  <div className="panel-tag mono">7 DAYS</div>
                </div>
                <HoursChart />
                <div className="wave-legend">
                  <span><span className="dot" style={{background:"#ff6b35"}}></span>Logged hours</span>
                  <span><span className="dot" style={{background:"var(--border)"}}></span>Grid lines = 3h steps</span>
                </div>
              </div>

              <div className="panel">
                <div className="panel-head">
                  <div>
                    <div className="panel-title display">Build log</div>
                    <div className="panel-title-sub">{totalHeat} active days · 18 weeks</div>
                  </div>
                </div>
                <div className="heatmap-wrap">
                  <div className="heatmap-grid">
                    {HEAT.map((week, wi) => (
                      <Fragment key={wi}>
                        {week.map((level, di) => (
                          <div key={di} className="heat-cell" style={{ background: HEAT_COLORS[level] }} />
                        ))}
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="heatmap-foot">
                  <span>Mar</span>
                  <span className="heat-scale">
                    Less {HEAT_COLORS.map((c,i) => <span key={i} className="heat-cell" style={{background:c}}></span>)} More
                  </span>
                </div>
              </div>
            </div>

            <div className="grid-3">
              <div className="panel">
                <div className="panel-head">
                  <div className="panel-title display">Today's tasks</div>
                  <div className="panel-tag mono">{TASKS.filter(t=>!t.done).length} open</div>
                </div>
                <div>
                  {TASKS.map((t, i) => (
                    <div className="task-row" key={i}>
                      <div className={`task-check ${t.done ? "done" : ""}`}></div>
                      <div className={`task-name ${t.done ? "done" : ""}`}>{t.name}</div>
                      <div className={`priority ${t.pri}`}>{t.pri.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel">
                <div className="panel-head">
                  <div className="panel-title display">Project progress</div>
                  <div className="panel-tag mono">4 total</div>
                </div>
                <div>
                  {PROJECTS.map((p, i) => (
                    <div className="project-row" key={i}>
                      <div className="project-top">
                        <div>
                          <div className="project-name">{p.name}</div>
                          <div className="project-client">{p.client}</div>
                        </div>
                        <div className="project-pct mono">{p.pct}%</div>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${p.pct}%`, background: p.color }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Fragment>
        )}
      </main>
    </div>
  );
}


export default App

