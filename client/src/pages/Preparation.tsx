import { useMemo, useState, type FormEvent } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronUp,
  ClipboardCheck,
  Clock3,
  Copy,
  FileText,
  Lightbulb,
  Mail,
  MessageCircle,
  Save,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import { interviewQuestions } from "@shared/catalog";
import { useCareer } from "@/contexts/CareerContext";
import {
  Button,
  Card,
  Empty,
  Modal,
  PageHeading,
  SectionTitle,
  Tag,
} from "@/components/career/UI";

type InterviewQuestion = (typeof interviewQuestions)[number];
type PreparationTab =
  | "Interview practice"
  | "Application playbook"
  | "Placement plan";
const tabs: PreparationTab[] = [
  "Interview practice",
  "Application playbook",
  "Placement plan",
];
const categories = [
  "All",
  "Technical",
  "HR",
  "Aptitude",
  "Group discussion",
] as const;

type ResearchItem = { title: string; hint: string };
const researchItems: ResearchItem[] = [
  {
    title: "Understand the team and its work",
    hint: "Find the team’s public product, service or area of responsibility.",
  },
  {
    title: "Read the role requirements carefully",
    hint: "Note the responsibilities and requirements separately; do not assume you already meet each one.",
  },
  {
    title: "Check official company information",
    hint: "Use the employer’s website and current job listing as primary references.",
  },
  {
    title: "Prepare questions for the interviewer",
    hint: "Ask about the work, learning support, team collaboration or next steps.",
  },
  {
    title: "Verify the application route",
    hint: "Use the employer’s official careers page or a verified recruiter contact.",
  },
];

const weeklyStages = [
  {
    week: "Week 1",
    title: "Set your direction",
    focus:
      "Clarify your target role and identify the fundamentals it calls for.",
    actions: [
      "Review your career goal and skill gaps.",
      "Choose one skill to practise consistently.",
      "Set aside realistic study blocks for the week.",
    ],
    link: "/roadmap",
    linkLabel: "Open roadmap",
    icon: <CalendarDays size={20} />,
  },
  {
    week: "Week 2",
    title: "Build evidence",
    focus:
      "Turn learning into a small project or a clear update to work already in progress.",
    actions: [
      "Define a small, testable project scope.",
      "Record what you build and the tools you use.",
      "Write a short, accurate project explanation.",
    ],
    link: "/learn",
    linkLabel: "Explore learning",
    icon: <BookOpen size={20} />,
  },
  {
    week: "Week 3",
    title: "Tell your story",
    focus:
      "Make your profile and resume reflect your current, verifiable experience.",
    actions: [
      "Review your resume for clarity and accuracy.",
      "Add current project details to your profile.",
      "Practise one concise example using STAR.",
    ],
    link: "/identity",
    linkLabel: "Open identity studio",
    icon: <FileText size={20} />,
  },
  {
    week: "Week 4",
    title: "Prepare to apply",
    focus:
      "Research relevant openings and prepare tailored, truthful applications.",
    actions: [
      "Check official opportunity sources.",
      "Compare each role with your current evidence.",
      "Track your questions and follow-up dates.",
    ],
    link: "/opportunities",
    linkLabel: "Explore opportunities",
    icon: <Send size={20} />,
  },
];

function normalizedCategory(category: string) {
  const value = category.trim().toLowerCase();
  if (value.includes("technical")) return "Technical";
  if (
    value === "hr" ||
    value.includes("human resource") ||
    value.includes("behavior")
  )
    return "HR";
  if (value.includes("aptitude")) return "Aptitude";
  if (value.includes("group")) return "Group discussion";
  return category;
}

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export default function Preparation() {
  const { state, update } = useCareer();
  const [tab, setTab] = useState<PreparationTab>("Interview practice");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [practiceQuestionId, setPracticeQuestionId] = useState<string | null>(
    null
  );
  const [answerDraft, setAnswerDraft] = useState("");
  const [company, setCompany] = useState("");
  const [checkedResearch, setCheckedResearch] = useState<string[]>([]);
  const [emailDraft, setEmailDraft] = useState("");
  const [emailStatus, setEmailStatus] = useState("");
  const [playbookError, setPlaybookError] = useState("");

  const filteredQuestions = useMemo(
    () =>
      interviewQuestions.filter(
        question =>
          category === "All" ||
          normalizedCategory(question.category) === category
      ),
    [category]
  );
  const practiceQuestion = interviewQuestions.find(
    question => question.id === practiceQuestionId
  );
  const answeredCount = interviewQuestions.filter(
    question => (state.interviewAnswers[question.id] || "").trim().length > 0
  ).length;

  function openPractice(question: InterviewQuestion) {
    setPracticeQuestionId(question.id);
    setAnswerDraft(state.interviewAnswers[question.id] || "");
  }

  function saveAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!practiceQuestion || !answerDraft.trim()) return;
    const wasExisting = Boolean(
      state.interviewAnswers[practiceQuestion.id]?.trim()
    );
    update(
      current => ({
        ...current,
        interviewAnswers: {
          ...current.interviewAnswers,
          [practiceQuestion.id]: answerDraft.trim(),
        },
      }),
      wasExisting
        ? "Updated an interview practice answer"
        : "Saved an interview practice answer",
      "interview"
    );
    setPracticeQuestionId(null);
  }

  function toggleResearch(title: string) {
    setCheckedResearch(current =>
      current.includes(title)
        ? current.filter(item => item !== title)
        : [...current, title]
    );
  }

  function createEmailDraft() {
    const toCompany = company.trim() || "[Company name]";
    const goal = state.profile.goal.trim() || "[career goal]";
    const name = state.profile.name.trim() || "[Your name]";
    setEmailDraft(
      `Subject: Application enquiry — ${goal}\n\nDear Hiring Team at ${toCompany},\n\nI am writing to enquire about opportunities related to ${goal}. I am currently preparing for this career direction and would appreciate the opportunity to learn more about relevant openings and the application process.\n\nPlease let me know if there is a suitable role or official application page I should review.\n\nThank you for your time.\n\nBest regards,\n${name}`
    );
    setEmailStatus(
      "Draft created. Add role-specific details only when you can support them with your experience."
    );
    setPlaybookError("");
  }

  async function copyEmailDraft() {
    if (!emailDraft.trim()) {
      setPlaybookError("Create the email draft before copying it.");
      return;
    }
    try {
      await navigator.clipboard.writeText(emailDraft);
      setEmailStatus(
        "Email draft copied to clipboard. Review and tailor it before sending."
      );
      setPlaybookError("");
    } catch {
      setEmailStatus(
        "Clipboard access is unavailable here. Download the draft instead."
      );
    }
  }

  return (
    <main className="stack">
      <PageHeading
        eyebrow="PREPARATION WORKSPACE"
        title="Turn preparation into confidence."
        description="Practise clear answers, research thoughtfully and make a steady plan for your next opportunity."
        action={<Tag color="mint">{answeredCount} practice answers saved</Tag>}
      />

      <nav className="tabs" aria-label="Preparation sections">
        {tabs.map(item => (
          <button
            key={item}
            type="button"
            className={`tab ${tab === item ? "active" : ""}`}
            aria-current={tab === item ? "page" : undefined}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      {tab === "Interview practice" && (
        <div className="stack">
          <Card>
            <SectionTitle
              title="Choose a question to practise"
              action={<Tag>{filteredQuestions.length} questions</Tag>}
            />
            <p className="muted">
              Write an answer in your own words. Your notes are saved to this
              workspace; they are not scored or evaluated by AI.
            </p>
            <div
              className="tabs category-tabs"
              role="group"
              aria-label="Filter interview questions by category"
            >
              {categories.map(item => (
                <button
                  type="button"
                  key={item}
                  className={`tab ${category === item ? "active" : ""}`}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            {filteredQuestions.length ? (
              <div className="stack question-list">
                {filteredQuestions.map(question => {
                  const saved = Boolean(
                    state.interviewAnswers[question.id]?.trim()
                  );
                  const expanded = expandedQuestion === question.id;
                  return (
                    <article className="panel question-card" key={question.id}>
                      <div className="question-meta">
                        <Tag>{normalizedCategory(question.category)}</Tag>
                        {saved && (
                          <Tag color="success">
                            <CheckCircle2 size={13} /> Answer saved
                          </Tag>
                        )}
                      </div>
                      <h3>{question.question}</h3>
                      <div className="question-actions">
                        <Button onClick={() => openPractice(question)}>
                          {saved ? (
                            <>
                              <FileText size={16} /> Edit my answer
                            </>
                          ) : (
                            <>
                              <MessageCircle size={16} /> Practise this question
                            </>
                          )}
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() =>
                            setExpandedQuestion(expanded ? null : question.id)
                          }
                          aria-expanded={expanded}
                        >
                          {expanded ? (
                            <>
                              <ChevronUp size={16} /> Hide guidance
                            </>
                          ) : (
                            <>
                              <Lightbulb size={16} /> Show guidance & example
                            </>
                          )}
                        </Button>
                      </div>
                      {expanded && (
                        <div className="info-box guidance-box">
                          <strong>Guidance</strong>
                          <p>{question.guidance}</p>
                          <strong>Example approach</strong>
                          <p>{question.example}</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <Empty
                title="No questions in this category yet"
                description="Choose another category to continue practising."
              />
            )}
          </Card>
        </div>
      )}

      {tab === "Application playbook" && (
        <div className="two-col">
          <Card>
            <SectionTitle
              title="Company research checklist"
              action={
                <Tag>
                  {checkedResearch.length}/{researchItems.length} checked
                </Tag>
              }
            />
            <p className="muted">
              Do a quick, structured review before applying. These checks are
              for your own session and do not verify company claims
              automatically.
            </p>
            <div className="stack">
              {researchItems.map(item => {
                const checked = checkedResearch.includes(item.title);
                return (
                  <button
                    className="list-row research-row"
                    type="button"
                    key={item.title}
                    aria-pressed={checked}
                    onClick={() => toggleResearch(item.title)}
                  >
                    <span className="icon-box">
                      {checked ? (
                        <CheckCircle2 size={18} />
                      ) : (
                        <ClipboardCheck size={18} />
                      )}
                    </span>
                    <span className="research-copy">
                      <strong>{item.title}</strong>
                      <span className="muted">{item.hint}</span>
                    </span>
                    {checked ? (
                      <Check size={17} />
                    ) : (
                      <span className="muted">Mark done</span>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <SectionTitle
              title="A concise application email"
              action={<Mail size={18} />}
            />
            <p className="muted">
              The template uses your saved name and career goal only. Add a
              specific role or supporting evidence yourself before sending.
            </p>
            <label className="field">
              <span>Company name (optional)</span>
              <input
                value={company}
                onChange={event => setCompany(event.target.value)}
                placeholder="Company name"
              />
            </label>
            <div className="form-grid" style={{ marginTop: 14 }}>
              <Button onClick={createEmailDraft}>
                <Sparkles size={16} /> Generate email template
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  emailDraft &&
                  downloadText("careeros-application-email.txt", emailDraft)
                }
                disabled={!emailDraft}
              >
                <FileText size={16} /> Download
              </Button>
            </div>
            {emailDraft && (
              <label className="field" style={{ marginTop: 16 }}>
                <span>Editable email draft</span>
                <textarea
                  rows={13}
                  value={emailDraft}
                  onChange={event => setEmailDraft(event.target.value)}
                />
              </label>
            )}
            {playbookError && (
              <p className="form-error" role="alert">
                {playbookError}
              </p>
            )}
            {emailStatus && (
              <p className="muted" role="status">
                {emailStatus}
              </p>
            )}
            <div className="form-grid" style={{ marginTop: 12 }}>
              <Button variant="secondary" onClick={copyEmailDraft}>
                <Copy size={16} /> Copy draft
              </Button>
              <a className="text-link" href="/opportunities">
                Review opportunities <ArrowRight size={15} />
              </a>
            </div>
            <div className="info-box" style={{ marginTop: 20 }}>
              <Building2 size={17} /> Verify the recipient and application
              instructions on an official source before sending personal
              information.
            </div>
          </Card>
        </div>
      )}

      {tab === "Placement plan" && (
        <div className="stack">
          <Card>
            <SectionTitle
              title="A flexible four-week rhythm"
              action={
                <Tag>
                  <Clock3 size={14} /> Adapt to your schedule
                </Tag>
              }
            />
            <p className="muted">
              Use this as a starting structure rather than a deadline. Adjust
              the pace to your studies, available time and current priorities.
            </p>
            <div className="four-stage-grid">
              {weeklyStages.map(stage => (
                <article className="panel stage-card" key={stage.week}>
                  <div className="stage-top">
                    <span className="icon-box">{stage.icon}</span>
                    <Tag>{stage.week}</Tag>
                  </div>
                  <h3>{stage.title}</h3>
                  <p className="muted">{stage.focus}</p>
                  <ul>
                    {stage.actions.map(action => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                  <Link href={stage.link} className="text-link">
                    {stage.linkLabel} <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </Card>
          <Card>
            <SectionTitle title="Keep the plan realistic" />
            <div className="three-col">
              <div className="info-box">
                <CalendarDays size={18} />
                <span>Choose a small weekly commitment you can maintain.</span>
              </div>
              <div className="info-box">
                <Search size={18} />
                <span>Use official role requirements to guide your focus.</span>
              </div>
              <div className="info-box">
                <CheckCircle2 size={18} />
                <span>
                  Review progress weekly and change the plan when needed.
                </span>
              </div>
            </div>
          </Card>
        </div>
      )}

      <Modal
        open={Boolean(practiceQuestion)}
        onClose={() => setPracticeQuestionId(null)}
        title="Interview practice"
        description="Write a draft answer in your own words. You can edit it again later."
      >
        {practiceQuestion && (
          <form className="stack" onSubmit={saveAnswer}>
            <div className="question-meta">
              <Tag>{normalizedCategory(practiceQuestion.category)}</Tag>
            </div>
            <h3>{practiceQuestion.question}</h3>
            <p className="muted">
              A helpful structure: give a little context, explain what you did,
              and share what happened or what you learned. Only use examples
              from your experience.
            </p>
            <label className="field">
              <span>Your answer</span>
              <textarea
                required
                minLength={1}
                rows={9}
                value={answerDraft}
                onChange={event => setAnswerDraft(event.target.value)}
                placeholder="Write a truthful answer you can support with a real example."
              />
            </label>
            <div className="form-grid">
              <Button type="submit" disabled={!answerDraft.trim()}>
                <Save size={16} /> Save answer
              </Button>
              <Button
                variant="secondary"
                onClick={() => setPracticeQuestionId(null)}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </main>
  );
}
