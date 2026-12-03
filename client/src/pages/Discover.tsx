import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Compass,
  Check,
  Target,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";
import { roles, skillGaps } from "@shared/career";
import { assessmentQuestions } from "@shared/catalog";
import { useCareer } from "@/contexts/CareerContext";
import {
  PageHeading,
  Card,
  Button,
  Tag,
  Progress,
  Modal,
  SectionTitle,
} from "@/components/career/UI";
import { toast } from "sonner";
export default function Discover() {
  const { state, update } = useCareer();
  const [tab, setTab] = useState("Career paths"),
    [assessment, setAssessment] = useState(false),
    [answers, setAnswers] = useState<number[]>(state.assessment),
    [editing, setEditing] = useState(false);
  const gaps = skillGaps(state);
  const recommendation =
    answers.length === assessmentQuestions.length
      ? roles[
          Array.from(
            { length: 5 },
            (_, i) => answers.filter(a => a === i).length
          ).reduce((best, n, i, a) => (n > a[best] ? i : best), 0)
        ]
      : null;
  return (
    <>
      <PageHeading
        eyebrow="DISCOVER YOUR DIRECTION"
        title="You don’t need all the answers yet."
        description="Start with what makes you curious. We’ll help you connect it to a career."
        action={
          <Button onClick={() => setAssessment(true)}>
            <Compass size={16} />
            Explore my interests
          </Button>
        }
      />
      <div className="discovery-banner">
        <span className="icon-box mint">
          <Sparkles size={25} />
        </span>
        <div>
          <h3>
            Not sure where to begin? That’s a perfectly good place to start.
          </h3>
          <p>
            Explore roles, try a short interests assessment, and build skills at
            your own pace.
          </p>
        </div>
      </div>
      <div className="tabs">
        {["Career paths", "My skill gaps", "Early career guide"].map(t => (
          <button
            key={t}
            className={`tab ${t === tab ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === "Career paths" ? (
        <div className="role-grid">
          {roles.map((r, i) => (
            <Card
              className={`role-card ${state.profile.goal === r.title ? "selected-role" : ""}`}
              key={r.title}
            >
              <div className="role-card-top">
                <span
                  className={`icon-box ${["mint", "blue", "lavender", "peach", "mint"][i]}`}
                >
                  <Target size={22} />
                </span>
                {state.profile.goal === r.title && (
                  <Tag color="mint">
                    <Check size={12} />
                    My direction
                  </Tag>
                )}
              </div>
              <span className="tiny-label">{r.category}</span>
              <h2>{r.title}</h2>
              <p>{r.description}</p>
              <div className="tag-list">
                {Object.keys(r.skills)
                  .slice(0, 5)
                  .map(s => (
                    <Tag key={s}>{s}</Tag>
                  ))}
              </div>
              <div className="role-first">
                <strong>A good first step</strong>
                <p>{r.firstStep}</p>
              </div>
              <Button
                variant={state.profile.goal === r.title ? "secondary" : ""}
                onClick={() => {
                  update(
                    s => ({ ...s, profile: { ...s.profile, goal: r.title } }),
                    `Chose ${r.title} as career direction`,
                    "discovery"
                  );
                  toast.success(
                    "Your direction is updated. Generate a roadmap when you are ready."
                  );
                }}
              >
                {state.profile.goal === r.title
                  ? "Keep exploring"
                  : "Choose this direction"}
                <ArrowRight size={15} />
              </Button>
            </Card>
          ))}
        </div>
      ) : tab === "My skill gaps" ? (
        <>
          <Card>
            <SectionTitle
              title={`Your bridge to ${state.profile.goal}`}
              action={
                <Button
                  variant="secondary"
                  onClick={() => setEditing(!editing)}
                >
                  <SlidersHorizontal size={15} />
                  {editing ? "Done editing" : "Update my skills"}
                </Button>
              }
            />
            <p className="section-subtitle">
              Self-reported confidence compared with illustrative role targets.
              These are guidance, not employer requirements.
            </p>
            <div className="gap-legend">
              <span>
                <i className="legend-current" />
                Your confidence
              </span>
              <span>
                <i className="legend-target" />
                Illustrative target
              </span>
            </div>
            {gaps.map(g => (
              <div className="skill-gap" key={g.name}>
                <div>
                  <h3>{g.name}</h3>
                  <Tag color={g.gap > 35 ? "peach" : "mint"}>
                    {g.gap > 0 ? `${g.gap} points to grow` : "At target"}
                  </Tag>
                </div>
                <p>{g.why}</p>
                <div className="skill-bar">
                  <Progress value={g.current} />
                  <i style={{ left: `${g.target}%` }} />
                </div>
                <div className="skill-values">
                  <span>Your confidence: {g.current}%</span>
                  <span>Target: {g.target}%</span>
                </div>
                {editing && (
                  <label className="field">
                    Self-reported confidence
                    <input
                      aria-label={`${g.name} confidence`}
                      type="range"
                      min="0"
                      max="100"
                      value={g.current}
                      onChange={e =>
                        update(s => ({
                          ...s,
                          profile: {
                            ...s.profile,
                            skills: {
                              ...s.profile.skills,
                              [g.name]: Number(e.target.value),
                            },
                          },
                        }))
                      }
                    />
                  </label>
                )}
                <Link className="text-link" href="/learn">
                  Find a foundational lesson <ArrowUpRight size={14} />
                </Link>
              </div>
            ))}
          </Card>
        </>
      ) : (
        <Card className="early-guide">
          <h2>A career is built in seasons.</h2>
          <p>
            Your academic year is a starting point, not a deadline for figuring
            life out. Adapt these suggestions to your circumstances.
          </p>
          {[
            {
              year: "1st year",
              title: "Explore before you specialize",
              text: "Try introductory programming and communication lessons. Talk to seniors, join one community, and build a small project that solves a personal problem.",
            },
            {
              year: "2nd year",
              title: "Turn interests into foundations",
              text: "Choose a tentative direction. Learn data structures, databases and Git. Build one documented project and practice explaining what you learned.",
            },
            {
              year: "3rd year",
              title: "Create evidence of your skills",
              text: "Deepen a specialty, collaborate on a project, practice interviews and investigate official internship requirements. Keep applications honest and tailored.",
            },
            {
              year: "Final year",
              title: "Prepare a focused transition",
              text: "Refresh your resume, practice aptitude and technical interviews, research employers and track applications. Consider multiple pathways rather than one company.",
            },
          ].map((s, i) => (
            <div className="timeline-item" key={s.year}>
              <span>{i + 1}</span>
              <div>
                <Tag color={state.profile.year === s.year ? "mint" : ""}>
                  {s.year}
                </Tag>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
          <Link href="/roadmap" className="btn">
            Make a plan for my next step <ArrowRight size={16} />
          </Link>
        </Card>
      )}
      <Modal
        open={assessment}
        onClose={() => setAssessment(false)}
        title="What makes you curious?"
        description="A short interests exercise, not a validated psychometric or aptitude test. You can change direction anytime."
      >
        {assessmentQuestions.map((q, i) => (
          <div className="quiz-question" key={q.question}>
            <h3>
              {i + 1}. {q.question}
            </h3>
            {q.options.map((o, j) => (
              <label
                key={o}
                className={`quiz-option ${answers[i] === j ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name={`interest-${i}`}
                  checked={answers[i] === j}
                  onChange={() =>
                    setAnswers(a => {
                      const next = [...a];
                      next[i] = j;
                      return next;
                    })
                  }
                />
                {o}
              </label>
            ))}
          </div>
        ))}
        <Button
          onClick={() => {
            if (
              answers.filter(a => typeof a === "number").length !==
              assessmentQuestions.length
            ) {
              toast.error("Choose an answer for each prompt.");
              return;
            }
            update(
              s => ({ ...s, assessment: answers }),
              "Completed the interests exercise",
              "assessment"
            );
          }}
        >
          See my direction <ArrowRight size={15} />
        </Button>
        {state.assessment.length === assessmentQuestions.length &&
          recommendation && (
            <div className="info-box">
              <Tag color="mint">A DIRECTION TO EXPLORE</Tag>
              <h2>{recommendation.title}</h2>
              <p>{recommendation.description}</p>
              <p>
                This recommendation uses your most frequent interest choice. It
                does not measure ability or guarantee fit.
              </p>
              <Button
                onClick={() => {
                  update(s => ({
                    ...s,
                    profile: { ...s.profile, goal: recommendation.title },
                  }));
                  setAssessment(false);
                }}
              >
                Explore this direction
              </Button>
            </div>
          )}
      </Modal>
    </>
  );
}
