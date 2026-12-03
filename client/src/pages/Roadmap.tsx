import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Check,
  RefreshCw,
  Sparkles,
  Clock3,
  CalendarDays,
  Route,
  Target,
  AlertCircle,
} from "lucide-react";
import { useCareer } from "@/contexts/CareerContext";
import { generateRoadmap, recoverRoadmap, todayISO } from "@shared/career";
import {
  PageHeading,
  Card,
  Button,
  Tag,
  Progress,
  Modal,
  Empty,
  SectionTitle,
} from "@/components/career/UI";
import { toast } from "sonner";
export default function Roadmap() {
  const { state, update } = useCareer();
  const [filter, setFilter] = useState("All tasks"),
    [generate, setGenerate] = useState(false);
  const done = state.tasks.filter(t => t.done).length,
    missed = state.tasks.filter(t => !t.done && t.due < todayISO()).length;
  const tasks = state.tasks.filter(
    t =>
      filter === "All tasks" ||
      (filter === "Today" && t.due <= todayISO() && !t.done) ||
      (filter === "Completed" && t.done)
  );
  const weeks = [...new Set(tasks.map(t => t.week))];
  return (
    <>
      <PageHeading
        eyebrow="YOUR PERSONALIZED ROADMAP"
        title="A direction. A plan. Your own pace."
        description="A practical path from where you are to where you want to go."
        action={
          <Button onClick={() => setGenerate(true)}>
            <Sparkles size={16} />
            {state.tasks.length ? "Refresh my roadmap" : "Create my roadmap"}
          </Button>
        }
      />
      <div className="roadmap-summary">
        <div>
          <span className="tiny-label">YOUR NORTH STAR</span>
          <h2>{state.profile.goal}</h2>
          <p>
            {state.profile.hours} hours a week · {state.profile.year} ·
            Rule-based personalized plan
          </p>
        </div>
        <div className="roadmap-completion">
          <strong>
            {done}
            <span> / {state.tasks.length} steps complete</span>
          </strong>
          <Progress
            value={state.tasks.length ? (done / state.tasks.length) * 100 : 0}
          />
        </div>
        <span className="icon-box mint">
          <Route size={27} />
        </span>
      </div>
      {missed > 0 && (
        <div className="recovery-banner">
          <AlertCircle size={22} />
          <div>
            <strong>Life happens. Your plan can adapt.</strong>
            <p>
              {missed} missed {missed === 1 ? "task" : "tasks"} can be
              rescheduled from today without losing completed work.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              update(
                s => ({ ...s, tasks: recoverRoadmap(s.tasks) }),
                "Recovered missed roadmap tasks",
                "roadmap"
              );
              toast.success(
                "Missed tasks rescheduled. Completed tasks preserved."
              );
            }}
          >
            <RefreshCw size={15} />
            Recover my plan
          </Button>
        </div>
      )}
      <div className="roadmap-layout">
        <div>
          <div className="filter-tabs roadmap-tabs">
            {["All tasks", "Today", "Completed"].map(t => (
              <button
                className={`filter-tab ${filter === t ? "active" : ""}`}
                key={t}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
          {!tasks.length ? (
            <Card>
              <Empty
                title={
                  state.tasks.length
                    ? "Nothing here just yet."
                    : "Your next chapter needs a plan."
                }
                description={
                  state.tasks.length
                    ? "Try another view or take a well-earned breath."
                    : "Choose your direction and weekly time. We will prioritize your largest skill gaps."
                }
                action={
                  <Button onClick={() => setGenerate(true)}>
                    Create a roadmap <ArrowRight size={15} />
                  </Button>
                }
              />
            </Card>
          ) : (
            weeks.map(w => (
              <Card className="week-card" key={w}>
                <div className="week-title">
                  <span className="week-number">0{w}</span>
                  <div>
                    <span className="tiny-label">WEEK {w}</span>
                    <h3>
                      {w === 1
                        ? "Strengthen your foundations"
                        : "Turn knowledge into evidence"}
                    </h3>
                  </div>
                  <Tag>
                    {tasks.filter(t => t.week === w && t.done).length}/
                    {tasks.filter(t => t.week === w).length} done
                  </Tag>
                </div>
                {tasks
                  .filter(t => t.week === w)
                  .map(t => (
                    <div
                      className={`roadmap-task ${t.done ? "is-complete" : ""}`}
                      key={t.id}
                    >
                      <button
                        className={`task-checkbox ${t.done ? "checked" : ""}`}
                        aria-label={`${t.done ? "Reopen" : "Complete"} ${t.title}`}
                        onClick={() =>
                          update(
                            s => ({
                              ...s,
                              tasks: s.tasks.map(x =>
                                x.id === t.id ? { ...x, done: !x.done } : x
                              ),
                            }),
                            `${t.done ? "Reopened" : "Completed"}: ${t.title}`,
                            "roadmap"
                          )
                        }
                      >
                        <Check size={14} />
                      </button>
                      <div className="roadmap-task-main">
                        <h4>{t.title}</h4>
                        <div>
                          <Tag>{t.kind}</Tag>
                          <span>
                            <Clock3 size={12} />
                            {t.minutes} min
                          </span>
                        </div>
                      </div>
                      <input
                        type="date"
                        aria-label={`Deadline for ${t.title}`}
                        value={t.due}
                        onChange={e => {
                          if (e.target.value)
                            update(s => ({
                              ...s,
                              tasks: s.tasks.map(x =>
                                x.id === t.id
                                  ? { ...x, due: e.target.value }
                                  : x
                              ),
                            }));
                        }}
                      />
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
                        aria-label={`Open ${t.title}`}
                      >
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  ))}
              </Card>
            ))
          )}
        </div>
        <aside>
          <Card className="roadmap-side">
            <span className="icon-box peach">
              <Target size={24} />
            </span>
            <h3>Progress isn’t a straight line.</h3>
            <p>
              A missed day doesn’t erase what you’ve learned. Adjust your plan,
              not your ambition.
            </p>
            <hr />
            <h4>Your monthly milestones</h4>
            <ol className="milestone-list">
              <li>
                <strong>Foundations</strong>
                <span>Complete the lessons in your first week.</span>
              </li>
              <li>
                <strong>Evidence</strong>
                <span>Document a working project and its tradeoffs.</span>
              </li>
              <li>
                <strong>Readiness</strong>
                <span>Draft a resume and rehearse your story.</span>
              </li>
              <li>
                <strong>Opportunity</strong>
                <span>
                  Research an eligible role and tailor an application.
                </span>
              </li>
            </ol>
            <Link href="/mentor" className="text-link">
              Talk through my plan <ArrowRight size={14} />
            </Link>
          </Card>
        </aside>
      </div>
      <Modal
        open={generate}
        onClose={() => setGenerate(false)}
        title="Make room for your next chapter"
        description="The planner prioritizes your largest self-reported skill gaps, then adds projects, identity and interview preparation."
      >
        <div className="stack">
          <label className="field">
            Weekly learning time
            <select
              value={state.profile.hours}
              onChange={e =>
                update(s => ({
                  ...s,
                  profile: { ...s.profile, hours: Number(e.target.value) },
                }))
              }
            >
              {[2, 5, 8, 10, 15].map(h => (
                <option key={h} value={h}>
                  {h} hours per week
                </option>
              ))}
            </select>
          </label>
          <div className="info-box">
            <strong>{state.profile.goal}</strong>
            <p>
              Refreshing replaces pending tasks with a new suggested sequence.
              Completed tasks are preserved.
            </p>
          </div>
          <Button
            onClick={() => {
              update(
                s => ({
                  ...s,
                  tasks: [
                    ...s.tasks.filter(t => t.done),
                    ...generateRoadmap(s),
                  ],
                }),
                "Generated a personalized roadmap",
                "roadmap"
              );
              setGenerate(false);
              toast.success(
                "Your roadmap is ready. Start with one small step."
              );
            }}
          >
            Generate my plan <ArrowRight size={16} />
          </Button>
        </div>
      </Modal>
    </>
  );
}
