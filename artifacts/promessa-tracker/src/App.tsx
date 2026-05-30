import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useTheme } from "@/hooks/use-theme";
import NotFound from "@/pages/not-found";

import Home from "./pages/home";
import PoliticianProfile from "./pages/politician-profile";
import PromiseDetail from "./pages/promise-detail";
import Compare from "./pages/compare";
import MyPoliticians from "./pages/my-politicians";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/politicos/:id" component={PoliticianProfile} />
      <Route path="/politicos/:id/promessas/:promiseId" component={PromiseDetail} />
      <Route path="/comparar" component={Compare} /> 
      <Route path="/meus-politicos" component={MyPoliticians} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
