import { describe, expect, it } from "vitest";
import {
  emptyState,
  generateRoadmap,
  nextActions,
  readiness,
  recoverRoadmap,
  roleFor,
  skillGaps,
  todayISO,
} from "./career";

describe("CareerOS deterministic career engines", () => {
  it("bounds the seven weighted readiness dimensions from zero to one hundred", () => {
    const state = emptyState();
    const empty = readiness(state);
    expect(empty.total).toBeGreaterThanOrEqual(0);
    expect(empty.total).toBeLessThanOrEqual(100);
    expect(empty.categories).toHaveLength(7);
    expect(
      empty.categories.reduce((n, category) => n + category.weight, 0)
    ).toBe(100);
    expect(
      empty.categories.every(
        category => category.score >= 0 && category.score <= 100
      )
    ).toBe(true);

    state.profile.goal = "Full Stack Developer";
    for (const [skill, target] of Object.entries(roleFor(state).skills))
      state.profile.skills[skill] = target;
    state.quizResults = { aptitude: 100, communication: 100 };
    state.projects = [
      {
        id: "sample",
        title: "Sample",
        github: "",
        notes: "",
        milestones: [true, true, true, true, true, true, true, true],
      },
    ];
    state.profile.certificates = ["A", "B", "C", "D"];
    state.resume =
      "A factual resume draft, sufficiently long for the stated heuristic.".repeat(
        3
      );
    state.interviewAnswers = Object.fromEntries(
      Array.from({ length: 4 }, (_, i) => [
        `technical-${i}`,
        "A specific, reflective practice response that is longer than fifty characters.",
      ])
    );
    const complete = readiness(state);
    expect(complete.total).toBe(97);
    expect(
      complete.categories.find(category => category.name === "Resume")?.score
    ).toBe(80);
    expect(complete.categories.map(category => category.name)).toEqual([
      "Technical skills",
      "Aptitude",
      "Communication",
      "Projects",
      "Certifications",
      "Resume",
      "Interview readiness",
    ]);
  });

  it("keeps assignment reflections separate from interview readiness", () => {
    const state = emptyState();
    state.interviewAnswers = {
      "assignment-python":
        "I completed a detailed lesson reflection, but this is not an interview response.".repeat(
          3
        ),
    };
    expect(
      readiness(state).categories.find(
        category => category.name === "Interview readiness"
      )?.score
    ).toBe(0);
    state.interviewAnswers["technical-1"] =
      "I explained my approach, tested it with examples and described what I learned from the result.";
    expect(
      readiness(state).categories.find(
        category => category.name === "Interview readiness"
      )?.score
    ).toBe(25);
  });

  it("represents an undecided goal explicitly without silently assigning role-specific skill gaps", () => {
    const state = emptyState();
    expect(state.profile.goal).toBe("Exploring my options");
    expect(roleFor(state).title).toBe("Exploring my options");
    expect(skillGaps(state)).toEqual([]);
    expect(readiness(state).categories[0].score).toBe(0);
    expect(generateRoadmap(state)[0]).toMatchObject({
      kind: "Discovery",
    });
    expect(generateRoadmap(state)[0].title).toContain("Explore career paths");
  });

  it("prioritizes the largest role-specific skill gap in the roadmap", () => {
    const state = emptyState();
    state.profile.goal = "Data Analyst";
    const gaps = skillGaps(state);
    expect(gaps[0].name).toBe("SQL");
    const plan = generateRoadmap(state);
    expect(plan[0].title).toBe("Learn SQL fundamentals");
    expect(plan.some(task => task.kind === "Project")).toBe(true);
    expect(plan.some(task => task.kind === "Opportunity")).toBe(true);
  });

  it("preserves completed tasks when recovering overdue tasks and keeps next actions chronological", () => {
    const state = emptyState();
    state.tasks = [
      {
        id: "done",
        title: "Completed",
        kind: "Learning",
        minutes: 20,
        due: "2020-01-01",
        done: true,
        week: 1,
      },
      {
        id: "late-1",
        title: "Late one",
        kind: "Learning",
        minutes: 20,
        due: "2020-01-02",
        done: false,
        week: 1,
      },
      {
        id: "late-2",
        title: "Late two",
        kind: "Project",
        minutes: 20,
        due: "2020-01-03",
        done: false,
        week: 1,
      },
      {
        id: "soon",
        title: "Due soon",
        kind: "Identity",
        minutes: 20,
        due: "2999-01-01",
        done: false,
        week: 2,
      },
    ];
    const recovered = recoverRoadmap(state.tasks);
    expect(recovered[0]).toEqual(state.tasks[0]);
    expect(recovered[1].due).toBe(todayISO());
    expect(recovered[2].due > recovered[1].due).toBe(true);
    expect(recovered[3]).toEqual(state.tasks[3]);
    expect(
      nextActions({ ...state, tasks: recovered }).map(task => task.id)
    ).toEqual(["late-1", "late-2", "soon"]);
  });
});
