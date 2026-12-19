import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PageMetadata } from "@/components/PageMetadata";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { FormatProvider } from "./lib/formats";
import type { PiconFormat } from "./lib/cms";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndSales from "./pages/TermsAndSales";
import NotFound from "./pages/NotFound";
import TiragePhoto from "./pages/TiragePhoto";
import TarifsPhoto from "./pages/TarifsPhoto";
import ApplicationPhoto from "./pages/ApplicationPhoto";

function PageRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tirage-photo-togo" component={TiragePhoto} />
      <Route path="/tarifs-formats-photo" component={TarifsPhoto} />
      <Route
        path="/application-impression-photo"
        component={ApplicationPhoto}
      />
      <Route path="/politique-de-confidentialite" component={PrivacyPolicy} />
      <Route path="/cgu-cgv" component={TermsAndSales} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App({
  initialFormats,
}: {
  initialFormats?: PiconFormat[];
}) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <FormatProvider initialFormats={initialFormats}>
          <TooltipProvider>
            <PageMetadata />
            <Toaster />
            <PageRouter />
          </TooltipProvider>
        </FormatProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
