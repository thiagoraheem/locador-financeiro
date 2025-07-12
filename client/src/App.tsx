import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import Extratos from "@/pages/extratos";
import Relatorios from "@/pages/relatorios";
import TransacoesPendentes from "@/pages/transacoes-pendentes";
import LancamentosDiarios from "@/pages/lancamentos-diarios";
import PlanoContas from "@/pages/plano-contas";
import CentrosCusto from "@/pages/centros-custo";
import NotFound from "@/pages/not-found";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

function Router() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
      />
      <div className="flex-1 flex flex-col lg:ml-0">
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden overflow-y-auto">
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/extratos" component={Extratos} />
            <Route path="/relatorios" component={Relatorios} />
            <Route path="/transacoes-pendentes" component={TransacoesPendentes} />
            <Route path="/lancamentos-diarios" component={LancamentosDiarios} />
            <Route path="/plano-contas" component={PlanoContas} />
            <Route path="/centros-custo" component={CentrosCusto} />
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
