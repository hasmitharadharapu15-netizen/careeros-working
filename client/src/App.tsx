import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CareerProvider } from "./contexts/CareerContext";
import Shell from "./components/career/Shell";
import { Loading } from "./components/career/UI";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
const Discover = lazy(() => import("./pages/Discover"));
const Roadmap = lazy(() => import("./pages/Roadmap"));
const Learn = lazy(() => import("./pages/Learn"));
const Lesson = lazy(() =>
  import("./pages/Learn").then(m => ({ default: m.LessonPage }))
);
const Build = lazy(() => import("./pages/Build"));
const Opportunities = lazy(() => import("./pages/Opportunities"));
const Identity = lazy(() => import("./pages/Identity"));
const Preparation = lazy(() => import("./pages/Preparation"));
const Mentor = lazy(() => import("./pages/Mentor"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Welcome = lazy(() => import("./pages/Welcome"));
const Login = lazy(() =>
  import("./pages/Welcome").then(m => ({ default: m.Login }))
);
const Onboarding = lazy(() =>
  import("./pages/Welcome").then(m => ({ default: m.Onboarding }))
);
const Settings = lazy(() => import("./pages/Settings"));
function WorkspaceRouter() {
  return (
    <Shell>
      <Suspense fallback={<Loading />}>
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/discover" component={Discover} />
          <Route path="/roadmap" component={Roadmap} />
          <Route path="/learn" component={Learn} />
          <Route path="/learn/:id" component={Lesson} />
          <Route path="/build" component={Build} />
          <Route path="/opportunities" component={Opportunities} />
          <Route path="/identity" component={Identity} />
          <Route path="/prepare" component={Preparation} />
          <Route path="/mentor" component={Mentor} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/onboarding" component={Onboarding} />
          <Route path="/settings" component={Settings} />
          <Route path="/profile" component={Identity} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Shell>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <CareerProvider>
            <Toaster position="bottom-right" />
            <Suspense fallback={<Loading />}>
              <Switch>
                <Route path="/welcome" component={Welcome} />
                <Route path="/login" component={Login} />
                <Route path="/register" component={Login} />
                <Route component={WorkspaceRouter} />
              </Switch>
            </Suspense>
          </CareerProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
