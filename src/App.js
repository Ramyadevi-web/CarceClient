import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
    return (_jsxs(_Fragment, { children: [_jsx(Navbar, {}), _jsxs(Switch, { children: [_jsx(Route, { path: "/", component: AboutUs }), _jsx(Route, { path: "/mission-vision", component: MissionVision }), _jsx(Route, { path: "/objectives", component: Objectives }), _jsx(Route, { path: "/team", component: Team }), _jsx(Route, { path: "/gallery", component: Gallery }), _jsx(Route, { component: NotFound })] })] }));
}
function App() {
    return (_jsx(QueryClientProvider, { client: queryClient, children: _jsxs(TooltipProvider, { children: [_jsx("div", { className: "min-h-screen flex flex-col", children: _jsx(Router, {}) }), _jsx(Toaster, {})] }) }));
}
export default App;
