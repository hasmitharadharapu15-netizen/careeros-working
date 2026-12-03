import { useState } from "react";
import { Link } from "wouter";
import {
  Download,
  ShieldCheck,
  Database,
  ArrowRight,
  RefreshCw,
  UserRound,
  Sparkles,
} from "lucide-react";
import { useCareer } from "@/contexts/CareerContext";
import { PageHeading, Card, Button, Tag, Modal } from "@/components/career/UI";
import { toast } from "sonner";
export default function Settings() {
  const { state, mode, setMode, saveStatus, resetDemo } = useCareer();
  const [confirm, setConfirm] = useState(false);
  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "careeros-my-progress.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Your workspace data has been exported.");
  };
  return (
    <>
      <PageHeading
        eyebrow="MAKE THIS SPACE YOURS"
        title="Your profile. Your preferences."
        description="Keep your context current, understand your data, and make CareerOS work for you."
      />
      <div className="two-col">
        <Card>
          <span className="icon-box mint">
            <UserRound size={23} />
          </span>
          <h2 style={{ marginTop: 17 }}>A profile that grows with you.</h2>
          <p style={{ fontSize: 12, lineHeight: 2, margin: "13px 0 22px" }}>
            Your academics, skills, projects, certificates and career direction
            connect every part of your workspace.
          </p>
          <Tag color="mint">
            {state.profile.name || "Your profile"} · {state.profile.year}
          </Tag>
          <div className="button-row">
            <Link href="/identity?tab=profile" className="btn secondary">
              Edit connected profile <ArrowRight size={15} />
            </Link>
          </div>
        </Card>
        <Card>
          <span className="icon-box blue">
            <Database size={23} />
          </span>
          <h2 style={{ marginTop: 17 }}>A clear view of your data.</h2>
          <p style={{ fontSize: 12, lineHeight: 2, margin: "13px 0 17px" }}>
            {mode === "demo"
              ? "This is a browser-local sample workspace. Changes stay on this device and are not your authenticated account."
              : "Your personal workspace is stored in the managed MySQL database under your authenticated user ID."}
          </p>
          <Tag>{saveStatus}</Tag>
          <div className="button-row">
            <Button variant="secondary" onClick={exportData}>
              <Download size={15} />
              Export my data
            </Button>
          </div>
        </Card>
      </div>
      <Card>
        <span className="icon-box mint">
          <ShieldCheck size={24} />
        </span>
        <h2 style={{ marginTop: 17 }}>Honest by design.</h2>
        <div className="two-col" style={{ marginTop: 20, marginBottom: 0 }}>
          <div>
            <h3>AI and your context</h3>
            <p style={{ fontSize: 12, lineHeight: 2, marginTop: 10 }}>
              When you ask the Gemini mentor, your saved career profile,
              progress and recent conversation provide context. Do not share
              sensitive personal information. AI can make mistakes.
            </p>
          </div>
          <div>
            <h3>Evidence and self-reported progress</h3>
            <p style={{ fontSize: 12, lineHeight: 2, marginTop: 10 }}>
              Readiness is a transparent heuristic. Skills, certificates and
              project milestones are self-reported; quiz scores are assessed
              against foundational question answers. Neither guarantees
              employment.
            </p>
          </div>
        </div>
        <div className="button-row">
          <Button
            variant="secondary"
            onClick={() => {
              setMode(mode === "demo" ? "personal" : "demo");
              toast.info(
                mode === "demo"
                  ? "Connecting to your personal account."
                  : "Switched to sample workspace."
              );
            }}
          >
            {mode === "demo"
              ? "Open my personal workspace"
              : "Switch to sample workspace"}
            <ArrowRight size={15} />
          </Button>
        </div>
      </Card>
      {mode === "demo" && (
        <Card className="settings-danger">
          <h3>Start the sample over.</h3>
          <p>
            This removes changes to the sample on this browser only. It does not
            affect a personal account.
          </p>
          <Button variant="secondary" onClick={() => setConfirm(true)}>
            <RefreshCw size={15} />
            Reset sample workspace
          </Button>
        </Card>
      )}
      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Reset the sample workspace?"
        description="Your local sample edits, practice results and saved programs will be replaced with the original sample. Personal account data is not affected."
      >
        <div className="button-row">
          <Button variant="secondary" onClick={() => setConfirm(false)}>
            Keep my sample
          </Button>
          <Button
            onClick={() => {
              resetDemo();
              setConfirm(false);
            }}
          >
            Reset sample
          </Button>
        </div>
      </Modal>
    </>
  );
}
