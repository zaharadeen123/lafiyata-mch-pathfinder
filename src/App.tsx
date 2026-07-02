import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Anc from "./pages/Anc";
import Delivery from "./pages/Delivery";
import Postnatal from "./pages/Postnatal";
import ChildHealth from "./pages/ChildHealth";
import Referrals from "./pages/Referrals";
import HomeVisits from "./pages/HomeVisits";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/anc" element={<Anc />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/postnatal" element={<Postnatal />} />
          <Route path="/child-health" element={<ChildHealth />} />
          <Route path="/referrals" element={<Referrals />} />
          <Route path="/home-visits" element={<HomeVisits />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
