import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "./components/ui/toaster";
import { TooltipProvider } from "./components/ui/tooltip";
import { Navbar } from "./components/Navbar";
import AboutUs from "./pages/AboutUs";
import MissionVision from "./pages/MissionVision";
import Objectives from "./pages/Objectives";
import Team from "./pages/Team";
import Gallery from "./pages/Gallery";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={AboutUs} />
        <Route path="/mission-vision" component={MissionVision} />
        <Route path="/objectives" component={Objectives} />
        <Route path="/team" component={Team} />
        <Route path="/gallery" component={Gallery} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
