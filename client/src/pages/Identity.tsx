import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  FileText,
  Github,
  Linkedin,
  Mail,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import { useCareer } from "@/contexts/CareerContext";
import {
  Button,
  Card,
  Modal,
  PageHeading,
  Progress,
  SectionTitle,
  Tag,
} from "@/components/career/UI";
import type { CareerProfile } from "@shared/career";

type IdentityTab = "Resume studio" | "Profile" | "Online presence";
const tabs: IdentityTab[] = ["Resume studio", "Profile", "Online presence"];

function makeFactualResume(
  profile: CareerProfile,
  projects: { title: string; github: string; notes: string }[]
) {
  const sections: string[] = [];
  if (profile.name.trim()) sections.push(profile.name.trim());
  const contact = [
    profile.email.trim(),
    profile.github.trim() ? `GitHub: ${profile.github.trim()}` : "",
    profile.linkedin.trim() ? `LinkedIn: ${profile.linkedin.trim()}` : "",
  ].filter(Boolean);
  if (contact.length) sections.push(contact.join(" · "));
  sections.push("PROFILE");
  if (profile.goal.trim())
    sections.push(`Career direction: ${profile.goal.trim()}.`);
  if (profile.bio.trim()) sections.push(profile.bio.trim());
  sections.push("", "EDUCATION");
  if (profile.degree.trim()) sections.push(profile.degree.trim());
  if (profile.year.trim())
    sections.push(`Academic year: ${profile.year.trim()}`);
  sections.push("", "SKILLS");
  const skills = Object.keys(profile.skills)
    .filter(skill => profile.skills[skill] > 0)
    .sort((a, b) => a.localeCompare(b));
  if (skills.length) sections.push(skills.join(" · "));
  sections.push("", "PROJECTS");
  if (projects.length) {
    for (const project of projects) {
      if (project.title.trim()) sections.push(project.title.trim());
      if (project.notes.trim()) sections.push(project.notes.trim());
      if (project.github.trim())
        sections.push(`GitHub: ${project.github.trim()}`);
    }
  }
  sections.push("", "CERTIFICATIONS");
  if (profile.certificates.length)
    sections.push(
      ...profile.certificates
        .map(certificate => certificate.trim())
        .filter(Boolean)
    );
  return sections
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function validDomainUrl(value: string, domain: string) {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === "https:" &&
      (url.hostname === domain || url.hostname.endsWith(`.${domain}`))
    );
  } catch {
    return false;
  }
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

export default function Identity() {
  const { state, update, saveStatus } = useCareer();
  const [tab, setTab] = useState<IdentityTab>(() =>
    new URLSearchParams(window.location.search).get("tab") === "profile" ||
    window.location.pathname === "/profile"
      ? "Profile"
      : "Resume studio"
  );
  const [resumeDraft, setResumeDraft] = useState(state.resume);
  const [profileDraft, setProfileDraft] = useState<CareerProfile>(() => ({
    ...state.profile,
    skills: { ...state.profile.skills },
    certificates: [...state.profile.certificates],
  }));
  const [certificateInput, setCertificateInput] = useState("");
  const [profileError, setProfileError] = useState("");
  const [coverCompany, setCoverCompany] = useState("");
  const [coverError, setCoverError] = useState("");
  const [coverOpen, setCoverOpen] = useState(false);
  const [coverDraft, setCoverDraft] = useState("");

  useEffect(() => setResumeDraft(state.resume), [state.resume]);
  useEffect(
    () =>
      setProfileDraft({
        ...state.profile,
        skills: { ...state.profile.skills },
        certificates: [...state.profile.certificates],
      }),
    [state.profile]
  );

  const atsChecks = useMemo(() => {
    const text = resumeDraft.trim();
    const headingCount = (
      text.match(
        /(?:^|\n)\s*(?:profile|summary|objective|education|skills|projects|certifications|experience)\s*(?:\n|$)/gim
      ) || []
    ).length;
    const skillTerms = Object.keys(state.profile.skills).filter(skill =>
      new RegExp(
        `(^|[^\\w])${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^\\w]|$)`,
        "i"
      ).test(text)
    );
    return [
      {
        label: "Contact email included",
        ok: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text),
      },
      { label: "Clear section headings", ok: headingCount >= 2 },
      {
        label: "Profile skills listed",
        ok:
          skillTerms.length >=
            Math.min(3, Object.keys(state.profile.skills).length) &&
          skillTerms.length > 0,
      },
      {
        label: "GitHub link included",
        ok: /https:\/\/(?:www\.)?github\.com\/[\w.-]+/i.test(text),
      },
      { label: "Sufficient detail (350+ characters)", ok: text.length >= 350 },
    ];
  }, [resumeDraft, state.profile.skills]);
  const atsScore = Math.round(
    (atsChecks.filter(check => check.ok).length / atsChecks.length) * 100
  );

  function saveResume() {
    update(
      current => ({ ...current, resume: resumeDraft }),
      "Saved resume draft",
      "identity"
    );
  }

  function generateResume() {
    const generated = makeFactualResume(state.profile, state.projects);
    setResumeDraft(generated);
    update(
      current => ({ ...current, resume: generated }),
      "Generated factual resume draft",
      "identity"
    );
  }

  function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError("");
    if (!profileDraft.name.trim() || !profileDraft.email.trim()) {
      setProfileError("Add your name and email before saving.");
      return;
    }
    if (!validDomainUrl(profileDraft.github, "github.com")) {
      setProfileError("GitHub must be a secure https://github.com link.");
      return;
    }
    if (!validDomainUrl(profileDraft.linkedin, "linkedin.com")) {
      setProfileError("LinkedIn must be a secure https://linkedin.com link.");
      return;
    }
    const cleanProfile = {
      ...profileDraft,
      name: profileDraft.name.trim(),
      email: profileDraft.email.trim(),
      certificates: profileDraft.certificates
        .map(certificate => certificate.trim())
        .filter(Boolean),
    };
    setProfileDraft(cleanProfile);
    update(
      current => ({ ...current, profile: cleanProfile }),
      "Updated career profile",
      "identity"
    );
  }

  function addCertificate() {
    const certificate = certificateInput.trim();
    if (!certificate) return;
    setProfileDraft(current => ({
      ...current,
      certificates: [...current.certificates, certificate],
    }));
    setCertificateInput("");
  }

  function generateCoverLetter() {
    const company = coverCompany.trim();
    if (!company) {
      setCoverError("Enter a company name to create a draft.");
      return;
    }
    setCoverError("");
    const lines = [
      `Dear ${company} Hiring Team,`,
      "",
      `I am writing to express my interest in opportunities at ${company}.`,
    ];
    if (state.profile.goal.trim())
      lines.push(`My current career goal is ${state.profile.goal.trim()}.`);
    if (state.profile.degree || state.profile.year)
      lines.push(
        `I am studying ${[state.profile.degree, state.profile.year].filter(Boolean).join(" · ")}.`
      );
    if (state.profile.bio.trim()) lines.push(state.profile.bio.trim());
    if (state.projects.length) {
      const projects = state.projects
        .map(project => project.title.trim())
        .filter(Boolean);
      if (projects.length)
        lines.push(`My project work includes ${projects.join(", ")}.`);
    }
    if (Object.keys(state.profile.skills).length)
      lines.push(
        `Skills I am developing include ${Object.keys(state.profile.skills).sort().join(", ")}.`
      );
    lines.push(
      "",
      "Thank you for your time and consideration. I would welcome the opportunity to discuss how my background and goals may align with your team.",
      "",
      "Sincerely,",
      state.profile.name.trim() || "[Your name]"
    );
    setCoverDraft(lines.join("\n"));
    setCoverOpen(true);
  }

  const factsAvailable =
    state.projects.length +
    Object.keys(state.profile.skills).length +
    state.profile.certificates.length;

  return (
    <main className="stack identity-page">
      <PageHeading
        eyebrow="IDENTITY STUDIO"
        title="Make your potential visible."
        description="Shape a clear, honest story from the education, skills and project work you have today."
        action={<Tag color="mint">{saveStatus}</Tag>}
      />

      <nav className="tabs" aria-label="Identity sections">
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

      {tab === "Resume studio" && (
        <div className="stack">
          <div className="two-col">
            <Card>
              <SectionTitle
                title="Your resume draft"
                action={<Tag>{resumeDraft.length} characters</Tag>}
              />
              <p className="muted">
                Start with facts you can confidently explain. Generated text
                uses only your saved profile, projects, skills and certificates.
              </p>
              <label className="field">
                <span>Resume content</span>
                <textarea
                  aria-label="Resume content"
                  rows={20}
                  value={resumeDraft}
                  onChange={event => setResumeDraft(event.target.value)}
                  placeholder="Generate a factual starting point, then refine it in your own words."
                />
              </label>
              <div className="stack" style={{ marginTop: 16 }}>
                <div className="form-grid">
                  <Button onClick={generateResume}>
                    <Sparkles size={16} /> Generate factual resume
                  </Button>
                  <Button variant="secondary" onClick={saveResume}>
                    <FileText size={16} /> Save draft
                  </Button>
                </div>
                <div className="form-grid">
                  <Button
                    variant="secondary"
                    onClick={() => window.print()}
                    disabled={!resumeDraft.trim()}
                  >
                    <Printer size={16} /> Print / save as PDF
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      downloadText("careeros-resume.txt", resumeDraft)
                    }
                    disabled={!resumeDraft.trim()}
                  >
                    <ArrowDownToLine size={16} /> Download text
                  </Button>
                </div>
              </div>
            </Card>

            <div className="stack">
              <Card>
                <SectionTitle
                  title="ATS-readiness checks"
                  action={
                    <Tag color={atsScore === 100 ? "success" : ""}>
                      {atsScore}% heuristic
                    </Tag>
                  }
                />
                <p className="muted">
                  A simple text-based checklist, not a real ATS scan or a
                  guarantee of passing an employer’s system.
                </p>
                <Progress value={atsScore} />
                <div className="stack" style={{ marginTop: 16 }}>
                  {atsChecks.map(check => (
                    <div className="list-row" key={check.label}>
                      <span className="icon-box">
                        {check.ok ? (
                          <CheckCircle2 size={17} />
                        ) : (
                          <Circle size={17} />
                        )}
                      </span>
                      <span>{check.label}</span>
                      <Tag color={check.ok ? "success" : ""}>
                        {check.ok ? "Present" : "Review"}
                      </Tag>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <SectionTitle title="Build a cover letter" />
                <p className="muted">
                  Create an editable first draft using only facts already in
                  your profile. Review every line before sending.
                </p>
                <label className="field">
                  <span>Company name</span>
                  <input
                    value={coverCompany}
                    onChange={event => {
                      setCoverCompany(event.target.value);
                      setCoverError("");
                    }}
                    onBlur={() => coverCompany.trim() && setCoverError("")}
                    placeholder="e.g. Northstar Labs"
                  />
                </label>
                {coverError && (
                  <p className="form-error" role="alert">
                    {coverError}
                  </p>
                )}
                <Button onClick={generateCoverLetter} className="wide-action">
                  <Mail size={16} /> Create editable draft
                </Button>
              </Card>
              <Card>
                <div className="icon-box">
                  <Sparkles size={18} />
                </div>
                <h3>Small, honest improvements</h3>
                <p className="muted">
                  Use specific project details, name the tools you used, and
                  describe what you actually did. Leave out numbers or claims
                  you cannot verify.
                </p>
                <div className="muted">
                  Based on your profile: {factsAvailable} project, skill or
                  certificate entries.
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {tab === "Profile" && (
        <div className="two-col">
          <Card>
            <SectionTitle
              title="Career profile"
              action={<UserRound size={19} />}
            />
            <p className="muted">
              Your details are the source material for your career documents.
              Keep them current and specific.
            </p>
            <form className="stack" onSubmit={submitProfile}>
              <div className="form-grid">
                <label className="field">
                  <span>
                    Full name <b aria-hidden="true">*</b>
                  </span>
                  <input
                    required
                    autoComplete="name"
                    value={profileDraft.name}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="Your full name"
                  />
                </label>
                <label className="field">
                  <span>
                    Email <b aria-hidden="true">*</b>
                  </span>
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={profileDraft.email}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    placeholder="you@example.com"
                  />
                </label>
                <label className="field">
                  <span>Academic year</span>
                  <input
                    value={profileDraft.year}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        year: event.target.value,
                      }))
                    }
                    placeholder="e.g. 2nd year"
                  />
                </label>
                <label className="field">
                  <span>Degree / programme</span>
                  <input
                    value={profileDraft.degree}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        degree: event.target.value,
                      }))
                    }
                    placeholder="e.g. B.Sc. Computer Science"
                  />
                </label>
                <label className="field">
                  <span>Career goal</span>
                  <input
                    value={profileDraft.goal}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        goal: event.target.value,
                      }))
                    }
                    placeholder="e.g. Data Analyst"
                  />
                </label>
                <label className="field">
                  <span>Weekly preparation hours</span>
                  <input
                    type="number"
                    min={0}
                    max={168}
                    value={profileDraft.hours}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        hours: Number(event.target.value),
                      }))
                    }
                  />
                </label>
                <label className="field">
                  <span>GitHub profile URL</span>
                  <input
                    type="url"
                    value={profileDraft.github}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        github: event.target.value,
                      }))
                    }
                    placeholder="https://github.com/your-handle"
                  />
                </label>
                <label className="field">
                  <span>LinkedIn profile URL</span>
                  <input
                    type="url"
                    value={profileDraft.linkedin}
                    onChange={event =>
                      setProfileDraft(current => ({
                        ...current,
                        linkedin: event.target.value,
                      }))
                    }
                    placeholder="https://www.linkedin.com/in/your-profile"
                  />
                </label>
              </div>
              <label className="field">
                <span>Short bio</span>
                <textarea
                  rows={4}
                  value={profileDraft.bio}
                  onChange={event =>
                    setProfileDraft(current => ({
                      ...current,
                      bio: event.target.value,
                    }))
                  }
                  placeholder="What are you studying, exploring or building? Keep it grounded in your experience."
                />
              </label>
              {profileError && (
                <p className="form-error" role="alert">
                  {profileError}
                </p>
              )}
              <Button type="submit">
                <Check size={16} /> Save profile
              </Button>
            </form>
          </Card>

          <Card>
            <SectionTitle
              title="Certificates & courses"
              action={<Tag>{profileDraft.certificates.length} added</Tag>}
            />
            <p className="muted">
              Add credentials you have actually completed. Include the issuer or
              date in the title if that helps you distinguish them.
            </p>
            <div className="form-grid">
              <label className="field">
                <span>Certificate or course name</span>
                <input
                  value={certificateInput}
                  onChange={event => setCertificateInput(event.target.value)}
                  onKeyDown={event => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addCertificate();
                    }
                  }}
                  placeholder="e.g. Intro to SQL · Example Academy"
                />
              </label>
              <Button
                onClick={addCertificate}
                disabled={!certificateInput.trim()}
              >
                <Plus size={16} /> Add
              </Button>
            </div>
            {profileDraft.certificates.length ? (
              <div className="stack" style={{ marginTop: 18 }}>
                {profileDraft.certificates.map((certificate, index) => (
                  <div className="list-row" key={`${certificate}-${index}`}>
                    <span>{certificate}</span>
                    <Button
                      variant="secondary"
                      aria-label={`Remove ${certificate}`}
                      onClick={() =>
                        setProfileDraft(current => ({
                          ...current,
                          certificates: current.certificates.filter(
                            (_, i) => i !== index
                          ),
                        }))
                      }
                    >
                      <Trash2 size={15} />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No certificates added yet</h3>
                <p>
                  Add a completed course or certification when you are ready.
                </p>
              </div>
            )}
            <div className="info-box" style={{ marginTop: 20 }}>
              Certificate edits are saved with the profile when you select{" "}
              <strong>Save profile</strong>.
            </div>
          </Card>
        </div>
      )}

      {tab === "Online presence" && (
        <div className="stack">
          <Card>
            <SectionTitle
              title="A thoughtful online footprint"
              action={<Tag>Practical checklist</Tag>}
            />
            <p className="muted">
              A useful profile is current, specific and easy to verify. These
              checks reflect details in your workspace; they do not inspect
              external websites.
            </p>
            <div className="three-col">
              <PresenceCard
                icon={<Github size={20} />}
                title="GitHub profile"
                complete={Boolean(profileDraft.github)}
                detail={
                  profileDraft.github
                    ? "A GitHub URL is saved in your profile."
                    : "Add a GitHub profile link to make your code portfolio easier to find."
                }
                action={
                  profileDraft.github ? (
                    <a
                      className="text-link"
                      href={profileDraft.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open profile <ArrowRight size={14} />
                    </a>
                  ) : (
                    <button
                      className="text-link"
                      type="button"
                      onClick={() => setTab("Profile")}
                    >
                      Add profile link <ArrowRight size={14} />
                    </button>
                  )
                }
              />
              <PresenceCard
                icon={<Linkedin size={20} />}
                title="LinkedIn profile"
                complete={Boolean(profileDraft.linkedin)}
                detail={
                  profileDraft.linkedin
                    ? "A LinkedIn URL is saved in your profile."
                    : "Keep your education and career direction aligned with your resume."
                }
                action={
                  profileDraft.linkedin ? (
                    <a
                      className="text-link"
                      href={profileDraft.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open profile <ArrowRight size={14} />
                    </a>
                  ) : (
                    <button
                      className="text-link"
                      type="button"
                      onClick={() => setTab("Profile")}
                    >
                      Add profile link <ArrowRight size={14} />
                    </button>
                  )
                }
              />
              <PresenceCard
                icon={<FileText size={20} />}
                title="Project evidence"
                complete={state.projects.length > 0}
                detail={
                  state.projects.length
                    ? `${state.projects.length} project${state.projects.length === 1 ? "" : "s"} recorded in your workspace.`
                    : "Add a small, finished project and explain the problem it addresses."
                }
                action={
                  <a className="text-link" href="/roadmap">
                    Explore your roadmap <ArrowRight size={14} />
                  </a>
                }
              />
              <PresenceCard
                icon={<CheckCircle2 size={20} />}
                title="Clear project README"
                complete={false}
                detail="For each public repository, explain its purpose, setup steps, tools used and what you learned. Avoid sharing credentials or private data."
              />
              <PresenceCard
                icon={<UserRound size={20} />}
                title="Consistent details"
                complete={Boolean(
                  profileDraft.name && profileDraft.email && profileDraft.degree
                )}
                detail="Use the same name, programme and contact details across your resume and professional profiles."
              />
              <PresenceCard
                icon={<Sparkles size={20} />}
                title="Keep it current"
                complete={false}
                detail="Review links, project instructions and pinned work periodically. Remove claims or material you can no longer support."
              />
            </div>
          </Card>
          <Card>
            <SectionTitle title="Make one small improvement" />
            <p className="muted">
              Choose a project you can discuss comfortably. Add a concise README
              with the problem, your contribution, tools, and a truthful note
              about what you would improve next.
            </p>
            <Button variant="secondary" onClick={() => setTab("Resume studio")}>
              Return to resume studio <ArrowRight size={16} />
            </Button>
          </Card>
        </div>
      )}

      <div className="print-resume">{resumeDraft}</div>
      <Modal
        open={coverOpen}
        onClose={() => setCoverOpen(false)}
        title="Cover letter first draft"
        description="Editable text built from your saved profile. Confirm that every statement is accurate before using it."
      >
        <div className="stack">
          <label className="field">
            <span>Draft letter</span>
            <textarea
              rows={15}
              value={coverDraft}
              onChange={event => setCoverDraft(event.target.value)}
            />
          </label>
          <div className="form-grid">
            <Button
              variant="secondary"
              onClick={() =>
                downloadText("careeros-cover-letter.txt", coverDraft)
              }
            >
              <ArrowDownToLine size={16} /> Download text
            </Button>
            <Button
              onClick={() => {
                setCoverOpen(false);
                update(
                  current => ({ ...current }),
                  "Prepared a cover letter draft",
                  "identity"
                );
              }}
            >
              Done
            </Button>
          </div>
        </div>
      </Modal>
    </main>
  );
}

function PresenceCard({
  icon,
  title,
  complete,
  detail,
  action,
}: {
  icon: ReactNode;
  title: string;
  complete: boolean;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <article className="panel presence-card">
      <div className="list-row">
        <span className="icon-box">{icon}</span>
        <span>
          {complete ? (
            <CheckCircle2 size={17} aria-label="Complete" />
          ) : (
            <Circle size={17} aria-label="Not checked" />
          )}
        </span>
      </div>
      <h3>{title}</h3>
      <p className="muted">{detail}</p>
      {action && <div className="presence-action">{action}</div>}
    </article>
  );
}
