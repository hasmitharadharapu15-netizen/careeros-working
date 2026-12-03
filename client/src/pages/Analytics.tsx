import { Link } from "wouter";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import {
  Activity,
  Fingerprint,
  ArrowRight,
  Trophy,
  Flame,
  BookOpen,
  Blocks,
  Target,
  CheckCircle2,
} from "lucide-react";
import { useCareer } from "@/contexts/CareerContext";
import { readiness, skillGaps, streakDays } from "@shared/career";
import {
  PageHeading,
  Card,
  Tag,
  Progress,
  SectionTitle,
  Empty,
} from "@/components/career/UI";
import { ScoreRing } from "./Dashboard";
export default function Analytics() {
  const { state } = useCareer();
  const score = readiness(state),
    gaps = skillGaps(state);
  const days = Array.from({ length: 28 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (27 - i));
    const date = d.toISOString().slice(0, 10);
    return {
      date,
      count: state.history.filter(h => h.date.slice(0, 10) === date).length,
    };
  });
  const badges = [
    {
      title: "First small step",
      earned: state.completedLessons.length > 0,
      icon: BookOpen,
      description: "Complete your first lesson",
    },
    {
      title: "Put it to the test",
      earned: Object.keys(state.quizResults).length > 0,
      icon: Target,
      description: "Finish a knowledge check",
    },
    {
      title: "Builder in motion",
      earned: state.projects.length > 0,
      icon: Blocks,
      description: "Start a guided project",
    },
    {
      title: "Showing up",
      earned: streakDays(state) >= 3,
      icon: Flame,
      description: "Record progress on 3 consecutive days",
    },
  ];
  return (
    <>
      <PageHeading
        eyebrow="YOUR PROGRESS, IN PERSPECTIVE"
        title="Look how far you’re growing."
        description="A connected view of your skills, learning, and the evidence you’re building."
      />
      <div className="analytics-top">
        <Card className="analytics-score">
          <ScoreRing score={score.total} size={166} />
          <div>
            <Tag color="mint">YOUR CAREER READINESS</Tag>
            <h2>A compass, not a verdict.</h2>
            <p>
              A weighted 0–100 estimate based on your supplied profile and
              activity. It is not an employer assessment or job guarantee.
            </p>
            <p className="small-note">
              Self-reported skills, milestones and certificates are not
              independently verified.
            </p>
          </div>
        </Card>
        <Card className="twin-card">
          <span className="icon-box mint">
            <Fingerprint size={26} />
          </span>
          <span className="tiny-label">YOUR CAREER DIGITAL TWIN</span>
          <h2>{state.profile.name || "Your evolving profile"}</h2>
          <p>
            {state.profile.year} · {state.profile.goal}
          </p>
          <div className="tag-list">
            <Tag>{state.completedLessons.length} lessons</Tag>
            <Tag>{state.projects.length} projects</Tag>
            <Tag>{score.assessed} assessments</Tag>
          </div>
          <p className="small-note">
            An evolving summary of your actual saved state, not a predictive
            simulation.
          </p>
          <Link href="/settings" className="text-link">
            Shape my profile <ArrowRight size={14} />
          </Link>
        </Card>
      </div>
      <div className="two-col">
        <Card>
          <SectionTitle title="Readiness, unpacked" />
          <p className="section-subtitle">
            Each component shows its weight in the total.
          </p>
          {score.categories.map(c => (
            <div className="analytics-category" key={c.name}>
              <div>
                <span>
                  {c.name} <small>{c.weight}% weight</small>
                </span>
                <strong>{c.score}/100</strong>
              </div>
              <Progress value={c.score} />
            </div>
          ))}
          <div className="info-box">
            <strong>How scoring works</strong>
            <p>
              Skills compare your confidence with role targets; aptitude and
              communication use quiz scores. Project milestones, supplied
              certificates, a substantive resume and saved interview practice
              contribute the remaining points. No hidden AI scoring.
            </p>
          </div>
        </Card>
        <Card>
          <SectionTitle title="Your skill landscape" />
          <div className="radar-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart
                data={gaps.map(g => ({
                  skill: g.name,
                  current: g.current,
                  target: g.target,
                }))}
              >
                <PolarGrid stroke="#dce6e1" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fontSize: 11, fill: "#718079" }}
                />
                <Radar
                  name="Role target"
                  dataKey="target"
                  stroke="#adbab4"
                  fill="#e8ede8"
                  fillOpacity={0.4}
                />
                <Radar
                  name="Your confidence"
                  dataKey="current"
                  stroke="#277866"
                  fill="#79b29d"
                  fillOpacity={0.35}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="gap-legend">
            <span>
              <i className="legend-current" />
              Your confidence
            </span>
            <span>
              <i className="legend-target" />
              Illustrative role target
            </span>
          </div>
          <Link href="/discover" className="text-link">
            Understand my skill gaps <ArrowRight size={14} />
          </Link>
        </Card>
      </div>
      <div className="two-col">
        <Card>
          <SectionTitle
            title="Your consistency, one day at a time"
            action={
              <Tag color="peach">
                <Flame size={12} />
                {streakDays(state)} day streak
              </Tag>
            }
          />
          <p className="section-subtitle">
            Recorded workspace activity over the last 28 days.
          </p>
          <div className="activity-heatmap">
            {days.map(d => (
              <div
                className={`heat-cell level-${Math.min(3, d.count)}`}
                key={d.date}
                title={`${d.date}: ${d.count} activities`}
              >
                <span>{new Date(d.date + "T12:00:00").getDate()}</span>
              </div>
            ))}
          </div>
          <div className="heatmap-label">
            <span>28 days ago</span>
            <span>Today</span>
          </div>
        </Card>
        <Card>
          <SectionTitle title="Small wins worth noticing" />
          <div className="achievement-grid">
            {badges.map(b => (
              <div
                className={`achievement ${b.earned ? "earned" : ""}`}
                key={b.title}
              >
                <span>
                  <b.icon size={20} />
                </span>
                <div>
                  <h4>{b.title}</h4>
                  <p>{b.description}</p>
                </div>
                {b.earned && <CheckCircle2 size={15} />}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card>
        <SectionTitle title="The story behind your progress" />
        <div className="history-list">
          {state.history.length ? (
            state.history.slice(0, 12).map((h, i) => (
              <div className="history-row" key={`${h.date}-${i}`}>
                <span className="history-dot" />
                <div>
                  <strong>{h.label}</strong>
                  <small>
                    {new Date(h.date).toLocaleString()} · {h.kind}
                  </small>
                </div>
              </div>
            ))
          ) : (
            <Empty
              title="Your story is still being written."
              description="Complete a lesson, update a project or finish a task to see your own progress here."
              action={
                <Link href="/learn" className="text-link">
                  Take a first step <ArrowRight size={14} />
                </Link>
              }
            />
          )}
        </div>
      </Card>
    </>
  );
}
