import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  demoState,
  emptyState,
  recordActivity,
  type CareerState,
} from "@shared/career";
import { toast } from "sonner";
const DEMO_KEY = "careeros-sample-v1";
function readDemo() {
  try {
    const s = JSON.parse(localStorage.getItem(DEMO_KEY) || "null");
    if (s?.profile && Array.isArray(s.tasks) && Array.isArray(s.history))
      return s as CareerState;
  } catch {}
  return demoState();
}
type ContextValue = {
  state: CareerState;
  update: (
    fn: (s: CareerState) => CareerState,
    activity?: string,
    kind?: string
  ) => void;
  mode: "demo" | "personal";
  setMode: (m: "demo" | "personal") => void;
  loading: boolean;
  saveStatus: string;
  user: ReturnType<typeof useAuth>["user"];
  resetDemo: () => void;
  retrySave: () => void;
  logout: () => Promise<void>;
};
const CareerContext = createContext<ContextValue | null>(null);
export function CareerProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const utils = trpc.useUtils();
  const ownerId = auth.user?.id ?? null;
  const [mode, setModeValue] = useState<"demo" | "personal">(() =>
    localStorage.getItem("careeros-mode") === "personal" ? "personal" : "demo"
  );
  const [state, setState] = useState<CareerState>(readDemo);
  const [loadedOwner, setLoadedOwner] = useState<number | null>(null);
  const [saveStatus, setSaveStatus] = useState("Saved on this device");
  const [dirty, setDirty] = useState(0);
  const queue = useRef(Promise.resolve());
  const generation = useRef(0);
  const ownerRef = useRef(ownerId);
  ownerRef.current = ownerId;
  const loadedRef = useRef(loadedOwner);
  loadedRef.current = loadedOwner;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const load = trpc.career.load.useQuery(
    { ownerId: ownerId ?? 0 },
    {
      enabled: mode === "personal" && ownerId !== null,
      retry: false,
      refetchOnWindowFocus: true,
      staleTime: 0,
    }
  );
  const save = trpc.career.save.useMutation();
  const saveRef = useRef(save.mutateAsync);
  saveRef.current = save.mutateAsync;
  const previousOwner = useRef(ownerId);
  useEffect(() => {
    if (previousOwner.current !== ownerId) {
      previousOwner.current = ownerId;
      generation.current++;
      setDirty(0);
      setLoadedOwner(null);
      if (mode === "personal") {
        setState(emptyState(auth.user?.name || "", auth.user?.email || ""));
        setSaveStatus("Connecting to your account");
      }
    }
  }, [ownerId, mode, auth.user?.name, auth.user?.email]);
  useEffect(() => {
    if (
      mode === "personal" &&
      ownerId !== null &&
      load.data &&
      loadedOwner !== ownerId
    ) {
      setState(load.data as CareerState);
      setLoadedOwner(ownerId);
      setSaveStatus("Synced to your account");
    }
  }, [load.data, mode, ownerId, loadedOwner]);
  useEffect(() => {
    if (mode === "personal" && load.error)
      setSaveStatus("Could not load your workspace");
  }, [load.error, mode]);
  useEffect(() => {
    const refresh = (e: StorageEvent) => {
      if (
        e.key === "careeros-session-event" ||
        e.key === "manus-runtime-user-info"
      ) {
        generation.current++;
        setLoadedOwner(null);
        setDirty(0);
        utils.career.load.reset();
        auth.refresh();
      }
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [auth.refresh, utils]);
  const setMode = useCallback(
    (m: "demo" | "personal") => {
      if (m === modeRef.current) return;
      generation.current++;
      setLoadedOwner(null);
      setDirty(0);
      localStorage.setItem("careeros-mode", m);
      setModeValue(m);
      if (m === "demo") {
        setState(readDemo());
        setSaveStatus("Saved on this device");
      } else {
        setState(emptyState(auth.user?.name || "", auth.user?.email || ""));
        setSaveStatus("Connecting to your account");
        utils.career.load.invalidate();
      }
    },
    [auth.user, utils]
  );
  const update = useCallback(
    (
      fn: (s: CareerState) => CareerState,
      activity?: string,
      kind = "progress"
    ) => {
      if (
        modeRef.current === "personal" &&
        (ownerRef.current === null || loadedRef.current !== ownerRef.current)
      ) {
        toast.error("Wait for your authenticated workspace to load.");
        return;
      }
      setState(s => {
        const next = fn(s);
        return activity ? recordActivity(next, activity, kind) : next;
      });
      setDirty(n => n + 1);
    },
    []
  );
  useEffect(() => {
    if (!dirty) return;
    if (mode === "demo") {
      try {
        localStorage.setItem(DEMO_KEY, JSON.stringify(state));
        setSaveStatus("Saved on this device");
      } catch {
        setSaveStatus("Device storage unavailable");
      }
      return;
    }
    if (loadedOwner !== ownerId || ownerId === null) return;
    setSaveStatus("Saving…");
    const snapshot = state;
    const epoch = generation.current;
    const expectedOwner = ownerId;
    const t = setTimeout(() => {
      queue.current = queue.current
        .catch(() => {})
        .then(async () => {
          if (
            epoch !== generation.current ||
            ownerRef.current !== expectedOwner ||
            modeRef.current !== "personal"
          )
            return;
          try {
            await saveRef.current({ ownerId: expectedOwner, state: snapshot });
            if (epoch === generation.current)
              setSaveStatus("Synced to your account");
          } catch {
            if (epoch === generation.current) {
              setSaveStatus("Not synced · retry");
              toast.error("Your changes could not be saved. Please retry.");
            }
          }
        });
    }, 650);
    return () => clearTimeout(t);
  }, [state, dirty, mode, ownerId, loadedOwner]);
  const resetDemo = () => {
    if (mode !== "demo") return;
    localStorage.removeItem(DEMO_KEY);
    setState(demoState());
    setDirty(n => n + 1);
    toast.success("Sample workspace reset");
  };
  const retrySave = () => {
    if (load.error) {
      setLoadedOwner(null);
      load.refetch();
    } else setDirty(n => n + 1);
  };
  const logout = async () => {
    generation.current++;
    setMode("demo");
    utils.career.load.reset();
    await auth.logout();
    localStorage.setItem("careeros-session-event", String(Date.now()));
  };
  return (
    <CareerContext.Provider
      value={{
        state,
        update,
        mode,
        setMode,
        loading:
          mode === "personal" &&
          (auth.loading ||
            (ownerId !== null && loadedOwner !== ownerId && !load.error)),
        saveStatus,
        user: auth.user,
        resetDemo,
        retrySave,
        logout,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
}
export function useCareer() {
  const context = useContext(CareerContext);
  if (!context) throw new Error("CareerProvider is required");
  return context;
}
