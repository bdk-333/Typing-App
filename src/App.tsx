import { Navigate, Route, Router } from "@solidjs/router";
import { useSettings } from "./lib/settings";
import { HomePage } from "./pages/Home";
import { OrientationPage } from "./pages/Orientation";
import { ForcePushPage } from "./pages/ForcePush";
import { CodePage } from "./pages/Code";
import { SettingsPage } from "./pages/Settings";
import { HistoryPage } from "./pages/History";

function RedirectToHome() {
  return <Navigate href="/" />;
}

function AppShell() {
  useSettings();
  return (
    <>
      <Route path="/" component={HomePage} />
      <Route path="/type" component={RedirectToHome} />
      <Route path="/orientation" component={OrientationPage} />
      <Route path="/force-push" component={ForcePushPage} />
      <Route path="/code" component={CodePage} />
      <Route path="/settings" component={SettingsPage} />
      <Route path="/history" component={HistoryPage} />
    </>
  );
}

export function App() {
  return (
    <Router root={(props) => <div class="app-root">{props.children}</div>}>
      <AppShell />
    </Router>
  );
}
