import HealthCheck from "./pages/HealthCheck";
import { Routes, Route } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route path="/HealthCheck" element={<HealthCheck />} />
      <Route path="" />
    </Routes>
  );
}
