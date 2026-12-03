import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { emptyState } from "../shared/career";
import { lessons } from "../shared/catalog";
import type { TrpcContext } from "./_core/context";
import { careerRouter } from "./careerRouter";
import { getCareerProfileState, saveCareerProfileState } from "./db";

vi.mock("./db", () => ({
  getCareerProfileState: vi.fn(),
  saveCareerProfileState: vi.fn(),
}));

type User = NonNullable<TrpcContext["user"]>;

function contextFor(
  id: number,
  name = `Student ${id}`,
  email = `student${id}@example.test`
): TrpcContext {
  const user: User = {
    id,
    openId: `manus-${id}`,
    name,
    email,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

const response = (payload: unknown, status = 200) =>
  new Response(JSON.stringify(payload), { status });

beforeEach(() => {
  vi.mocked(getCareerProfileState).mockReset().mockResolvedValue(undefined);
  vi.mocked(saveCareerProfileState).mockReset().mockResolvedValue(undefined);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("career router", () => {
  it("requires the real authenticated user for load, save, and chat", async () => {
    const caller = careerRouter.createCaller({
      user: null,
      req: { protocol: "https", headers: {} } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    });

    await expect(caller.load()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(
      caller.save({ ownerId: 1, state: emptyState() })
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(
      caller.quiz({ lessonId: "python", answers: [0, 1] })
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(
      caller.chat({ message: "Help me choose a next step." })
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("returns an identity-seeded empty state when the authenticated owner has no row", async () => {
    const caller = careerRouter.createCaller(
      contextFor(14, "Riya", "riya@example.test")
    );
    await expect(caller.load()).resolves.toEqual(
      emptyState("Riya", "riya@example.test")
    );
    expect(getCareerProfileState).toHaveBeenCalledWith(14);
  });

  it("rejects invalid URLs, malformed state, oversized chat and excessive history", async () => {
    const caller = careerRouter.createCaller(contextFor(15));
    const invalidState = emptyState();
    invalidState.profile.github = "javascript:alert(1)";
    await expect(
      caller.save({ ownerId: 15, state: invalidState })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(
      caller.save({
        ownerId: 15,
        state: { ...emptyState(), unexpectedUserId: 999 },
      } as never)
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(
      caller.chat({ message: `${" ".repeat(4000)}x` })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(
      caller.chat({
        message: "hello",
        history: Array.from({ length: 21 }, () => ({
          role: "user" as const,
          content: "old",
        })),
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(saveCareerProfileState).not.toHaveBeenCalled();
  });

  it("reads and writes only the authenticated user's row", async () => {
    const rows = new Map<number, string>();
    vi.mocked(getCareerProfileState).mockImplementation(async userId =>
      rows.get(userId)
    );
    vi.mocked(saveCareerProfileState).mockImplementation(
      async (userId, state) => {
        rows.set(userId, state);
      }
    );

    const state1 = emptyState("One", "one@example.test");
    state1.profile.goal = "Data Analyst";
    const state2 = emptyState("Two", "two@example.test");
    state2.profile.goal = "Cloud Engineer";

    await careerRouter
      .createCaller(contextFor(21))
      .save({ ownerId: 21, state: state1 });
    await careerRouter
      .createCaller(contextFor(22))
      .save({ ownerId: 22, state: state2 });

    expect(await careerRouter.createCaller(contextFor(21)).load()).toEqual(
      state1
    );
    expect(await careerRouter.createCaller(contextFor(22)).load()).toEqual(
      state2
    );
    expect(saveCareerProfileState).toHaveBeenNthCalledWith(
      1,
      21,
      JSON.stringify(state1)
    );
    expect(saveCareerProfileState).toHaveBeenNthCalledWith(
      2,
      22,
      JSON.stringify(state2)
    );
  });

  it("rejects a stale authenticated owner id before reading or saving state", async () => {
    const caller = careerRouter.createCaller(contextFor(25));
    await expect(caller.load({ ownerId: 24 })).rejects.toMatchObject({
      code: "CONFLICT",
    });
    await expect(
      caller.save({ ownerId: 24, state: emptyState() })
    ).rejects.toMatchObject({ code: "CONFLICT" });
    expect(getCareerProfileState).not.toHaveBeenCalled();
    expect(saveCareerProfileState).not.toHaveBeenCalled();
  });

  it("does not accept client-edited quiz scores through whole-state saves", async () => {
    const rows = new Map<number, string>();
    vi.mocked(getCareerProfileState).mockImplementation(async userId =>
      rows.get(userId)
    );
    vi.mocked(saveCareerProfileState).mockImplementation(
      async (userId, state) => {
        rows.set(userId, state);
      }
    );
    const caller = careerRouter.createCaller(contextFor(26));
    const tampered = emptyState();
    tampered.quizResults.python = 100;
    await caller.save({ ownerId: 26, state: tampered });
    expect(JSON.parse(rows.get(26)!).quizResults).toEqual({});
    const python = lessons.find(lesson => lesson.id === "python")!;
    await caller.quiz({
      lessonId: "python",
      answers: python.quiz.map(question => question.answer),
    });
    expect(JSON.parse(rows.get(26)!).quizResults.python).toBe(100);
    const forgedAgain = await careerRouter.createCaller(contextFor(26)).load();
    forgedAgain.quizResults.python = 0;
    await caller.save({ ownerId: 26, state: forgedAgain });
    expect(JSON.parse(rows.get(26)!).quizResults.python).toBe(100);
  });

  it("scores against the server catalog and persists the result only for the authenticated owner", async () => {
    const rows = new Map<number, string>();
    vi.mocked(getCareerProfileState).mockImplementation(async userId =>
      rows.get(userId)
    );
    vi.mocked(saveCareerProfileState).mockImplementation(
      async (userId, state) => {
        rows.set(userId, state);
      }
    );
    const python = lessons.find(lesson => lesson.id === "python");
    expect(python).toBeDefined();
    const answers = [
      python!.quiz[0].answer,
      (python!.quiz[1].answer + 1) % python!.quiz[1].options.length,
    ];

    await expect(
      careerRouter
        .createCaller(contextFor(23))
        .quiz({ lessonId: "python", answers })
    ).resolves.toEqual({ score: 50, correct: 1, total: 2 });
    expect(JSON.parse(rows.get(23)!).quizResults.python).toBe(50);
    expect(saveCareerProfileState).toHaveBeenCalledWith(23, expect.any(String));
    await expect(
      careerRouter.createCaller(contextFor(24)).load()
    ).resolves.toMatchObject({ quizResults: {} });
    await expect(
      careerRouter
        .createCaller(contextFor(23))
        .quiz({ lessonId: "not-a-real-lesson", answers })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(
      careerRouter
        .createCaller(contextFor(23))
        .quiz({ lessonId: "python", answers: [99, 1] })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("exposes only public model/configuration metadata", async () => {
    vi.stubEnv("MANUS_API_URL", "https://api.example.test");
    vi.stubEnv("MANUS_API_KEY", "do-not-disclose-this-secret");
    const status = await careerRouter.createCaller(contextFor(30)).status();
    expect(status).toEqual({
      aiProvider: "Gemini",
      model: "gemini-3.5-flash-lite",
      configured: true,
    });
    expect(JSON.stringify(status)).not.toContain("do-not-disclose-this-secret");
  });

  it("uses saved progress for a real Gemini chat request and returns a bounded safe error on upstream failure", async () => {
    vi.stubEnv("MANUS_API_URL", "https://api.example.test");
    vi.stubEnv("MANUS_API_KEY", "test-server-secret");
    const state = emptyState("Saved Student", "saved@example.test");
    state.completedLessons = ["python"];
    vi.mocked(getCareerProfileState).mockResolvedValue(JSON.stringify(state));
    const request = vi
      .fn()
      .mockResolvedValue(
        response({ error: { message: "upstream secret detail" } }, 503)
      );
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout");
    vi.stubGlobal("fetch", request);

    await expect(
      careerRouter
        .createCaller(contextFor(31))
        .chat({ message: "What should I study next?" })
    ).rejects.toMatchObject({
      code: "SERVICE_UNAVAILABLE",
      message: expect.not.stringContaining("upstream secret detail"),
    });
    const [url, init] = request.mock.calls[0] as [string, RequestInit];
    const body = JSON.parse(String(init.body));
    expect(url).toBe("https://api.example.test/v1/chat/completions");
    expect(init.headers).toMatchObject({
      authorization: "Bearer test-server-secret",
    });
    expect(init.signal).toBeDefined();
    expect(timeoutSpy).toHaveBeenCalledWith(40_000);
    expect(body).toMatchObject({
      model: "gemini-3.5-flash-lite",
      max_tokens: 1400,
    });
    expect(body.messages[0].content).toContain('"completedLessons":["python"]');
  });

  it("rejects empty completions with a generic service error", async () => {
    vi.stubEnv("MANUS_API_URL", "https://api.example.test");
    vi.stubEnv("MANUS_API_KEY", "test-server-secret");
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          response({ choices: [{ message: { content: "  " } }] })
        )
    );
    await expect(
      careerRouter.createCaller(contextFor(32)).chat({ message: "Say hello" })
    ).rejects.toMatchObject({
      code: "SERVICE_UNAVAILABLE",
      message:
        "The AI mentor is temporarily unavailable. Please try again shortly.",
    });
  });

  it("limits authenticated chat to ten requests per minute per in-memory server instance", async () => {
    vi.stubEnv("MANUS_API_URL", "https://api.example.test");
    vi.stubEnv("MANUS_API_KEY", "test-server-secret");
    const request = vi.fn().mockImplementation(() =>
      Promise.resolve(
        response({
          choices: [
            {
              message: {
                content: "A small next step is to review one lesson.",
              },
            },
          ],
        })
      )
    );
    vi.stubGlobal("fetch", request);
    const caller = careerRouter.createCaller(contextFor(33));

    for (let index = 0; index < 10; index += 1) {
      await expect(
        caller.chat({ message: `Question ${index}` })
      ).resolves.toMatchObject({
        text: "A small next step is to review one lesson.",
        provider: "Gemini",
        model: "gemini-3.5-flash-lite",
      });
    }
    await expect(caller.chat({ message: "One more" })).rejects.toMatchObject({
      code: "TOO_MANY_REQUESTS",
    });
    expect(request).toHaveBeenCalledTimes(10);
  });
});
