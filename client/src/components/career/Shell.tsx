import { useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Compass,
  Route,
  BookOpen,
  Blocks,
  Telescope,
  Fingerprint,
  BriefcaseBusiness,
  Sparkles,
  ChartNoAxesCombined,
  Settings2,
  Search,
  Bell,
  Menu,
  ArrowUpRight,
  ChevronDown,
  X,
  ArrowRight,
  LogOut,
  CheckCheck,
} from "lucide-react";
import { useCareer } from "@/contexts/CareerContext";
import { Button, Modal, Tag, Loading } from "./UI";
import { startLogin } from "@/const";
import { todayISO } from "@shared/career";
const navigation = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Discover yourself", path: "/discover", icon: Compass },
  { label: "My roadmap", path: "/roadmap", icon: Route },
  { label: "Learn & upskill", path: "/learn", icon: BookOpen },
  { label: "Build & showcase", path: "/build", icon: Blocks },
  { label: "Opportunities", path: "/opportunities", icon: Telescope },
  { label: "Professional identity", path: "/identity", icon: Fingerprint },
  { label: "Internships & jobs", path: "/prepare", icon: BriefcaseBusiness },
];
export const Logo = () => (
  <span className="brand">
    <span className="brand-mark">
      <Compass size={23} strokeWidth={1.7} />
    </span>
    <span>
      Career<span className="brand-os">OS</span>
      <i />
    </span>
  </span>
);
export default function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { state, mode, setMode, saveStatus, retrySave, loading, user, logout } =
    useCareer();
  const [mobile, setMobile] = useState(false),
    [search, setSearch] = useState(false),
    [query, setQuery] = useState(""),
    [notifications, setNotifications] = useState(false),
    [account, setAccount] = useState(false);
  const current = navigation.find(n => n.path === location) || {
    label:
      location === "/mentor"
        ? "AI career agent"
        : location === "/analytics"
          ? "Career analytics"
          : "Your workspace",
  };
  const due = state.tasks.filter(t => !t.done && t.due <= todayISO());
  return (
    <div className="workspace">
      {mobile && (
        <div className="sidebar-backdrop" onClick={() => setMobile(false)} />
      )}
      <aside className={`sidebar ${mobile ? "is-open" : ""}`}>
        <Link href="/" className="brand-link">
          <Logo />
        </Link>
        <div className="workspace-label">
          <span className="workspace-dot" /> STUDENT WORKSPACE
        </div>
        <div className="nav-caption">YOUR JOURNEY</div>
        <nav>
          {navigation.map(n => (
            <Link
              key={n.path}
              href={n.path}
              onClick={() => setMobile(false)}
              className={`nav-item ${location === n.path ? "active" : ""}`}
            >
              <n.icon size={19} />
              <span>{n.label}</span>
              {n.path === "/opportunities" && (
                <span className="nav-new">NEW</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="nav-divider" />
        <Link
          href="/mentor"
          className={`nav-item ${location === "/mentor" ? "active" : ""}`}
        >
          <Sparkles size={19} />
          <span>AI career agent</span>
          <span className="ai-mini">AI</span>
        </Link>
        <Link
          href="/analytics"
          className={`nav-item ${location === "/analytics" ? "active" : ""}`}
        >
          <ChartNoAxesCombined size={19} />
          <span>My analytics</span>
        </Link>
        <div className="sidebar-note">
          <div className="note-top">
            <Sparkles size={17} />
            <span>A LITTLE EVERY DAY</span>
          </div>
          <h4>
            Big futures start
            <br />
            with small steps.
          </h4>
          <Link href="/roadmap">
            Take your next step <ArrowUpRight size={15} />
          </Link>
        </div>
        <Link href="/settings" className="nav-item settings-link">
          <Settings2 size={18} />
          <span>Settings & profile</span>
        </Link>
        <button className="sidebar-profile" onClick={() => setAccount(true)}>
          <span className="avatar">
            {state.profile.name
              ?.split(" ")
              .map(x => x[0])
              .slice(0, 2)
              .join("") || "YO"}
          </span>
          <span>
            <strong>{state.profile.name || "Your workspace"}</strong>
            <small>
              {mode === "demo"
                ? "Sample student account"
                : state.profile.year + " student"}
            </small>
          </span>
          <ChevronDown size={15} />
        </button>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-btn mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobile(true)}
            >
              <Menu size={20} />
            </button>
            <span>My workspace</span>
            <span className="crumb-slash">/</span>
            <strong>{current.label}</strong>
          </div>
          <div className="topbar-actions">
            <button
              className="search-trigger"
              onClick={() => setSearch(true)}
              aria-label="Search CareerOS"
            >
              <Search size={16} />
              <span>Search anything...</span>
              <kbd>⌘ K</kbd>
            </button>
            <span
              className={`workspace-mode ${mode === "demo" ? "sample" : ""}`}
              title={saveStatus}
            >
              <i />
              {mode === "demo" ? "Sample workspace" : "Personal workspace"}
            </span>
            <button
              className="icon-btn notification-btn"
              aria-label="View notifications"
              onClick={() => setNotifications(true)}
            >
              <Bell size={19} />
              {due.length > 0 && <i />}
            </button>
            <button
              className="avatar small"
              onClick={() => setAccount(true)}
              aria-label="Open account"
            >
              {state.profile.name?.[0] || "Y"}
            </button>
          </div>
        </header>
        <main className="main-content">
          {mode === "personal" && !user && !loading ? (
            <div className="account-gate panel">
              <Compass size={38} />
              <h1>Your career deserves a home.</h1>
              <p>
                Sign in to keep your learning, projects and progress together
                across devices.
              </p>
              <Button onClick={() => startLogin()}>
                Sign in / Create account <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" onClick={() => setMode("demo")}>
                Explore the sample workspace
              </Button>
              <small>
                Secure account creation and sign-in powered by Manus.
              </small>
            </div>
          ) : loading ? (
            <Loading />
          ) : saveStatus === "Could not load your workspace" ? (
            <div className="panel empty-state">
              <h2>Your workspace could not be loaded.</h2>
              <p>No data has been overwritten. Please try again.</p>
              <Button onClick={retrySave}>Retry connection</Button>
            </div>
          ) : (
            children
          )}
          <footer className="workspace-footer">
            <span>Made for your next chapter.</span>
            <span>
              {saveStatus.includes("retry") ? (
                <button className="text-link" onClick={retrySave}>
                  {saveStatus}
                </button>
              ) : (
                <>
                  <span className="tiny-dot" />
                  {saveStatus}
                </>
              )}
            </span>
            <Link href="/welcome">
              About CareerOS <ArrowUpRight size={12} />
            </Link>
          </footer>
        </main>
      </div>
      <Modal
        open={search}
        onClose={() => setSearch(false)}
        title="Find your next step"
        description="Search modules and learning topics across CareerOS."
      >
        <label className="search-field">
          <Search size={19} />
          <input
            autoFocus
            placeholder="Try learning, roadmap or projects..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
        <div className="search-results">
          {[
            ...navigation,
            { label: "AI career agent", path: "/mentor", icon: Sparkles },
            {
              label: "Career analytics",
              path: "/analytics",
              icon: ChartNoAxesCombined,
            },
          ]
            .filter(n => n.label.toLowerCase().includes(query.toLowerCase()))
            .map(n => (
              <Link
                key={n.path}
                href={n.path}
                onClick={() => setSearch(false)}
                className="list-row"
              >
                <n.icon size={18} />
                {n.label}
                <ArrowUpRight size={15} />
              </Link>
            ))}
        </div>
      </Modal>
      <Modal
        open={notifications}
        onClose={() => setNotifications(false)}
        title="A little nudge forward"
        description="In-app reminders are generated from your actual roadmap. No email notifications are sent."
      >
        {due.length ? (
          due.map(t => (
            <Link
              className="notification-row"
              href="/roadmap"
              key={t.id}
              onClick={() => setNotifications(false)}
            >
              <span className="icon-box mint">
                <Route size={18} />
              </span>
              <div>
                <strong>{t.title}</strong>
                <p>
                  {t.due < todayISO()
                    ? "Overdue · recover your roadmap"
                    : "On your plan for today"}{" "}
                  · {t.minutes} min
                </p>
              </div>
              <ArrowUpRight size={16} />
            </Link>
          ))
        ) : (
          <div className="empty-state">
            <CheckCheck size={32} />
            <h3>All caught up.</h3>
            <p>Your next tasks will appear here when they are due.</p>
          </div>
        )}
      </Modal>
      <Modal
        open={account}
        onClose={() => setAccount(false)}
        title="Your workspace"
        description="The sample is stored only on this browser. Personal workspaces are protected and stored in your account."
      >
        <div className="stack">
          <Tag>
            {mode === "demo"
              ? "Sample workspace · local demo"
              : "Personal workspace"}
          </Tag>
          <p>{state.profile.name || "Your student profile"}</p>
          <Button
            onClick={() => {
              setMode("personal");
              setAccount(false);
            }}
          >
            Open my personal workspace <ArrowRight size={16} />
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setMode("demo");
              setAccount(false);
            }}
          >
            Explore sample workspace
          </Button>
          <Link
            className="text-link"
            href="/settings"
            onClick={() => setAccount(false)}
          >
            Edit profile and settings <ArrowUpRight size={15} />
          </Link>
          {user && (
            <Button
              variant="ghost"
              onClick={() => {
                logout();
                setAccount(false);
              }}
            >
              <LogOut size={16} />
              Sign out
            </Button>
          )}
        </div>
      </Modal>
    </div>
  );
}
