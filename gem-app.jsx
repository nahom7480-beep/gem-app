import { useState, useEffect } from "react";

const THEMES = {
  green:  { name: "Neon Green",    primary: "#00ff88", glow: "rgba(0,255,136,0.25)", secondary: "#00cc6a" },
  blue:   { name: "Electric Blue", primary: "#00b4ff", glow: "rgba(0,180,255,0.25)", secondary: "#0090d4" },
  purple: { name: "Purple",        primary: "#a855f7", glow: "rgba(168,85,247,0.25)", secondary: "#8b3fd4" },
  orange: { name: "Orange",        primary: "#ff6b2b", glow: "rgba(255,107,43,0.25)", secondary: "#d4521a" },
  silver: { name: "Silver",        primary: "#c0c8d8", glow: "rgba(192,200,216,0.25)", secondary: "#9aa4b8" },
};

const PROJECTS = [
  { id: 1, name: "Hyperliquid", ticker: "$HYPE", type: "Perpetual DEX", badge: "Hot", badgeColor: "#00ff88", potential: "High", potentialColor: "#00ff88", score: 92, users: "1.24M", tvl: "$564.2M", tokenStatus: "Not Launched", network: "Hyperliquid Chain", community: 94, airdrop: 95, ecosystem: 89, liquidity: 90, activity: 91, logo: "H", logoColor: "#00d4aa", logoBg: "#0a2a24", why: ["Strong community and user growth", "High volume and deep liquidity", "Active farming and points system", "Potential for future airdrop"] },
  { id: 2, name: "BingX", ticker: "$BNX", type: "Centralized Exchange", badge: "Trending", badgeColor: "#f59e0b", potential: "Medium", potentialColor: "#f59e0b", score: 78, users: "890K", tvl: "$210M", tokenStatus: "Launched", network: "BNB Chain", community: 81, airdrop: 74, ecosystem: 77, liquidity: 85, activity: 79, logo: "B", logoColor: "#fff", logoBg: "#1a3a6b", why: ["Growing user base rapidly", "Regular airdrop campaigns", "Exchange token utility expanding", "Strong Asian market presence"] },
  { id: 3, name: "LayerZero", ticker: "$ZRO", type: "Interoperability Protocol", badge: "New", badgeColor: "#a855f7", potential: "Medium", potentialColor: "#f59e0b", score: 71, users: "540K", tvl: "$890M", tokenStatus: "Launched", network: "Multi-chain", community: 76, airdrop: 80, ecosystem: 72, liquidity: 68, activity: 70, logo: "L", logoColor: "#fff", logoBg: "#2a1a4a", why: ["Cross-chain infrastructure", "Large ecosystem of dApps", "Active developer community", "Future expansion roadmap"] },
  { id: 4, name: "Fuel Network", ticker: "$FUEL", type: "Modular Execution Layer", badge: "Hot", badgeColor: "#00ff88", potential: "Medium", potentialColor: "#f59e0b", score: 68, users: "320K", tvl: "$120M", tokenStatus: "Not Launched", network: "Fuel Chain", community: 70, airdrop: 85, ecosystem: 65, liquidity: 55, activity: 72, logo: "F", logoColor: "#00ff88", logoBg: "#0a2a0a", why: ["High-performance execution", "Modular architecture advantage", "Token launch anticipated", "Growing developer adoption"] },
  { id: 5, name: "Backpack", ticker: "$BACK", type: "Web3 Wallet + Exchange", badge: "New", badgeColor: "#a855f7", potential: "High", potentialColor: "#00ff88", score: 84, users: "680K", tvl: "$95M", tokenStatus: "Not Launched", network: "Solana", community: 88, airdrop: 90, ecosystem: 82, liquidity: 78, activity: 86, logo: "B", logoColor: "#fff", logoBg: "#1a0a3a", why: ["Innovative wallet + exchange hybrid", "Strong Solana ecosystem ties", "Token not yet launched — high upside", "XP system driving engagement"] },
  { id: 6, name: "OpenSea", ticker: "$SEA", type: "NFT Marketplace", badge: "Trending", badgeColor: "#f59e0b", potential: "Medium", potentialColor: "#f59e0b", score: 65, users: "2.1M", tvl: "$450M", tokenStatus: "Not Launched", network: "Multi-chain", community: 72, airdrop: 78, ecosystem: 68, liquidity: 80, activity: 62, logo: "O", logoColor: "#2081e2", logoBg: "#0a1a2a", why: ["Largest NFT user base", "Token long anticipated", "Multi-chain expansion ongoing", "Brand recognition unmatched"] },
];

const ALERTS = [
  { id: 1, icon: "🚀", title: "New campaign detected", desc: "Hyperliquid launched a new points season", time: "2m ago", color: "#00ff88" },
  { id: 2, icon: "⚡", title: "XP system updated", desc: "Backpack doubled XP rewards for trading", time: "15m ago", color: "#a855f7" },
  { id: 3, icon: "📈", title: "Activity accelerating", desc: "Fuel Network daily users up +34% this week", time: "1h ago", color: "#00b4ff" },
  { id: 4, icon: "🔥", title: "Community momentum rising", desc: "LayerZero Telegram crossed 500K members", time: "3h ago", color: "#f59e0b" },
  { id: 5, icon: "💎", title: "New campaign detected", desc: "OpenSea Pro beta access rewards active", time: "5h ago", color: "#00ff88" },
];

function RadarChart({ data, color, glow, size = 160 }) {
  const cx = size / 2, cy = size / 2, r = size * 0.38;
  const keys = Object.keys(data);
  const n = keys.length;
  const points = keys.map((k, i) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const val = data[k] / 100;
    return { x: cx + r * val * Math.cos(angle), y: cy + r * val * Math.sin(angle), lx: cx + (r + 22) * Math.cos(angle), ly: cy + (r + 22) * Math.sin(angle), label: k, value: data[k] };
  });
  const bgPoints = keys.map((_, i) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });
  const polyStr = points.map(p => `${p.x},${p.y}`).join(" ");
  const bgStr = bgPoints.map(p => `${p.x},${p.y}`).join(" ");
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      <defs>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      {[0.25, 0.5, 0.75, 1].map(scale => (
        <polygon key={scale} points={bgPoints.map(p => `${cx + (p.x - cx) * scale},${cy + (p.y - cy) * scale}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      ))}
      {bgPoints.map((p, i) => <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />)}
      <polygon points={bgStr} fill={`${color}08`} stroke={`${color}20`} strokeWidth="1" />
      <polygon points={polyStr} fill={`${color}22`} stroke={color} strokeWidth="2" filter="url(#glow)" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="3.5" fill={color} filter="url(#glow)" />
          <text x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.55)" fontSize="9" fontFamily="'DM Sans', sans-serif">{p.label}</text>
          <text x={p.lx} y={p.ly + 11} textAnchor="middle" dominantBaseline="middle" fill={color} fontSize="9" fontWeight="700" fontFamily="'DM Sans', sans-serif">{p.value}</text>
        </g>
      ))}
    </svg>
  );
}

function ScoreBar({ score, color, glow }) {
  return (
    <div style={{ position: "relative", height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${score}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, borderRadius: 99, boxShadow: `0 0 8px ${glow}` }} />
    </div>
  );
}

function ProjectCard({ project, theme, onClick }) {
  const { primary, glow } = THEMES[theme];
  return (
    <div onClick={onClick} style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: "16px", marginBottom: 12, cursor: "pointer", transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = `${primary}44`; }}
      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.035)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: project.logoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: project.logoColor, fontFamily: "'Clash Display', sans-serif", flexShrink: 0, border: `1px solid ${project.logoColor}22` }}>{project.logo}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{project.name}</span>
            <span style={{ background: `${project.badgeColor}18`, color: project.badgeColor, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99, border: `1px solid ${project.badgeColor}44`, fontFamily: "'DM Sans', sans-serif" }}>{project.badge}</span>
          </div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>{project.type}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: project.potentialColor, fontWeight: 700, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{project.potential}</div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "'DM Sans', sans-serif" }}>Potential</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>Farming Score</span>
        <span style={{ color: primary, fontWeight: 800, fontSize: 14, fontFamily: "'Clash Display', sans-serif" }}>{project.score}<span style={{ color: "rgba(255,255,255,0.3)", fontWeight: 400, fontSize: 11 }}>/100</span></span>
      </div>
      <ScoreBar score={project.score} color={primary} glow={glow} />
    </div>
  );
}

function HomeScreen({ theme, onProjectClick }) {
  const { primary, glow } = THEMES[theme];
  const [session] = useState("Asia Session");
  return (
    <div style={{ padding: "0 20px 100px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, marginBottom: 24 }}>
        <div>
          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Good Morning 👋</div>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 26, fontFamily: "'Clash Display', sans-serif" }}>Hello, <span style={{ color: primary }}>Nahom</span></div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 99, background: `linear-gradient(135deg, ${primary}44, ${primary}22)`, border: `2px solid ${primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: `0 0 16px ${glow}` }}>💎</div>
      </div>

      {/* Market Mood Card */}
      <div style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${primary}30`, borderRadius: 22, padding: "18px 20px", marginBottom: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -20, width: 120, height: 120, background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>Market Mood</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 14 }}>🌍</span>
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{session}</span>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: primary, display: "inline-block", boxShadow: `0 0 8px ${primary}` }} />
              <span style={{ color: primary, fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>Live</span>
            </div>
            <div style={{ color: primary, fontWeight: 800, fontSize: 28, fontFamily: "'Clash Display', sans-serif", lineHeight: 1.1, textShadow: `0 0 20px ${glow}` }}>Very Good</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>High activity and strong opportunities today</div>
          </div>
          <div style={{ opacity: 0.85 }}>
            <svg width="70" height="70" viewBox="0 0 70 70">
              <defs><filter id="g2"><feGaussianBlur stdDeviation="2.5" result="cb"/><feMerge><feMergeNode in="cb"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              {[[35,10,35,60],[10,35,60,35],[17,17,53,53],[17,53,53,17]].map(([x1,y1,x2,y2],i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={`${primary}60`} strokeWidth="1" />)}
              {[28,20,12].map((r,i) => <circle key={i} cx="35" cy="35" r={r} fill="none" stroke={primary} strokeWidth={i===0?"1.5":"1"} opacity={i===0?0.9:0.3} filter={i===0?"url(#g2)":""} />)}
              <circle cx="35" cy="35" r="4" fill={primary} filter="url(#g2)" />
              {[[35,7],[35,63],[7,35],[63,35]].map(([cx,cy],i) => <circle key={i} cx={cx} cy={cy} r="2.5" fill={primary} opacity="0.7" />)}
            </svg>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
        {[
          { icon: "🚀", label: "Opportunities", value: "24", change: "+12%" },
          { icon: "🔥", label: "Active Farming", value: "18", change: "+8%" },
          { icon: "🛡️", label: "Risk Score", value: "Low", change: "2m ago" },
        ].map((s, i) => (
          <div key={i} style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "14px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>{s.label}</div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: "'Clash Display', sans-serif" }}>{s.value}</div>
            <div style={{ color: primary, fontSize: 10, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* Top Opportunities */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, fontFamily: "'Clash Display', sans-serif" }}>Top Native Coin Opportunities</div>
        <div style={{ color: primary, fontSize: 13, fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}>See All</div>
      </div>
      {PROJECTS.map(p => <ProjectCard key={p.id} project={p} theme={theme} onClick={() => onProjectClick(p)} />)}
    </div>
  );
}

function OpportunitiesScreen({ theme, onProjectClick }) {
  const { primary } = THEMES[theme];
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Hot", "Trending", "New"];
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.badge === filter);
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 20 }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 24, fontFamily: "'Clash Display', sans-serif" }}>Opportunities</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Early alpha. Filtered by score.</div>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? primary : "rgba(255,255,255,0.06)", color: filter === f ? "#000" : "rgba(255,255,255,0.5)", border: "none", borderRadius: 99, padding: "7px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" }}>{f}</button>
        ))}
      </div>
      {filtered.map(p => <ProjectCard key={p.id} project={p} theme={theme} onClick={() => onProjectClick(p)} />)}
    </div>
  );
}

function AlertsScreen({ theme }) {
  const { primary, glow } = THEMES[theme];
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 20 }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 24, fontFamily: "'Clash Display', sans-serif" }}>Alerts</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Real-time signal feed</div>
      </div>
      {ALERTS.map(a => (
        <div key={a.id} style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: "16px", marginBottom: 12, display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1px solid ${a.color}30` }}>{a.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{a.title}</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", marginTop: 3 }}>{a.desc}</div>
          </div>
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "'DM Sans', sans-serif", flexShrink: 0 }}>{a.time}</div>
        </div>
      ))}
    </div>
  );
}

function WatchlistScreen({ theme, onProjectClick }) {
  const { primary } = THEMES[theme];
  const watchlist = PROJECTS.filter(p => p.id === 1 || p.id === 5);
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 20 }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 24, fontFamily: "'Clash Display', sans-serif" }}>Watchlist</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Your saved opportunities</div>
      </div>
      {watchlist.length === 0 ? (
        <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", marginTop: 60, fontFamily: "'DM Sans', sans-serif" }}>No projects saved yet</div>
      ) : (
        watchlist.map(p => <ProjectCard key={p.id} project={p} theme={theme} onClick={() => onProjectClick(p)} />)
      )}
    </div>
  );
}

function ProfileScreen({ theme, setTheme }) {
  const { primary, glow } = THEMES[theme];
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 24 }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 24, fontFamily: "'Clash Display', sans-serif" }}>Profile</div>
      </div>
      {/* Avatar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 28 }}>
        <div style={{ width: 72, height: 72, borderRadius: 99, background: `linear-gradient(135deg, ${primary}44, ${primary}22)`, border: `2px solid ${primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 12, boxShadow: `0 0 24px ${glow}` }}>💎</div>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, fontFamily: "'Clash Display', sans-serif" }}>Nahom</div>
        <div style={{ color: primary, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>Early Adopter · Level 7</div>
      </div>

      {/* Theme Switcher */}
      <div style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: 18, marginBottom: 14 }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>Theme Color</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {Object.entries(THEMES).map(([key, t]) => (
            <button key={key} onClick={() => setTheme(key)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <div style={{ width: 36, height: 36, borderRadius: 99, background: t.primary, boxShadow: theme === key ? `0 0 16px ${t.glow}` : "none", border: theme === key ? `2px solid #fff` : "2px solid transparent", transition: "all 0.2s" }} />
              <span style={{ color: theme === key ? "#fff" : "rgba(255,255,255,0.35)", fontSize: 9, fontFamily: "'DM Sans', sans-serif" }}>{t.name.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[["Tracked Projects", "6"], ["Alerts Received", "24"], ["Farming Score", "87"], ["Days Active", "14"]].map(([l, v]) => (
          <div key={l} style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "16px" }}>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{l}</div>
            <div style={{ color: primary, fontWeight: 800, fontSize: 22, fontFamily: "'Clash Display', sans-serif", marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: 18 }}>
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontFamily: "'DM Sans', sans-serif", marginBottom: 6 }}>App Version</div>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>Gem v1.0 · <span style={{ color: primary }}>Discover Early</span></div>
      </div>
    </div>
  );
}

function ProjectDetail({ project, theme, onBack }) {
  const { primary, glow } = THEMES[theme];
  const radarData = { Community: project.community, Airdrop: project.airdrop, Ecosystem: project.ecosystem, Liquidity: project.liquidity, Activity: project.activity };
  return (
    <div style={{ padding: "0 20px 100px", overflowY: "auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, marginBottom: 20 }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
        <span style={{ fontSize: 22 }}>⭐</span>
      </div>

      {/* Project Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: project.logoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, color: project.logoColor, fontFamily: "'Clash Display', sans-serif", border: `1px solid ${project.logoColor}22`, flexShrink: 0 }}>{project.logo}</div>
        <div style={{ flex: 1 }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, fontFamily: "'Clash Display', sans-serif" }}>{project.name}</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{project.ticker}</div>
        </div>
        <span style={{ background: `${project.potentialColor}18`, color: project.potentialColor, fontSize: 12, fontWeight: 700, padding: "6px 12px", borderRadius: 99, border: `1px solid ${project.potentialColor}44`, fontFamily: "'DM Sans', sans-serif" }}>{project.potential} Potential</span>
      </div>

      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontFamily: "'DM Sans', sans-serif", marginBottom: 20, lineHeight: 1.6 }}>{project.type}</div>

      {/* Social Links */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {["🌐", "🐦", "💬", "✈️", "🔗"].map((icon, i) => (
          <div key={i} style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer" }}>{icon}</div>
        ))}
      </div>

      {/* Radar Chart */}
      <div style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: 20, marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>Farming Score</div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 32, fontFamily: "'Clash Display', sans-serif" }}>{project.score}<span style={{ color: "rgba(255,255,255,0.3)", fontWeight: 400, fontSize: 14 }}>/100</span></div>
            <div style={{ marginTop: 8, width: 120 }}><ScoreBar score={project.score} color={primary} glow={glow} /></div>
          </div>
          <RadarChart data={radarData} color={primary} glow={glow} size={160} />
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[
          { icon: "👥", label: "Total Users", value: project.users, change: "+18.6%" },
          { icon: "💰", label: "TVL", value: project.tvl, change: "+11.3%" },
          { icon: "🪙", label: "Token Status", value: project.tokenStatus, change: "" },
          { icon: "🔗", label: "Network", value: project.network, change: "" },
        ].map((s, i) => (
          <div key={i} style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <span style={{ fontSize: 14 }}>{s.icon}</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</span>
            </div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{s.value}</div>
            {s.change && <div style={{ color: primary, fontSize: 11, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{s.change}</div>}
          </div>
        ))}
      </div>

      {/* Why Section */}
      <div style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: 20, marginBottom: 16 }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, fontFamily: "'Clash Display', sans-serif", marginBottom: 14 }}>Why {project.name}?</div>
        {project.why.map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: 99, background: `${primary}20`, border: `1px solid ${primary}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: primary, fontSize: 10 }}>✓</span>
            </div>
            <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{w}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button style={{ width: "100%", background: `linear-gradient(135deg, ${primary}, ${primary}bb)`, border: "none", borderRadius: 16, padding: "16px", color: "#000", fontWeight: 800, fontSize: 16, fontFamily: "'Clash Display', sans-serif", cursor: "pointer", boxShadow: `0 4px 24px ${glow}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        View Farming Guide <span>→</span>
      </button>
    </div>
  );
}

export default function GemApp() {
  const [theme, setTheme] = useState("green");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const { primary, glow } = THEMES[theme];

  const tabs = [
    { id: "home", icon: "⊞", label: "Home" },
    { id: "opportunities", icon: "◎", label: "Opportunities" },
    { id: "alerts", icon: "🔔", label: "Alerts" },
    { id: "watchlist", icon: "♡", label: "Watchlist" },
    { id: "profile", icon: "◯", label: "Profile" },
  ];

  const handleProjectClick = (p) => setSelectedProject(p);
  const handleBack = () => setSelectedProject(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { display: none; }
        @font-face {
          font-family: 'Clash Display';
          src: url('https://fonts.cdnfonts.com/css/clash-display') format('truetype');
        }
      `}</style>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#111", fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ width: 390, height: 844, background: "#080808", borderRadius: 44, overflow: "hidden", position: "relative", boxShadow: `0 40px 120px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08), 0 0 60px ${glow}`, border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column" }}>

          {/* Status Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 28px 0", flexShrink: 0 }}>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600 }}>9:41</span>
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>▲▲▲</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>WiFi</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>■</span>
            </div>
          </div>

          {/* Main Content */}
          <div style={{ flex: 1, overflowY: "auto", position: "relative" }}>
            {selectedProject ? (
              <ProjectDetail project={selectedProject} theme={theme} onBack={handleBack} />
            ) : (
              <>
                {activeTab === "home" && <HomeScreen theme={theme} onProjectClick={handleProjectClick} />}
                {activeTab === "opportunities" && <OpportunitiesScreen theme={theme} onProjectClick={handleProjectClick} />}
                {activeTab === "alerts" && <AlertsScreen theme={theme} />}
                {activeTab === "watchlist" && <WatchlistScreen theme={theme} onProjectClick={handleProjectClick} />}
                {activeTab === "profile" && <ProfileScreen theme={theme} setTheme={setTheme} />}
              </>
            )}
          </div>

          {/* Bottom Navigation */}
          <div style={{ background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "10px 0 20px", display: "flex", justifyContent: "space-around", flexShrink: 0 }}>
            {tabs.map(t => {
              const active = !selectedProject && activeTab === t.id;
              return (
                <button key={t.id} onClick={() => { setSelectedProject(null); setActiveTab(t.id); }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", padding: "4px 10px", minWidth: 60 }}>
                  <span style={{ fontSize: 18, filter: active ? `drop-shadow(0 0 6px ${primary})` : "none", opacity: active ? 1 : 0.35 }}>{t.icon}</span>
                  <span style={{ color: active ? primary : "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: active ? 700 : 400, fontFamily: "'DM Sans', sans-serif", transition: "color 0.2s" }}>{t.label}</span>
                  {active && <div style={{ width: 4, height: 4, borderRadius: 99, background: primary, boxShadow: `0 0 8px ${primary}` }} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
