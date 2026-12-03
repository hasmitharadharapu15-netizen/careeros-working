import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  Compass,
  BookOpen,
  Blocks,
  Target,
  Sparkles,
  Check,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/career/Shell";
import { useCareer } from "@/contexts/CareerContext";
import { PageHeading, Card, Button, Tag } from "@/components/career/UI";
import { roles, generateRoadmap } from "@shared/career";
import { startLogin } from "@/const";
import { toast } from "sonner";
export default function Welcome() {
  const { setMode } = useCareer();
  return (
    <div className="welcome-page">
      <nav className="welcome-nav">
        <Link href="/">
          <Logo />
        </Link>
        <div>
          <Link href="/" className="text-link">
            Explore the workspace
          </Link>
          <Link href="/login" className="btn secondary">
            Sign in <ArrowRight size={15} />
          </Link>
        </div>
      </nav>
      <main>
        <Tag color="mint">
          <Sparkles size={12} />
          YOUR PERSONAL AI CAREER COMPANION
        </Tag>
        <h1>
          Big dreams.
          <br />A clearer <em>next step.</em>
        </h1>
        <p className="welcome-tagline">
          From Career Confusion to Career Clarity.
        </p>
        <p className="welcome-description">
          Your interests, skills, learning, projects and career goals — finally
          connected. A thoughtful space to figure things out and move forward.
        </p>
        <div className="button-row">
          <Button
            onClick={() => {
              setMode("personal");
              window.location.href = "/login";
            }}
          >
            Start my journey <ArrowRight size={16} />
          </Button>
          <Link href="/" className="btn secondary">
            Try the sample workspace
          </Link>
        </div>
        <span className="small-note">
          You don’t need a perfect plan. Just a little curiosity.
        </span>
        <div className="welcome-path">
          {[
            {
              icon: Compass,
              title: "Discover your direction",
              text: "Understand your interests and explore what could fit.",
            },
            {
              icon: BookOpen,
              title: "Learn with intention",
              text: "Build the foundations that matter for your goals.",
            },
            {
              icon: Blocks,
              title: "Turn skills into proof",
              text: "Create practical projects and tell your real story.",
            },
            {
              icon: Target,
              title: "Step into opportunity",
              text: "Prepare thoughtfully for your next chapter.",
            },
          ].map((p, i) => (
            <div key={p.title}>
              <span className="welcome-step">0{i + 1}</span>
              <p.icon size={27} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="welcome-bottom">
          <h2>
            Not just a chatbot.
            <br />
            Your connected career workspace.
          </h2>
          <Link href="/" className="text-link">
            See how it comes together <ArrowRight size={16} />
          </Link>
        </div>
      </main>
      <footer>CareerOS · Made for your next chapter.</footer>
    </div>
  );
}
export function Login() {
  const { setMode, user } = useCareer();
  return (
    <div className="login-page">
      <Link href="/welcome">
        <Logo />
      </Link>
      <Card className="login-card">
        <span className="icon-box mint">
          <Compass size={30} />
        </span>
        <Tag color="mint">YOUR NEXT CHAPTER STARTS HERE</Tag>
        <h1>A home for your potential.</h1>
        <p>
          One account for your profile, learning, projects and career progress.
        </p>
        <Button
          onClick={() => {
            setMode("personal");
            if (user) window.location.href = "/onboarding";
            else startLogin();
          }}
        >
          Continue with Manus <ArrowRight size={16} />
        </Button>
        <p className="small-note">
          New here? The same secure flow creates your account. No separate
          CareerOS password is stored.
        </p>
        <div className="login-divider">
          <span />
          or explore first
          <span />
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setMode("demo");
            window.location.href = "/";
          }}
        >
          Try the sample workspace
        </Button>
        <p className="login-security">
          <ShieldCheck size={15} />
          Secure sign-in. Your data stays in your account.
        </p>
      </Card>
      <Link href="/welcome" className="text-link">
        Back to CareerOS
      </Link>
    </div>
  );
}
export function Onboarding() {
  const { state, update } = useCareer();
  const [step, setStep] = useState(0),
    [name, setName] = useState(state.profile.name),
    [email, setEmail] = useState(state.profile.email),
    [goal, setGoal] = useState(state.profile.goal),
    [year, setYear] = useState(state.profile.year),
    [hours, setHours] = useState(state.profile.hours);
  const [, navigate] = useLocation();
  const finish = () => {
    const next = {
      ...state,
      onboarded: true,
      profile: {
        ...state.profile,
        name: name.trim(),
        email: email.trim(),
        goal,
        year,
        hours,
      },
    };
    next.tasks = generateRoadmap(next);
    update(() => next, "Created a personal career roadmap", "onboarding");
    toast.success("Your workspace is ready. Make it your own.");
    navigate("/");
  };
  return (
    <div className="onboarding-wrap">
      <PageHeading
        eyebrow={`A LITTLE ABOUT YOU · STEP ${step + 1} OF 3`}
        title={
          [
            "Your journey starts with you.",
            "Choose a direction. Not a destination.",
            "Make progress fit your life.",
          ][step]
        }
        description={
          [
            "Let’s make this a space that feels like yours.",
            "You can explore and change your mind anytime.",
            "A realistic rhythm is better than an impossible plan.",
          ][step]
        }
      />
      <div className="onboarding-progress">
        {[0, 1, 2].map(n => (
          <i className={n <= step ? "active" : ""} key={n} />
        ))}
      </div>
      <Card>
        {step === 0 ? (
          <div className="form-grid">
            <label className="field">
              Your name
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                maxLength={120}
                placeholder="What should we call you?"
              />
            </label>
            <label className="field">
              Email
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@university.edu"
              />
            </label>
            <label className="field">
              Academic year
              <select value={year} onChange={e => setYear(e.target.value)}>
                {[
                  "1st year",
                  "2nd year",
                  "3rd year",
                  "Final year",
                  "Graduate",
                ].map(y => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
          </div>
        ) : step === 1 ? (
          <>
            <div className="onboarding-roles">
              {roles.map(r => (
                <button
                  className={`onboarding-role ${goal === r.title ? "selected" : ""}`}
                  key={r.title}
                  onClick={() => setGoal(r.title)}
                >
                  <Target size={20} />
                  <div>
                    <strong>{r.title}</strong>
                    <small>{r.category}</small>
                  </div>
                  {goal === r.title && <Check size={18} />}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              onClick={() => {
                update(
                  s => ({
                    ...s,
                    onboarded: true,
                    profile: {
                      ...s.profile,
                      name,
                      email,
                      year,
                      goal: "Exploring my options",
                    },
                  }),
                  "Started exploring career directions",
                  "onboarding"
                );
                navigate("/discover");
              }}
            >
              I’m not sure yet — help me explore <ArrowRight size={15} />
            </Button>
          </>
        ) : (
          <div className="stack">
            <label className="field">
              How much time can you set aside each week?
              <select
                value={hours}
                onChange={e => setHours(Number(e.target.value))}
              >
                {[2, 5, 8, 10, 15].map(h => (
                  <option key={h} value={h}>
                    {h} hours a week
                  </option>
                ))}
              </select>
            </label>
            <div className="info-box">
              <Sparkles size={20} />
              <h3>A plan that grows with you.</h3>
              <p>
                We’ll start with your foundations, then connect learning to
                projects, your identity and interview practice. Miss a day?
                Recover your plan without losing progress.
              </p>
            </div>
          </div>
        )}
        <div className="onboarding-buttons">
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep(s => s - 1)}>
              Back
            </Button>
          )}
          <Button
            onClick={() => {
              if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                toast.error("Add your name and a valid email address.");
                return;
              }
              if (step < 2) setStep(s => s + 1);
              else finish();
            }}
          >
            {step === 2 ? "Create my roadmap" : "Continue"}
            <ArrowRight size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
}
