import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import DrugInfo from "./pages/DrugInfo";
import DrugScanner from "./pages/DrugScanner";
import Prescriptions from "./pages/Prescriptions";
import Reminders from "./pages/Reminders";
import Pharmacies from "./pages/Pharmacies";
import SafetyAlerts from "./pages/SafetyAlerts";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/drug-info" element={<DrugInfo />} />
        <Route path="/scanner" element={<DrugScanner />} />
        <Route path="/prescriptions" element={<Prescriptions />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/pharmacies" element={<Pharmacies />} />
        <Route path="/safety" element={<SafetyAlerts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
