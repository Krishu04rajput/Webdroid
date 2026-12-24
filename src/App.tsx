import { useMemo, useRef, useState } from "react";
import {
  Activity, ArrowUpRight, Box, CheckCircle2, ChevronDown, CircleHelp,
  Cpu, FileArchive, FolderOpen, HardDrive, Info, Monitor, MoreHorizontal,
  Play, Plus, Power, RotateCcw, Settings2, ShieldCheck, Smartphone,
  UploadCloud, Wifi, X
} from "lucide-react";
import { inspectBrowserCapabilities, WebDroidRuntime } from "./engine/runtime";
import { inspectApk, type ApkInspection } from "./features/apk/apk";

const ENGINE_URL = "https://wasmdroid.dev/";
const runtime = new WebDroidRuntime();

function App() {
  const [section, setSection] = useState<"overview" | "apps" | "storage" | "settings">("overview");
  const [apk, setApk] = useState<ApkInspection | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const capabilities = useMemo(() => inspectBrowserCapabilities(), []);

  const chooseApk = (file?: File) => {
    if (file) setApk(inspectApk(file));
  };

  const nav = [
    { id: "overview" as const, label: "Overview", icon: Monitor },
    { id: "apps" as const, label: "APK manager", icon: Box },
    { id: "storage" as const, label: "Storage", icon: HardDrive },
    { id: "settings" as const, label: "Settings", icon: Settings2 }
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setSection("overview")}>
          <span className="brand-mark"><Smartphone size={20} strokeWidth={2.4}/><i /></span>
          <span>webdroid<span className="brand-period">.</span><small>LOCAL ANDROID WORKSPACE</small></span>
        </a>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {nav.map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={section === item.id ? "nav-item active" : "nav-item"} onClick={() => setSection(item.id)}>
              <Icon size={17}/><span>{item.label}</span>{item.id === "apps" && <span className="nav-tag">APK</span>}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="local-card"><span className="pulse-dot"/><div><b>Local-first</b><small>Runs on your device</small></div></div>
          <button className="nav-item help-button" onClick={() => setShowInfo(true)}><CircleHelp size={17}/>Help & project status</button>
          <div className="sidebar-foot"><span className="tiny-logo">W</span><span>WebDroid <b>v0.1.0</b></span><MoreHorizontal size={17}/></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <b>{nav.find(n => n.id === section)?.label}</b></div>
          <div className="top-actions"><span className="runtime-pill"><span className="pulse-dot"/> Runtime not connected</span><button className="avatar">W</button></div>
        </header>

        {section === "overview" && <div className="page-content">
          <div className="welcome-row">
            <div><div className="eyebrow">YOUR BROWSER. YOUR DEVICE.</div><h1>Android, <span>within reach.</span></h1><p className="subtitle">A local Android workspace built to live entirely in your browser.</p></div>
            <button className="icon-button" title="Project information" onClick={() => setShowInfo(true)}><Info size={18}/></button>
          </div>

          <section className="hero-panel">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="spark"/> ANDROID 17 · ARM64</div>
              <h2>Your virtual<br/><em>phone awaits.</em></h2>
              <p>Boot a private Android environment in a browser tab. No cloud desktop. No remote machine.</p>
              <a className="primary-button" href={ENGINE_URL} target="_blank" rel="noreferrer"><Play size={16} fill="currentColor"/> Explore Android runtime <ArrowUpRight size={15}/></a>
              <div className="hero-note"><ShieldCheck size={14}/> Runtime opens in a separate tab while integration is in progress.</div>
            </div>
            <div className="phone-stage">
              <div className="stage-glow"/>
              <div className="phone">
                <div className="phone-island"/>
                <div className="phone-screen">
                  <div className="phone-status"><span>9:41</span><span>● ● ▰</span></div>
                  <div className="phone-date">MONDAY, DECEMBER 24</div>
                  <div className="phone-clock">09:41</div>
                  <div className="phone-weather">A fresh start.</div>
                  <div className="phone-search">⌕ &nbsp; Search</div>
                  <div className="phone-apps"><span>◉<small>Browser</small></span><span>▣<small>Photos</small></span><span>⚙<small>Settings</small></span><span>◈<small>Files</small></span></div>
                  <div className="phone-dock"><i/><i/><i/><i/></div>
                </div>
              </div>
              <div className="floating-chip chip-top"><span className="chip-icon"><Cpu size={15}/></span><span><b>ARM64</b><small>Architecture</small></span></div>
              <div className="floating-chip chip-bottom"><span className="chip-icon cyan"><Activity size={15}/></span><span><b>On-device</b><small>Execution target</small></span></div>
            </div>
          </section>

          <div className="section-heading"><div><h3>System overview</h3><p>Browser readiness and project runtime status</p></div><span className="muted-label">LIVE CHECKS</span></div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Platform</span><Monitor size={16}/></div><strong>{capabilities.browser}</strong><small>Current browser</small></div>
            <div className="stat-card"><div className="stat-top"><span>WebAssembly</span><Activity size={16}/></div><strong className={capabilities.webAssembly ? "ok-text" : "bad-text"}>{capabilities.webAssembly ? "Available" : "Unavailable"}</strong><small>Execution support</small></div>
            <div className="stat-card"><div className="stat-top"><span>WebGL 2</span><Box size={16}/></div><strong className={capabilities.webGL2 ? "ok-text" : "bad-text"}>{capabilities.webGL2 ? "Available" : "Unavailable"}</strong><small>Graphics support</small></div>
            <div className="stat-card"><div className="stat-top"><span>Shared memory</span><Cpu size={16}/></div><strong>{capabilities.sharedArrayBuffer ? "Available" : "Restricted"}</strong><small>{capabilities.crossOriginIsolated ? "Cross-origin isolated" : "Isolation not enabled"}</small></div>
          </div>
          <div className="notice"><Info size={17}/><div><b>Engine integration is the next milestone</b><p>This repository currently provides the WebDroid interface and browser capability checks. Android is not yet running inside this interface.</p></div><button onClick={() => setShowInfo(true)}>Details <ArrowUpRight size={13}/></button></div>
        </div>}

        {section === "apps" && <div className="page-content">
          <div className="eyebrow">APPLICATION WORKSPACE</div><h1>APK <span>manager.</span></h1><p className="subtitle">Select an Android package and prepare it for installation in your virtual phone.</p>
          <div className="upload-panel">
            <div className="upload-icon"><UploadCloud size={25}/></div><h2>Bring your apps</h2><p>Choose an APK from your device. File inspection happens locally in this browser.</p>
            <button className="primary-button" onClick={() => inputRef.current?.click()}><Plus size={16}/> Choose APK</button>
            <input ref={inputRef} type="file" accept=".apk,application/vnd.android.package-archive" hidden onChange={e => chooseApk(e.target.files?.[0])}/>
            <div className="upload-meta"><span><ShieldCheck size={13}/> Local file selection</span><span>APK · Up to 500 MB</span></div>
          </div>
          {apk && <div className="file-row"><FileArchive size={20}/><div className="file-details"><b>{apk.file.name}</b><small>{apk.sizeLabel} · {apk.message}</small></div><span className={apk.status === "accepted" ? "file-status" : "file-status error"}>{apk.status === "accepted" ? "Selected" : "Rejected"}</span><button className="icon-button" onClick={() => setApk(null)}><X size={16}/></button></div>}
          <div className="notice"><Info size={17}/><div><b>Installation bridge not connected</b><p>Choosing a file does not install or execute it. APK installation will be enabled after the Android guest bridge is implemented.</p></div></div>
        </div>}

        {section === "storage" && <div className="page-content"><div className="eyebrow">DEVICE DATA</div><h1>Local <span>storage.</span></h1><p className="subtitle">Your future virtual phone data will stay in this browser on this device.</p><div className="empty-panel"><HardDrive size={28}/><h2>No virtual phone data yet</h2><p>Persistent phone storage and snapshots will be added with runtime integration.</p></div></div>}

        {section === "settings" && <div className="page-content"><div className="eyebrow">PREFERENCES</div><h1>Workspace <span>settings.</span></h1><p className="subtitle">Runtime preferences will appear here as the engine integration grows.</p><div className="settings-list"><div><span><Monitor size={18}/><b>Display profile</b></span><small>1080p · planned</small></div><div><span><Cpu size={18}/><b>Virtual CPU</b></span><small>4 cores · planned</small></div><div><span><Wifi size={18}/><b>Network mode</b></span><small>Browser-local · planned</small></div><div><span><Power size={18}/><b>Runtime</b></span><small>Not connected</small></div></div></div>}
      </main>

      {showInfo && <div className="modal-backdrop" onClick={() => setShowInfo(false)}><div className="info-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowInfo(false)}><X size={18}/></button><div className="modal-icon"><Smartphone size={22}/></div><div className="eyebrow">PROJECT STATUS · V0.1.0</div><h2>Built in the open.</h2><p>WebDroid is currently the interface foundation. The Android 17 engine has not yet been embedded or connected.</p><div className="modal-status"><CheckCircle2 size={16}/> Dashboard and browser checks implemented</div><div className="modal-status pending"><RotateCcw size={16}/> Runtime bridge and APK install pending</div><a className="text-link" href="https://github.com/Aditya1404Sal/wasmdroid" target="_blank" rel="noreferrer">Review upstream WasmDroid engine <ArrowUpRight size={14}/></a></div></div>}
    </div>
  );
}

export default App;