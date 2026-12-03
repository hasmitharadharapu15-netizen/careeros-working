import { useState } from "react";
import {
  Blocks,
  ArrowRight,
  Check,
  ArrowUpRight,
  GitBranch,
  Code2,
  Trophy,
} from "lucide-react";
import { projectBriefs } from "@shared/catalog";
import { useCareer } from "@/contexts/CareerContext";
import {
  PageHeading,
  Card,
  Tag,
  Button,
  Modal,
  Progress,
  SectionTitle,
  ExternalLink,
} from "@/components/career/UI";
import { toast } from "sonner";
export default function Build() {
  const { state, update } = useCareer();
  const [active, setActive] = useState<string | null>(null),
    [tab, setTab] = useState("Project studio"),
    [github, setGithub] = useState(""),
    [notes, setNotes] = useState("");
  const brief = projectBriefs.find(p => p.id === active),
    project = state.projects.find(p => p.id === active);
  const open = (id: string) => {
    const p = state.projects.find(p => p.id === id);
    setGithub(p?.github || "");
    setNotes(p?.notes || "");
    setActive(id);
  };
  return (
    <>
      <PageHeading
        eyebrow="BUILD & SHOWCASE"
        title="Don’t just learn it. Make it real."
        description="Original projects, practical milestones, and a portfolio that tells your story."
        action={
          <Tag color="mint">{state.projects.length} projects started</Tag>
        }
      />
      <div className="tabs">
        {["Project studio", "My showcase", "Hackathon prep"].map(t => (
          <button
            className={`tab ${tab === t ? "active" : ""}`}
            key={t}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === "Hackathon prep" ? (
        <Card className="lesson-content">
          <Tag color="peach">BUILD WITH A TEAM</Tag>
          <h2>Small scope. Strong story. Working demo.</h2>
          <p>
            Choose one user and one painful problem. A usable small solution is
            more convincing than a large unfinished promise.
          </p>
          {[
            "Before the event: read the official rules, confirm eligibility and form a team with complementary skills.",
            "First hour: agree on a problem, interview a possible user and define one testable outcome.",
            "Build: split ownership, use Git branches, protect secrets and integrate early.",
            "Final hours: test the demo, prepare a fallback recording and document limitations.",
            "Pitch: explain the problem, demonstrate the solution, share evidence and be honest about what remains.",
          ].map((s, i) => (
            <div className="timeline-item" key={s}>
              <span>{i + 1}</span>
              <p>{s}</p>
            </div>
          ))}
          <Button onClick={() => setTab("Project studio")}>
            Choose a practice project <ArrowRight size={15} />
          </Button>
        </Card>
      ) : tab === "My showcase" ? (
        <div className="two-col">
          {state.projects.length ? (
            state.projects.map(p => (
              <Card key={p.id}>
                <span className="icon-box mint">
                  <Blocks size={23} />
                </span>
                <h2>{p.title}</h2>
                <p>
                  {p.notes ||
                    "Document the problem, your contribution and what you learned. No achievements are assumed."}
                </p>
                <Progress
                  value={
                    (p.milestones.filter(Boolean).length /
                      p.milestones.length) *
                    100
                  }
                />
                <p className="small-note">
                  {p.milestones.filter(Boolean).length} of {p.milestones.length}{" "}
                  self-reported milestones complete
                </p>
                <div className="button-row">
                  <Button variant="secondary" onClick={() => open(p.id)}>
                    Continue project <ArrowRight size={14} />
                  </Button>
                  {p.github && (
                    <ExternalLink href={p.github}>Repository</ExternalLink>
                  )}
                </div>
              </Card>
            ))
          ) : (
            <Card>
              <h2>Your first project starts with a useful problem.</h2>
              <p>Pick a brief from the project studio to start building.</p>
              <Button onClick={() => setTab("Project studio")}>
                Browse briefs
              </Button>
            </Card>
          )}
        </div>
      ) : (
        <div className="project-grid">
          {projectBriefs.map((p, i) => (
            <Card className="project-card" key={p.id}>
              <div className={`project-art project-art-${i}`}>
                <Code2 size={49} strokeWidth={1} />
                <span className="project-number">0{i + 1}</span>
                <Tag color="white">{p.category}</Tag>
              </div>
              <div className="project-content">
                <span className="tiny-label">{p.difficulty}</span>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <div className="tag-list">
                  {p.technologies.map(t => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <Button variant="secondary" onClick={() => open(p.id)}>
                  {state.projects.some(x => x.id === p.id)
                    ? "Continue building"
                    : "Explore project brief"}
                  <ArrowRight size={15} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        title={brief?.title || "Your project"}
        description="Guided practice. Milestones are self-reported; repository quality is not automatically verified."
      >
        {brief && (
          <>
            <p>{brief.description}</p>
            <h3>Before you start</h3>
            <div className="tag-list">
              {brief.prerequisites.map(p => (
                <Tag key={p}>{p}</Tag>
              ))}
            </div>
            <h3>Implementation, step by step</h3>
            <ol className="numbered-steps">
              {brief.steps.map(s => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            {!project ? (
              <Button
                onClick={() => {
                  update(
                    s => ({
                      ...s,
                      projects: [
                        ...s.projects,
                        {
                          id: brief.id,
                          title: brief.title,
                          github: "",
                          notes: "",
                          milestones: brief.milestones.map(() => false),
                        },
                      ],
                    }),
                    `Started ${brief.title}`,
                    "project"
                  );
                  toast.success("Project added to your showcase.");
                }}
              >
                Start this project <ArrowRight size={15} />
              </Button>
            ) : (
              <>
                <h3>Your milestones</h3>
                {brief.milestones.map((m, i) => (
                  <label className="milestone-checkbox" key={m}>
                    <input
                      type="checkbox"
                      checked={!!project.milestones[i]}
                      onChange={e =>
                        update(
                          s => ({
                            ...s,
                            projects: s.projects.map(p =>
                              p.id === brief.id
                                ? {
                                    ...p,
                                    milestones: p.milestones.map((v, j) =>
                                      j === i ? e.target.checked : v
                                    ),
                                  }
                                : p
                            ),
                          }),
                          `Updated a milestone in ${brief.title}`,
                          "project"
                        )
                      }
                    />
                    {m}
                  </label>
                ))}
                <label className="field">
                  GitHub repository
                  <input
                    value={github}
                    onChange={e => setGithub(e.target.value)}
                    placeholder="https://github.com/you/project"
                  />
                </label>
                <label className="field">
                  Project documentation
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    rows={5}
                    placeholder="Problem, your contribution, implementation decisions, tests and what you learned..."
                  />
                </label>
                <Button
                  onClick={() => {
                    if (
                      github &&
                      !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(
                        github
                      )
                    ) {
                      toast.error("Use a valid HTTPS GitHub repository URL.");
                      return;
                    }
                    update(
                      s => ({
                        ...s,
                        projects: s.projects.map(p =>
                          p.id === brief.id ? { ...p, github, notes } : p
                        ),
                      }),
                      "Saved project evidence",
                      "project"
                    );
                    toast.success("Project evidence saved.");
                  }}
                >
                  Save project evidence <Check size={15} />
                </Button>
                <div className="info-box">
                  <h3>Documentation feedback</h3>
                  <p>Checklist feedback, not an AI review of your code.</p>
                  <ul>
                    {brief.evaluation.map(e => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                  <p>
                    {notes.length < 120
                      ? "Add more detail: explain the problem, a technical choice and a test you ran."
                      : "Your notes have useful detail. Add concrete evidence, a test result and a limitation before showcasing."}
                  </p>
                </div>
              </>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
