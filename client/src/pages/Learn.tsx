import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import {
  Search,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Clock3,
  Code2,
  LockKeyhole,
  ChevronDown,
  Trophy,
} from "lucide-react";
import { lessons } from "@shared/catalog";
import { useCareer } from "@/contexts/CareerContext";
import {
  PageHeading,
  Card,
  Tag,
  Button,
  SectionTitle,
  Progress,
  Empty,
} from "@/components/career/UI";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
export default function Learn() {
  const { state } = useCareer();
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("All topics");
  const categories = ["All topics", ...new Set(lessons.map(l => l.category))];
  const filtered = lessons.filter(
    l =>
      (category === "All topics" || l.category === category) &&
      `${l.title} ${l.skill}`.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <PageHeading
        eyebrow="THE LEARNING ACADEMY"
        title="Curiosity is your superpower."
        description="Understand the why. Practice the how. Build something real."
        action={
          <Tag color="mint">
            {state.completedLessons.length} lessons completed
          </Tag>
        }
      />
      <div className="academy-intro">
        <BookOpen size={27} />
        <div>
          <h3>Start with the foundations. Make them yours.</h3>
          <p>
            21 introductory lessons with real explanations, practical exercises,
            assignments and quizzes. This is a foundation library, not a
            complete advanced curriculum.
          </p>
        </div>
      </div>
      <div className="filter-bar">
        <div className="filter-tabs">
          {categories.map(c => (
            <button
              key={c}
              className={`filter-tab ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search-field compact">
          <Search size={16} />
          <input
            placeholder="Find a topic..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="course-grid">
        {filtered.map((l, i) => (
          <Link
            className="course-card panel"
            href={`/learn/${l.id}`}
            key={l.id}
          >
            <div className={`course-cover cover-${i % 5}`}>
              <span className="course-cover-icon">
                {["{ }", "</>", "SQL", "01", "✳"][i % 5]}
              </span>
              <Tag color="white">{l.category}</Tag>
              {state.completedLessons.includes(l.id) && (
                <span className="completed-cover">
                  <CheckCircle2 size={21} />
                </span>
              )}
            </div>
            <div className="course-card-content">
              <div className="tiny-label">
                {l.skill} · {l.level}
              </div>
              <h3>{l.title}</h3>
              <p>{l.description}</p>
              <div className="course-meta">
                <span>
                  <Clock3 size={13} />
                  {l.minutes} min
                </span>
                <span>{l.quiz.length} practice questions</span>
              </div>
              <div className="course-card-footer">
                <span>
                  {state.completedLessons.includes(l.id)
                    ? "Review lesson"
                    : "Open lesson"}
                </span>
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <Empty
          title="No lessons found"
          description="Try another topic or clear your search."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery("");
                setCategory("All topics");
              }}
            >
              Clear filters
            </Button>
          }
        />
      )}
    </>
  );
}
export function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const lesson = lessons.find(l => l.id === id);
  const { state, update, mode } = useCareer();
  const [tab, setTab] = useState("Lesson"),
    [solution, setSolution] = useState(false),
    [answers, setAnswers] = useState<Record<number, number>>({}),
    [result, setResult] = useState<number | null>(null),
    [assignment, setAssignment] = useState(
      () => state.interviewAnswers[`assignment-${id}`] || ""
    );
  useEffect(() => {
    setAssignment(state.interviewAnswers[`assignment-${id}`] || "");
  }, [id, state.interviewAnswers]);
  const submitQuiz = trpc.career.quiz.useMutation();
  if (!lesson)
    return (
      <Empty
        title="This lesson is not in the library"
        description="Choose one of the available foundational lessons."
        action={
          <Link className="btn" href="/learn">
            Back to academy
          </Link>
        }
      />
    );
  const complete = () => {
    if (!state.completedLessons.includes(lesson.id))
      update(
        s => ({ ...s, completedLessons: [...s.completedLessons, lesson.id] }),
        `Completed lesson: ${lesson.title}`,
        "learning"
      );
    toast.success("Lesson completed. Your progress is updated.");
  };
  const submit = async () => {
    if (Object.keys(answers).length !== lesson.quiz.length) {
      toast.error("Answer every question before checking your work.");
      return;
    }
    try {
      let score: number;
      if (mode === "personal") {
        const r = await submitQuiz.mutateAsync({
          lessonId: lesson.id,
          answers: lesson.quiz.map((_, i) => answers[i]),
        });
        score = (r as { score: number }).score;
      } else
        score = Math.round(
          (lesson.quiz.filter((q, i) => q.answer === answers[i]).length /
            lesson.quiz.length) *
            100
        );
      setResult(score);
      update(
        s => ({ ...s, quizResults: { ...s.quizResults, [lesson.id]: score } }),
        `Scored ${score}% in ${lesson.skill}`,
        "assessment"
      );
    } catch (e) {
      toast.error(
        e instanceof Error
          ? e.message
          : "Quiz could not be submitted. Please retry."
      );
    }
  };
  return (
    <>
      <Link href="/learn" className="back-link">
        <ArrowLeft size={15} />
        Back to academy
      </Link>
      <PageHeading
        eyebrow={`${lesson.category.toUpperCase()} · FOUNDATION LESSON`}
        title={lesson.title}
        description={lesson.description}
        action={
          <Tag color="mint">
            <Clock3 size={12} />
            {lesson.minutes} min
          </Tag>
        }
      />
      <div className="lesson-layout">
        <div>
          <div className="tabs">
            {["Lesson", "Practice", "Knowledge check"].map(t => (
              <button
                className={`tab ${tab === t ? "active" : ""}`}
                key={t}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <Card className="lesson-content">
            {tab === "Lesson" ? (
              <>
                <div className="info-box">
                  <h3>Why this matters</h3>
                  <p>{lesson.why}</p>
                </div>
                {lesson.sections.map(s => (
                  <section className="lesson-section" key={s.heading}>
                    <h2>{s.heading}</h2>
                    <p>{s.body}</p>
                  </section>
                ))}
                <h3>A worked example</h3>
                <pre>
                  <code>{lesson.code}</code>
                </pre>
                <Button
                  onClick={() => {
                    complete();
                    setTab("Practice");
                  }}
                >
                  Mark lesson complete & practice <ArrowRight size={16} />
                </Button>
              </>
            ) : tab === "Practice" ? (
              <>
                <Tag color="peach">LEARN BY DOING</Tag>
                <h2>Put the concept to work.</h2>
                <h3>Your exercise</h3>
                <p className="preserve-lines">{lesson.exercise}</p>
                <Button
                  variant="secondary"
                  onClick={() => setSolution(!solution)}
                >
                  {solution ? "Hide worked solution" : "Show worked solution"}
                  <ChevronDown size={14} />
                </Button>
                {solution && (
                  <div className="info-box">
                    <h3>One possible solution</h3>
                    <pre>
                      <code>{lesson.solution}</code>
                    </pre>
                  </div>
                )}
                <hr />
                <h3>Your take-home assignment</h3>
                <p>{lesson.assignment}</p>
                <label className="field">
                  Your implementation notes
                  <textarea
                    rows={5}
                    placeholder="What did you try? What worked? What would you improve?"
                    value={assignment}
                    onChange={e => setAssignment(e.target.value)}
                  />
                </label>
                <Button
                  onClick={() => {
                    if (assignment.trim().length < 20) {
                      toast.error(
                        "Write at least 20 characters about your work."
                      );
                      return;
                    }
                    update(
                      s => ({
                        ...s,
                        interviewAnswers: {
                          ...s.interviewAnswers,
                          [`assignment-${lesson.id}`]: assignment,
                        },
                      }),
                      `Submitted ${lesson.skill} assignment notes`,
                      "learning"
                    );
                    toast.success(
                      "Assignment notes saved. Self-submitted, not independently evaluated."
                    );
                  }}
                >
                  Save assignment notes
                </Button>
                <p className="small-note">
                  Your notes are self-submitted. Automatic code execution or
                  instructor grading is not included.
                </p>
              </>
            ) : (
              <>
                <Tag color="lavender">CHECK YOUR UNDERSTANDING</Tag>
                <h2>Learning sticks when you try.</h2>
                <p>
                  This quiz checks concepts, not your worth. Mistakes are useful
                  information.
                </p>
                {lesson.quiz.map((q, i) => (
                  <div className="quiz-question" key={q.question}>
                    <h3>
                      {i + 1}. {q.question}
                    </h3>
                    {q.options.map((o, j) => (
                      <label
                        className={`quiz-option ${answers[i] === j ? "selected" : ""}`}
                        key={o}
                      >
                        <input
                          type="radio"
                          name={`q-${i}`}
                          checked={answers[i] === j}
                          onChange={() => {
                            setAnswers(a => ({ ...a, [i]: j }));
                            setResult(null);
                          }}
                        />
                        {o}
                      </label>
                    ))}
                    {result !== null && (
                      <div
                        className={`quiz-explanation ${answers[i] === q.answer ? "correct" : "incorrect"}`}
                      >
                        <strong>
                          {answers[i] === q.answer
                            ? "Correct."
                            : "Keep learning."}{" "}
                          Answer: {q.options[q.answer]}
                        </strong>
                        <p>{q.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
                <Button disabled={submitQuiz.isPending} onClick={submit}>
                  {submitQuiz.isPending ? "Checking…" : "Check my answers"}
                  <ArrowRight size={16} />
                </Button>
                {result !== null && (
                  <div className="quiz-result">
                    <Trophy size={28} />
                    <div>
                      <h3>You scored {result}%</h3>
                      <p>
                        Your result is now connected to your readiness profile.
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>
        </div>
        <aside>
          <Card className="lesson-side">
            <span className="icon-box mint">
              <BookOpen size={21} />
            </span>
            <h3>Your learning path</h3>
            <p>Take your time. Understanding comes before speed.</p>
            <h4>Before you begin</h4>
            {lesson.prerequisites.map(p => (
              <p className="prerequisite" key={p}>
                <CheckCircle2 size={14} />
                {p}
              </p>
            ))}
            <hr />
            <div className="list-row">
              <span>Lesson progress</span>
              <Tag
                color={state.completedLessons.includes(lesson.id) ? "mint" : ""}
              >
                {state.completedLessons.includes(lesson.id)
                  ? "Completed"
                  : "In progress"}
              </Tag>
            </div>
            <Progress
              value={state.completedLessons.includes(lesson.id) ? 100 : 0}
            />
            <div className="list-row">
              <span>Latest quiz</span>
              <strong>
                {state.quizResults[lesson.id] !== undefined
                  ? `${state.quizResults[lesson.id]}%`
                  : "Not taken"}
              </strong>
            </div>
            <Link href="/roadmap" className="text-link">
              See your next step <ArrowRight size={14} />
            </Link>
          </Card>
        </aside>
      </div>
    </>
  );
}
