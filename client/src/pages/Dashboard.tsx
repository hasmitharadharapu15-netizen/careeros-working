import { useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Flame,
  Blocks,
  Target,
  Check,
  Play,
  Clock3,
  ChevronRight,
  CalendarDays,
  TrendingUp,
  BookOpen,
  Route,
  CircleCheck,
  Code2,
  Database,
  MessageCircle,
  Fingerprint,
} from "lucide-react";
import { useCareer } from "@/contexts/CareerContext";
import { trpc } from "@/lib/trpc";
import { readiness, skillGaps, nextActions, streakDays } from "@shared/career";
import { lessons } from "@shared/catalog";
import { Card, Tag, Progress, SectionTitle } from "@/components/career/UI";
export function ScoreRing({
  score,
  size = 132,
}: {
  score: number;
  size?: number;
}) {
  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="51" className="ring-track" />
        <circle
          cx="60"
          cy="60"
          r="51"
          className="ring-value"
          strokeDasharray={`${score * 3.204} 320.44`}
        />
      </svg>
      <div>
        <strong>
          {score}
          <span>/100</span>
        </strong>
        <small>Career readiness</small>
      </div>
    </div>
  );
}
export default function Dashboard() {
  const { state, update, mode, user, loading } = useCareer();
  useEffect(() => {
    if (mode === "personal" && user && !loading && !state.onboarded) {
      window.history.replaceState(null, "", "/onboarding");
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [mode, user, loading, state.onboarded]);
  const score = readiness(state),
    gaps = skillGaps(state),
    actions = nextActions(state);
  const aiStatus = trpc.career.status.useQuery(undefined, { staleTime: 60000 });
  const firstName = state.profile.name.split(" ")[0] || "there";
  const recommendations = lessons
    .filter(l => !state.completedLessons.includes(l.id))
    .sort(
      (a, b) =>
        (gaps.findIndex(g => g.name === a.skill) === -1
          ? 99
          : gaps.findIndex(g => g.name === a.skill)) -
        (gaps.findIndex(g => g.name === b.skill) === -1
          ? 99
          : gaps.findIndex(g => g.name === b.skill))
    )
    .slice(0, 3);
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  return (
    <>
      <div className="dashboard-greeting">
        <div>
          <div className="eyebrow">LET'S MAKE TODAY COUNT</div>
          <h1>
            A little progress. A brighter future
            <span className="orange-text">.</span>
          </h1>
          <p>
            Hey {firstName}, your next chapter is taking shape. Let’s keep
            going.
          </p>
        </div>
        <span className="date-label">
          <CalendarDays size={15} />
          {date}
        </span>
      </div>
      <section className="dashboard-hero">
        <div className="hero-copy">
          <Tag color="white">
            <Sparkles size={12} /> YOUR PERSONAL CAREER COMPANION
          </Tag>
          <h2>
            From career confusion
            <br />
            to <em>career clarity.</em>
          </h2>
          <p>
            You don’t need to have it all figured out.
            <br />
            Just a direction. And the right next step.
          </p>
          <Link href="/roadmap" className="btn">
            View my roadmap <ArrowRight size={16} />
          </Link>
          <span className="hero-footnote">
            <span className="tiny-dot" />A plan that grows with you
          </span>
        </div>
        <div className="hero-journey">
          <div className="journey-orbit orbit-one" />
          <div className="journey-orbit orbit-two" />
          <div className="journey-line" />
          <div className="hero-direction">
            <span className="direction-icon">
              <Target size={23} />
            </span>
            <span>
              YOUR NORTH STAR<strong>{state.profile.goal}</strong>
              <small>Personalized for your journey</small>
            </span>
          </div>
          <div className="journey-node node-discover">
            <span>
              <Check size={16} />
            </span>
            <div>
              <strong>Discover</strong>
              <small>Find your direction</small>
            </div>
          </div>
          <div className="journey-node node-learn">
            <span>
              <BookOpen size={16} />
            </span>
            <div>
              <strong>Learn & build</strong>
              <small>Turn potential into proof</small>
            </div>
          </div>
          <div className="journey-node node-launch">
            <span>
              <ArrowUpRight size={18} />
            </span>
            <div>
              <strong>Launch</strong>
              <small>Your next chapter</small>
            </div>
          </div>
          <span className="hero-spark spark-one">✦</span>
          <span className="hero-spark spark-two">+</span>
        </div>
      </section>
      <div className="stats-row">
        {[
          {
            label: "Career readiness",
            value: score.total,
            suffix: "/100",
            note: "Your potential, in progress",
            icon: Target,
            color: "mint",
          },
          {
            label: "Skills in your toolkit",
            value: Object.values(state.profile.skills).filter(v => v > 0)
              .length,
            suffix: " skills",
            note: `${gaps.filter(g => g.gap > 0).length} areas to grow`,
            icon: Code2,
            color: "blue",
          },
          {
            label: "Learning streak",
            value: streakDays(state),
            suffix: " days",
            note: streakDays(state)
              ? "Keep the momentum going"
              : "Your next streak starts today",
            icon: Flame,
            color: "peach",
          },
          {
            label: "Projects in motion",
            value: state.projects.length,
            suffix: " projects",
            note: "Build something that matters",
            icon: Blocks,
            color: "lavender",
          },
        ].map(m => (
          <div className="stat-card" key={m.label}>
            <div>
              <span className="stat-label">{m.label}</span>
              <div className="stat-value">
                {m.value}
                <small>{m.suffix}</small>
              </div>
              <span className="stat-note">{m.note}</span>
            </div>
            <span className={`icon-box ${m.color}`}>
              <m.icon size={21} strokeWidth={1.6} />
            </span>
          </div>
        ))}
      </div>
      <div className="dashboard-columns">
        <div className="dashboard-main">
          <Card className="action-panel">
            <SectionTitle
              title="Your next best actions"
              action={
                <Link href="/roadmap" className="text-link">
                  View plan <ArrowUpRight size={14} />
                </Link>
              }
            />
            <p className="section-subtitle">
              Small steps, chosen for where you are right now.
            </p>
            <div className="action-list">
              {actions.length ? (
                actions.map((t, i) => (
                  <div className="action-row" key={t.id}>
                    <button
                      className="task-checkbox"
                      aria-label={`Complete ${t.title}`}
                      onClick={() =>
                        update(
                          s => ({
                            ...s,
                            tasks: s.tasks.map(x =>
                              x.id === t.id ? { ...x, done: true } : x
                            ),
                          }),
                          `Completed: ${t.title}`
                        )
                      }
                    >
                      <Check size={13} />
                    </button>
                    <div>
                      <h4>{t.title}</h4>
                      <div>
                        <Tag
                          color={
                            i === 0 ? "mint" : i === 1 ? "lavender" : "peach"
                          }
                        >
                          {t.kind}
                        </Tag>
                        <span>
                          <Clock3 size={11} />
                          {t.minutes} min
                        </span>
                        {i === 0 && (
                          <span className="recommended-dot">Recommended</span>
                        )}
                      </div>
                    </div>
                    <Link
                      href={
                        t.lessonId
                          ? `/learn/${t.lessonId}`
                          : t.kind === "Discovery"
                            ? "/discover"
                            : t.kind === "Project"
                              ? "/build"
                              : t.kind === "Identity"
                                ? "/identity"
                                : t.kind === "Opportunity"
                                  ? "/opportunities"
                                  : "/prepare"
                      }
                      className="icon-btn"
                      aria-label={`Start ${t.title}`}
                    >
                      <ChevronRight size={19} />
                    </Link>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <CircleCheck />
                  <h3>A clean slate for your next chapter.</h3>
                  <Link href="/roadmap" className="text-link">
                    Create your next roadmap <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
            <div className="action-insight">
              <Sparkles size={15} />
              <span>
                {gaps.length
                  ? `${gaps[0].name} is your biggest growth opportunity. Start small, stay consistent.`
                  : "Not sure yet? Explore interests and career paths before choosing your direction."}
              </span>
              <Link href="/discover" aria-label="Explore skill gaps">
                <ArrowRight size={15} />
              </Link>
            </div>
          </Card>
          <div className="learning-section">
            <SectionTitle
              title="Keep your curiosity going"
              action={
                <Link href="/learn" className="text-link">
                  Explore academy <ArrowUpRight size={14} />
                </Link>
              }
            />
            <p className="section-subtitle">
              A little learning today. A new possibility tomorrow.
            </p>
            <div className="learning-cards">
              {recommendations.map((l, i) => (
                <Link
                  href={`/learn/${l.id}`}
                  className="mini-course"
                  key={l.id}
                >
                  <div className={`course-art art-${i}`}>
                    {i === 0 ? (
                      <>
                        <img
                          src="/images/coding.jpg"
                          alt="Programming on a laptop"
                        />
                        <span className="photo-overlay" />
                        <span className="course-art-label">
                          BUILD YOUR FOUNDATIONS
                        </span>
                        <Code2 size={34} />
                      </>
                    ) : i === 1 ? (
                      <>
                        <div className="abstract-sql">{`{ }`}</div>
                        <span className="course-art-label">
                          THINK IN POSSIBILITIES
                        </span>
                      </>
                    ) : (
                      <>
                        <Database size={48} />
                        <span className="course-art-label">
                          CONNECT THE DOTS
                        </span>
                      </>
                    )}
                    <span className="course-play">
                      <Play size={12} fill="currentColor" />
                    </span>
                  </div>
                  <div className="mini-course-body">
                    <span className="tiny-label">{l.category}</span>
                    <h3>{l.title}</h3>
                    <div className="course-meta">
                      <span>{l.level}</span>
                      <span>
                        <Clock3 size={11} />
                        {l.minutes} min
                      </span>
                    </div>
                    <Progress
                      value={state.completedLessons.includes(l.id) ? 100 : 0}
                    />
                    <div className="course-start">
                      {state.completedLessons.includes(l.id)
                        ? "Review lesson"
                        : "Start learning"}
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <aside className="dashboard-aside">
          <Card className="readiness-card">
            <SectionTitle
              title="Your career compass"
              action={
                <Link href="/analytics" aria-label="See readiness details">
                  <ArrowUpRight size={17} />
                </Link>
              }
            />
            <ScoreRing score={score.total} />
            <Tag color="mint">
              {score.total >= 70 ? "Building momentum" : "Finding your footing"}
            </Tag>
            <p>
              Clarity grows with every skill,
              <br />
              project, and small win.
            </p>
            <div className="readiness-bars">
              {score.categories.slice(0, 3).map(c => (
                <div key={c.name}>
                  <span>
                    {c.name}
                    <strong>{c.score}%</strong>
                  </span>
                  <Progress value={c.score} />
                </div>
              ))}
            </div>
            <Link href="/analytics" className="readiness-link">
              See my readiness breakdown <ArrowRight size={14} />
            </Link>
          </Card>
          <Card className="mentor-teaser">
            <div className="mentor-icon">
              <Sparkles size={20} />
            </div>
            <span className="tiny-label">
              A LITTLE GUIDANCE GOES A LONG WAY
            </span>
            <h3>
              Stuck? Curious?
              <br />
              Let’s figure it out.
            </h3>
            <p>
              Your AI mentor connects the dots between who you are and where you
              want to go.
            </p>
            <Link href="/mentor" className="text-link">
              Talk to your AI mentor <ArrowUpRight size={15} />
            </Link>
            <div className="mentor-available">
              <span className="tiny-dot" />
              {aiStatus.data?.configured
                ? mode === "demo"
                  ? "Gemini configured · personal workspace only"
                  : "Gemini ready in your personal workspace"
                : aiStatus.isLoading
                  ? "Checking mentor availability"
                  : "Gemini is not configured"}
            </div>
          </Card>
        </aside>
      </div>
      <div className="bottom-banner">
        <span className="icon-box peach">
          <TelescopeIcon />
        </span>
        <div>
          <h3>Your next opportunity is out there.</h3>
          <p>
            Explore official internship programs and prepare with intention.
          </p>
        </div>
        <Link href="/opportunities" className="text-link">
          Find my next step <ArrowUpRight size={16} />
        </Link>
      </div>
    </>
  );
}
function TelescopeIcon() {
  return <BriefcaseIcon />;
}
function BriefcaseIcon() {
  return <Target size={21} />;
}
