import { useState } from "react";
import { Link } from "wouter";
import {
  Search,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  ShieldCheck,
  Globe2,
  CalendarDays,
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";
import { opportunities } from "@shared/catalog";
import { useCareer } from "@/contexts/CareerContext";
import {
  PageHeading,
  Card,
  Button,
  Tag,
  Modal,
  ExternalLink,
  Empty,
} from "@/components/career/UI";
export default function Opportunities() {
  const { state, update } = useCareer();
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All programs"),
    [guide, setGuide] = useState<string | null>(null);
  const filtered = opportunities.filter(
    o =>
      (filter !== "Saved" || state.savedOpportunities.includes(o.id)) &&
      `${o.title} ${o.organization} ${o.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase())
  );
  const chosen = opportunities.find(o => o.id === guide);
  return (
    <>
      <PageHeading
        eyebrow="POSSIBILITY STARTS HERE"
        title="Your next chapter is out there."
        description="Find genuine student pathways. Prepare thoughtfully. Apply with confidence."
      />
      <div className="source-notice">
        <ShieldCheck size={22} />
        <div>
          <strong>Official sources. No invented opportunities.</strong>
          <p>
            A curated directory, not a live vacancy feed. Availability,
            eligibility and deadlines must be checked on each official listing.
            Sources reviewed December 3, 2026.
          </p>
        </div>
      </div>
      <div className="filter-bar">
        <div className="filter-tabs">
          {["All programs", "Internships", "Saved"].map(t => (
            <button
              className={`filter-tab ${filter === t ? "active" : ""}`}
              key={t}
              onClick={() => setFilter(t)}
            >
              {t}
              {t === "Saved" && ` (${state.savedOpportunities.length})`}
            </button>
          ))}
        </div>
        <label className="search-field compact">
          <Search size={16} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search programs or organizations"
          />
        </label>
      </div>
      <div className="opportunity-grid">
        {filtered.map(o => (
          <Card className="opportunity-card" key={o.id}>
            <div className="opportunity-top">
              <span className={`company-logo ${o.id}`}>
                {o.id === "google" ? (
                  "G"
                ) : (
                  <span className="microsoft-squares">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </span>
              <button
                className={`icon-btn save-button ${state.savedOpportunities.includes(o.id) ? "is-saved" : ""}`}
                aria-label={`${state.savedOpportunities.includes(o.id) ? "Unsave" : "Save"} ${o.organization}`}
                onClick={() =>
                  update(
                    s => ({
                      ...s,
                      savedOpportunities: s.savedOpportunities.includes(o.id)
                        ? s.savedOpportunities.filter(id => id !== o.id)
                        : [...s.savedOpportunities, o.id],
                    }),
                    `Updated saved ${o.organization} program`,
                    "opportunity"
                  )
                }
              >
                {state.savedOpportunities.includes(o.id) ? (
                  <BookmarkCheck size={20} />
                ) : (
                  <Bookmark size={20} />
                )}
              </button>
            </div>
            <div className="tag-list">
              <Tag color="mint">Official program portal</Tag>
              <Tag>{o.type}</Tag>
            </div>
            <h2>{o.title}</h2>
            <p>{o.description}</p>
            <div className="opportunity-detail">
              <Globe2 size={15} />
              <span>{o.eligibility}</span>
            </div>
            <div className="opportunity-detail">
              <CalendarDays size={15} />
              <span>{o.deadline}</span>
            </div>
            <div className="opportunity-footer">
              <ExternalLink href={o.url}>Visit official portal</ExternalLink>
              <button className="text-link" onClick={() => setGuide(o.id)}>
                Application guide <ArrowRight size={14} />
              </button>
            </div>
          </Card>
        ))}
      </div>
      {!filtered.length && (
        <Empty
          title="No matching programs"
          description="There are only two verified internship portals in this release. Try another search or save a program."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery("");
                setFilter("All programs");
              }}
            >
              Clear filters
            </Button>
          }
        />
      )}
      <div className="bottom-banner">
        <span className="icon-box mint">
          <BriefcaseBusiness size={23} />
        </span>
        <div>
          <h3>A strong application starts before you apply.</h3>
          <p>
            Practice your story, review your resume, and research the company.
          </p>
        </div>
        <Link href="/prepare" className="text-link">
          Prepare my application <ArrowRight size={16} />
        </Link>
      </div>
      <p className="small-note">
        Workshops, scholarships, hackathons and competitions are not yet curated
        here. CareerOS never substitutes fabricated listings.
      </p>
      <Modal
        open={!!guide}
        onClose={() => setGuide(null)}
        title={`Prepare for ${chosen?.organization || "an opportunity"}`}
        description="Use the official job listing as the source of truth."
      >
        <ol className="numbered-steps">
          <li>
            Open the official portal and find a currently available role in your
            preferred location.
          </li>
          <li>
            Read the degree, graduation date, work authorization and technical
            requirements. Do not assume eligibility.
          </li>
          <li>
            Record the listing’s real deadline, job ID and application URL in
            your own tracker.
          </li>
          <li>
            Tailor your resume with relevant skills and projects you can
            truthfully explain.
          </li>
          <li>
            Research the team and prepare questions about their work. Practice
            technical and behavioral interviews.
          </li>
          <li>
            Submit only through the official application process. Never pay a
            recruiter for a promised internship.
          </li>
        </ol>
        <Link href="/identity" onClick={() => setGuide(null)} className="btn">
          Prepare a factual resume <ArrowRight size={15} />
        </Link>
      </Modal>
    </>
  );
}
