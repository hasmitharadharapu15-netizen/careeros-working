import { useRef, useState } from "react";
import { Link } from "wouter";
import {
  Sparkles,
  ArrowUp,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
  UserRound,
  BookOpen,
  Route,
  Target,
  Loader2,
} from "lucide-react";
import { Streamdown } from "streamdown";
import { useCareer } from "@/contexts/CareerContext";
import { trpc } from "@/lib/trpc";
import { readiness } from "@shared/career";
import { PageHeading, Card, Tag, Button } from "@/components/career/UI";
import { toast } from "sonner";
export default function Mentor() {
  const { state, update, mode, setMode, user } = useCareer();
  const [input, setInput] = useState(""),
    [error, setError] = useState("");
  const chat = trpc.career.chat.useMutation();
  const aiStatus = trpc.career.status.useQuery(undefined, { staleTime: 60000 });
  const end = useRef<HTMLDivElement>(null);
  const ask = async (text = input) => {
    if (!text.trim() || chat.isPending) return;
    if (text.trim().length > 4000) {
      setError("Keep your message under 4,000 characters.");
      return;
    }
    if (mode === "demo" || !user) {
      toast.info("Open your personal workspace to use live Gemini mentoring.");
      return;
    }
    setError("");
    try {
      const response = await chat.mutateAsync({
        message: text.trim(),
        history: state.chat.slice(-12),
      });
      update(
        s => ({
          ...s,
          chat: [
            ...s.chat,
            { role: "user", content: text.trim() },
            { role: "assistant", content: response.text },
          ].slice(-40) as typeof s.chat,
        }),
        "Asked Gemini for career guidance",
        "ai"
      );
      setInput("");
      setTimeout(
        () =>
          end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
        100
      );
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Your mentor could not connect. Your message is kept so you can retry."
      );
    }
  };
  const prompts = [
    { icon: Route, text: "What should I focus on this week?" },
    {
      icon: Target,
      text: "Explain my biggest skill gap and a practical next step.",
    },
    {
      icon: BookOpen,
      text: "Teach me JavaScript promises with a beginner-friendly example.",
    },
    { icon: UserRound, text: "Help me explain my project in an interview." },
  ];
  return (
    <>
      <PageHeading
        eyebrow="YOUR AI CAREER AGENT"
        title="A little guidance. A lot of possibility."
        description="Your goals, your progress, and a mentor that connects the dots."
        action={
          <Tag color="mint">
            <Sparkles size={12} />
            {aiStatus.data?.configured
              ? mode === "demo"
                ? "Gemini configured · sign in to use"
                : "Gemini ready"
              : aiStatus.isLoading
                ? "Checking AI availability"
                : "Gemini unavailable"}
          </Tag>
        }
      />
      <div className="mentor-layout">
        <Card className="chat-panel">
          {mode === "demo" && (
            <div className="demo-ai-notice">
              <ShieldCheck size={19} />
              <span>
                Sample workspace. Live AI requires a personal account; no
                simulated replies are presented as Gemini.
              </span>
              <button className="text-link" onClick={() => setMode("personal")}>
                Open mine <ArrowRight size={13} />
              </button>
            </div>
          )}
          <div className="chat-body">
            {!state.chat.length ? (
              <div className="chat-welcome">
                <div className="mentor-orb">
                  <Sparkles size={31} />
                </div>
                <Tag color="mint">YOUR NEXT CHAPTER, TOGETHER</Tag>
                <h2>
                  Big questions.
                  <br />
                  Small, useful next steps.
                </h2>
                <p>
                  Ask about your career direction, a tricky concept, your next
                  project, or how to prepare for an interview.
                </p>
                <div className="prompt-grid">
                  {prompts.map(p => (
                    <button key={p.text} onClick={() => setInput(p.text)}>
                      <p.icon size={19} />
                      <span>{p.text}</span>
                      <ArrowUp size={14} />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              state.chat.map((m, i) => (
                <div className={`chat-message ${m.role}`} key={i}>
                  <span
                    className={`chat-avatar ${m.role === "assistant" ? "mint" : ""}`}
                  >
                    {m.role === "assistant" ? (
                      <Sparkles size={18} />
                    ) : (
                      <UserRound size={18} />
                    )}
                  </span>
                  <div>
                    <strong>
                      {m.role === "assistant" ? "CareerOS mentor" : "You"}
                    </strong>
                    <Streamdown>{m.content}</Streamdown>
                  </div>
                </div>
              ))
            )}
            {chat.isPending && (
              <div className="chat-message">
                <span className="chat-avatar mint">
                  <Sparkles size={18} />
                </span>
                <div className="thinking">
                  <Loader2 size={15} className="spin" />
                  Connecting your goals and progress…
                </div>
              </div>
            )}
            <div ref={end} />
          </div>
          {error && (
            <div className="chat-error" role="alert">
              <p>{error}</p>
              <button className="text-link" onClick={() => ask()}>
                <RefreshCw size={14} />
                Retry
              </button>
            </div>
          )}
          <form
            className="chat-input"
            onSubmit={e => {
              e.preventDefault();
              ask();
            }}
          >
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="What’s on your mind about your career?"
              rows={2}
              maxLength={4000}
              aria-label="Message your career mentor"
              onKeyDown={e => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask();
                }
              }}
            />
            <button
              type="submit"
              disabled={
                chat.isPending ||
                !input.trim() ||
                mode === "demo" ||
                !aiStatus.data?.configured
              }
              aria-label="Send message to Gemini"
            >
              <ArrowUp size={20} />
            </button>
          </form>
          <p className="chat-disclaimer">
            AI can make mistakes. Verify important advice. Never share passwords
            or sensitive documents.
          </p>
        </Card>
        <aside>
          <Card className="mentor-context">
            <span className="tiny-label">YOUR CONNECTED CONTEXT</span>
            <h3>A mentor that starts with you.</h3>
            <div className="context-item">
              <span>Direction</span>
              <strong>{state.profile.goal}</strong>
            </div>
            <div className="context-item">
              <span>Learning time</span>
              <strong>{state.profile.hours} hours a week</strong>
            </div>
            <div className="context-item">
              <span>Career readiness</span>
              <strong>
                {readiness(state).total}/100 <small>estimated</small>
              </strong>
            </div>
            <div className="context-item">
              <span>Learning evidence</span>
              <strong>
                {state.completedLessons.length} lessons ·{" "}
                {Object.keys(state.quizResults).length} quizzes
              </strong>
            </div>
            <div className="context-item">
              <span>Projects</span>
              <strong>{state.projects.length} started</strong>
            </div>
            <p className="small-note">
              Your saved profile and progress provide context. Conversation
              history is retained in your workspace. AI outputs never
              automatically edit your achievements.
            </p>
            <Link href="/settings" className="text-link">
              Update my profile <ArrowRight size={14} />
            </Link>
          </Card>
        </aside>
      </div>
    </>
  );
}
