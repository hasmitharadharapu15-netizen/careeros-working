export type CareerProfile = {
  name: string;
  email: string;
  year: string;
  degree: string;
  goal: string;
  bio: string;
  github: string;
  linkedin: string;
  hours: number;
  skills: Record<string, number>;
  certificates: string[];
};
export type CareerTask = {
  id: string;
  title: string;
  kind: string;
  minutes: number;
  due: string;
  done: boolean;
  week: number;
  lessonId?: string;
};
export type StudentProject = {
  id: string;
  title: string;
  github: string;
  notes: string;
  milestones: boolean[];
};
export type ChatMessage = { role: "user" | "assistant"; content: string };
export type Activity = { date: string; label: string; kind: string };
export type CareerState = {
  profile: CareerProfile;
  onboarded: boolean;
  tasks: CareerTask[];
  completedLessons: string[];
  quizResults: Record<string, number>;
  projects: StudentProject[];
  savedOpportunities: string[];
  resume: string;
  chat: ChatMessage[];
  assessment: number[];
  history: Activity[];
  interviewAnswers: Record<string, string>;
};
export type RoleDefinition = {
  title: string;
  category: string;
  description: string;
  skills: Record<string, number>;
  why: Record<string, string>;
  firstStep: string;
};
export const roles: RoleDefinition[] = [
  {
    title: "Full Stack Developer",
    category: "Build digital experiences",
    description:
      "Turn an idea into an accessible interface, a reliable API and a well-designed database.",
    skills: {
      HTML: 80,
      CSS: 75,
      JavaScript: 80,
      React: 70,
      SQL: 65,
      Git: 65,
      DSA: 60,
      Communication: 65,
    },
    why: {
      JavaScript: "Powers interactions and server-side application logic.",
      React: "Helps organize complex interfaces into reusable components.",
      SQL: "Lets you safely store and retrieve application data.",
      DSA: "Builds problem-solving habits for interviews and efficient software.",
    },
    firstStep: "Build a small accessible page before adding JavaScript.",
  },
  {
    title: "Data Analyst",
    category: "Find the story in data",
    description:
      "Use data cleaning, SQL and clear communication to answer useful business questions.",
    skills: { Python: 75, SQL: 80, Statistics: 70, Communication: 75, Git: 50 },
    why: {
      SQL: "Most business data is queried from relational databases.",
      Python: "Automates cleaning and repeatable analysis.",
      Statistics:
        "Helps distinguish meaningful patterns from random variation.",
    },
    firstStep: "Explore a small CSV and write three questions it can answer.",
  },
  {
    title: "AI / ML Engineer",
    category: "Create intelligent systems",
    description:
      "Prepare data, train models, evaluate results and deploy responsible machine-learning systems.",
    skills: {
      Python: 85,
      Statistics: 80,
      ML: 80,
      SQL: 60,
      Git: 70,
      DSA: 65,
      Communication: 65,
    },
    why: {
      ML: "Model selection and evaluation are the core of the role.",
      Statistics: "Prevents misleading conclusions and data leakage.",
      Python: "Connects data preparation, training and inference.",
    },
    firstStep:
      "Learn Python and train a baseline before trying complex neural networks.",
  },
  {
    title: "Cybersecurity Analyst",
    category: "Protect what matters",
    description:
      "Understand systems, assess risks and help teams protect information with permission.",
    skills: {
      Networks: 80,
      Linux: 70,
      Python: 60,
      Security: 80,
      Communication: 75,
      Git: 50,
    },
    why: {
      Networks: "Explains how systems communicate and where attacks may enter.",
      Security: "Helps choose defenses based on risk, not fear.",
    },
    firstStep: "Learn networking fundamentals in a legal practice lab.",
  },
  {
    title: "Cloud Engineer",
    category: "Make systems reliable",
    description:
      "Deploy and monitor applications with secure infrastructure and repeatable automation.",
    skills: {
      Cloud: 80,
      Linux: 75,
      Networks: 70,
      Python: 60,
      Git: 75,
      Communication: 65,
    },
    why: {
      Cloud: "Connects compute, storage, identity and cost decisions.",
      Git: "Enables reviewed and repeatable infrastructure changes.",
    },
    firstStep: "Deploy a static site and document its architecture and costs.",
  },
];
export const todayISO = () => new Date().toISOString().slice(0, 10);
export function emptyState(name = "", email = ""): CareerState {
  return {
    profile: {
      name,
      email,
      year: "2nd year",
      degree: "B.Tech · Computer Science",
      goal: "Exploring my options",
      bio: "",
      github: "",
      linkedin: "",
      hours: 5,
      skills: {},
      certificates: [],
    },
    onboarded: false,
    tasks: [],
    completedLessons: [],
    quizResults: {},
    projects: [],
    savedOpportunities: [],
    resume: "",
    chat: [],
    assessment: [],
    history: [],
    interviewAnswers: {},
  };
}
export function demoState(): CareerState {
  const s = emptyState("Alex Morgan", "alex@example.com");
  s.onboarded = true;
  s.profile.goal = "Full Stack Developer";
  s.profile.skills = {
    HTML: 75,
    CSS: 65,
    JavaScript: 45,
    React: 25,
    SQL: 35,
    Git: 55,
    DSA: 30,
    Communication: 55,
  };
  s.profile.bio =
    "A curious second-year student turning ideas into thoughtful digital experiences.";
  s.tasks = generateRoadmap(s);
  s.tasks[2].done = true;
  s.completedLessons = ["html"];
  s.quizResults = { html: 80 };
  s.projects = [
    {
      id: "campus",
      title: "Campus Resource Exchange",
      github: "",
      notes: "",
      milestones: [true, false, false, false],
    },
  ];
  return s;
}
export function roleFor(state: CareerState) {
  return (
    roles.find(r => r.title === state.profile.goal) || {
      title: "Exploring my options",
      category: "Discover your direction",
      description: "Try a few foundations and explore what interests you.",
      skills: {} as Record<string, number>,
      why: {} as Record<string, string>,
      firstStep: "Take the interests exercise and explore career paths.",
    }
  );
}
export function skillGaps(state: CareerState) {
  const role = roleFor(state);
  return Object.entries(role.skills)
    .map(([name, target]) => ({
      name,
      target,
      current: state.profile.skills[name] || 0,
      gap: Math.max(0, target - (state.profile.skills[name] || 0)),
      why:
        role.why[name] ||
        `${name} supports practical work and collaboration in a ${role.title.toLowerCase()} role.`,
    }))
    .sort((a, b) => b.gap - a.gap);
}
export function readiness(state: CareerState) {
  const needs = roleFor(state).skills;
  const skills =
    Object.keys(needs).length === 0
      ? 0
      : Math.round(
          (Object.entries(needs).reduce(
            (n, [k, v]) => n + Math.min(1, (state.profile.skills[k] || 0) / v),
            0
          ) /
            Object.keys(needs).length) *
            100
        );
  const quiz = Object.values(state.quizResults);
  const categories = [
    { name: "Technical skills", score: skills, weight: 25 },
    { name: "Aptitude", score: state.quizResults.aptitude || 0, weight: 10 },
    {
      name: "Communication",
      score: state.quizResults.communication || 0,
      weight: 10,
    },
    {
      name: "Projects",
      score: Math.min(
        100,
        state.projects.reduce(
          (n, p) => n + p.milestones.filter(Boolean).length,
          0
        ) * 12.5
      ),
      weight: 20,
    },
    {
      name: "Certifications",
      score: Math.min(100, state.profile.certificates.length * 25),
      weight: 5,
    },
    {
      name: "Resume",
      score: state.resume.trim().length > 80 ? 80 : 0,
      weight: 15,
    },
    {
      name: "Interview readiness",
      score: Math.min(
        100,
        Object.entries(state.interviewAnswers).filter(
          ([key, answer]) =>
            !key.startsWith("assignment-") && answer.trim().length > 50
        ).length * 25
      ),
      weight: 15,
    },
  ];
  return {
    total: Math.round(
      categories.reduce((n, c) => n + (c.score * c.weight) / 100, 0)
    ),
    categories,
    assessed: quiz.length,
    completed: state.tasks.filter(t => t.done).length,
  };
}
export function generateRoadmap(state: CareerState): CareerTask[] {
  if (!roles.some(role => role.title === state.profile.goal)) {
    const today = todayISO();
    return [
      {
        id: `explore-${Date.now()}`,
        title: "Explore career paths and take the interests exercise",
        kind: "Discovery",
        minutes: 20,
        due: today,
        done: false,
        week: 1,
      },
    ];
  }
  const gaps = skillGaps(state).slice(0, 4);
  const lessonMap: Record<string, string> = {
    HTML: "html",
    CSS: "css",
    JavaScript: "javascript",
    React: "web",
    SQL: "sql",
    Git: "git",
    DSA: "dsa",
    Python: "python",
    Statistics: "ml",
    ML: "ml",
    Networks: "networks",
    Linux: "os",
    Security: "cybersecurity",
    Cloud: "cloud",
    Communication: "communication",
  };
  const base: Omit<CareerTask, "id" | "due" | "done" | "week">[] = gaps.map(
    g => ({
      title: `Learn ${g.name} fundamentals`,
      kind: "Learning",
      minutes: 25,
      lessonId: lessonMap[g.name] || "python",
    })
  );
  base.push(
    {
      title: "Define your first project problem",
      kind: "Project",
      minutes: 30,
    },
    {
      title: "Practice your introduction with the STAR framework",
      kind: "Interview",
      minutes: 15,
    },
    {
      title: "Create a factual first resume draft",
      kind: "Identity",
      minutes: 20,
    },
    {
      title: "Research one internship on an official portal",
      kind: "Opportunity",
      minutes: 15,
    }
  );
  const perDay = Math.max(1, Math.floor(state.profile.hours / 3));
  return base.map((t, i) => {
    const d = new Date();
    d.setDate(d.getDate() + Math.floor(i / perDay));
    return {
      ...t,
      id: `plan-${Date.now()}-${i}`,
      due: d.toISOString().slice(0, 10),
      done: false,
      week: Math.floor(i / 4) + 1,
    };
  });
}
export function recoverRoadmap(tasks: CareerTask[]): CareerTask[] {
  let offset = 0;
  const today = todayISO();
  return tasks.map(t => {
    if (t.done || t.due >= today) return t;
    const d = new Date();
    d.setDate(d.getDate() + offset++);
    return { ...t, due: d.toISOString().slice(0, 10) };
  });
}
export function nextActions(state: CareerState) {
  return [...state.tasks]
    .filter(t => !t.done)
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 3);
}
export function recordActivity(
  state: CareerState,
  label: string,
  kind: string
): CareerState {
  return {
    ...state,
    history: [
      { date: new Date().toISOString(), label, kind },
      ...state.history,
    ].slice(0, 200),
  };
}
export function streakDays(state: CareerState) {
  const dates = new Set(state.history.map(h => h.date.slice(0, 10)));
  let streak = 0;
  const d = new Date();
  if (!dates.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (dates.has(d.toISOString().slice(0, 10))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
