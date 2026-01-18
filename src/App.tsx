import { Route, Router, Switch } from "wouter";
import LandingPage from "./pages/LandingPage";
import OwnerLogin from "./pages/owner/OwnerLogin";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import PlanManagement from "./pages/owner/PlanManagement";
import UserManagement from "./pages/owner/UserManagement";
import GymSettings from "./pages/owner/GymSettings";
import PaymentsSubscriptions from "./pages/owner/PaymentsSubscriptions";
import UserFlowDiagram from "./pages/UserFlowDiagram";

function App() {
  return (
  <Router base="/">
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/flow" component={UserFlowDiagram} />
      <Route path="/owner/login" component={OwnerLogin} />
      <Route path="/owner/dashboard" component={OwnerDashboard} />
      <Route path="/owner/plans" component={PlanManagement} />
      <Route path="/owner/users" component={UserManagement} />
      <Route path="/owner/settings" component={GymSettings} />
      <Route path="/owner/payments" component={PaymentsSubscriptions} />
      <Route>Sorry, this page doesn't exist.</Route>
    </Switch>
  </Router>
  );
}

export default App;
