import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";
import Home from "./pages/Home";

const NotFound = lazy(() => import("@/pages/NotFound"));
const NewsFeed = lazy(() => import("@/pages/NewsFeed"));
const NewsDetail = lazy(() => import("@/pages/NewsDetail"));
const PaymentStacks = lazy(() => import("@/pages/PaymentStacks"));
const Remesas = lazy(() => import("@/pages/Remesas"));
const HowToGuides = lazy(() => import("@/pages/HowToGuides"));
const Diccionario = lazy(() => import("@/pages/Diccionario"));
const LatamFintechDashboard = lazy(() => import("@/pages/LatamFintechDashboard"));
const IntroduccionesB2B = lazy(() => import("@/pages/IntroduccionesB2B"));
const Matcher = lazy(() => import("@/pages/Matcher"));
const HardwarePOSRadar = lazy(() => import("@/pages/HardwarePOSRadar"));
const PaymentCopilot = lazy(() =>
  import("./components/PaymentCopilot").then((m) => ({ default: m.PaymentCopilot }))
);

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F3F4] text-[#0000EE] font-mono text-xs font-bold">
      Cargando vista OnlyPayments...
    </div>
  );
}

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/matcher"} component={Matcher} />
        <Route path={"/ecosistema"} component={LatamFintechDashboard} />
        <Route path={"/insights"} component={NewsFeed} />
        <Route path={"/rankings"} component={PaymentStacks} />
        <Route path={"/consultoria"} component={IntroduccionesB2B} />
        <Route path={"/news"} component={NewsFeed} />
        <Route path={"/news/:id"} component={NewsDetail} />
        <Route path={"/stacks"} component={PaymentStacks} />
        <Route path={"/hardware-pos"} component={HardwarePOSRadar} />
        <Route path={"/smartpos"} component={HardwarePOSRadar} />
        <Route path={"/terminales"} component={HardwarePOSRadar} />
        <Route path={"/remesas"} component={Remesas} />
        <Route path={"/guides"} component={HowToGuides} />
        <Route path={"/diccionario"}>
          <Diccionario />
        </Route>
        <Route path={"/latam-dashboard"} component={LatamFintechDashboard} />
        <Route path={"/b2b-intros"} component={IntroduccionesB2B} />
        <Route path={"/embed/diccionario"}>
          <Diccionario isEmbed />
        </Route>
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <SmoothScrollProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
            <Suspense fallback={null}>
              <PaymentCopilot />
            </Suspense>
          </TooltipProvider>
        </SmoothScrollProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
