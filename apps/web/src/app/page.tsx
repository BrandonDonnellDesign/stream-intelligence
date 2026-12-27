const platforms = [
  { name: "YouTube", color: "text-red-400", status: "Adapter planned" },
  { name: "Twitch", color: "text-violet-400", status: "Adapter planned" },
  { name: "Kick", color: "text-emerald-400", status: "Adapter planned" },
];
const modules = [
  ["Global Discovery", "Search public live streams by platform, category, language, title, and audience."],
  ["Live Monitoring", "Collect snapshots independently of the dashboard and preserve metric history."],
  ["Creator Intelligence", "Compare channels and understand stream performance over time."],
  ["AI Analyst", "Ask questions about trends, outliers, and creator performance using sourced data."],
];
export default function Home() {
  return <main className="shell">
    <header className="topbar"><div className="brand"><span className="brand-mark">S</span><span>STREAM<span className="muted">INTELLIGENCE</span></span></div><span className="status"><i /> FOUNDATION PREVIEW</span></header>
    <section className="hero"><p className="eyebrow">CROSS-PLATFORM STREAMING INTELLIGENCE</p><h1>See what’s live.<br/><span>Understand what’s growing.</span></h1><p className="intro">Discover live content, monitor audience movement, and surface emerging creators across YouTube, Twitch, and Kick.</p><div className="actions"><a className="primary" href="#platforms">Explore the platform</a><span className="subtle">Foundation scaffold · No live data connected</span></div></section>
    <section id="platforms" className="platforms">{platforms.map(p => <article className="platform" key={p.name}><div className={`platform-name ${p.color}`}>{p.name}</div><div className="platform-status">{p.status}</div></article>)}</section>
    <section className="section-head"><div><p className="eyebrow">CORE CAPABILITIES</p><h2>One intelligence layer.<br/>Three streaming ecosystems.</h2></div><span className="section-note">Built for global discovery</span></section>
    <section className="modules">{modules.map(([title, description], i) => <article className="module" key={title}><span className="module-index">0{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</section>
    <footer>STREAM INTELLIGENCE <span>Independent platform · SaaS + self-hosted</span></footer>
  </main>;
}
