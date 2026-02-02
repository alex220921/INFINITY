import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import WhatWeDo from "./pages/WhatWeDo";
import History from "./pages/History";
import Areas from "./pages/Areas";
import Technologies from "./pages/Technologies";
import News from "./pages/News";
import Employee from "./pages/Employee";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path="/what-we-do" component={WhatWeDo} />
      <Route path="/history" component={History} />
      <Route path="/areas" component={Areas} />
      <Route path="/technologies" component={Technologies} />
      <Route path="/news" component={News} />
      <Route path="/employee" component={Employee} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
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
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
