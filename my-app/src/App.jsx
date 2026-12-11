import HealthCheck from "./pages/HealthCheck";
import { Routes, Route } from "react-router";
import Home_Layout from "./components/Home_Layout";
import Home from "./pages/Home";
export default function App() {
  return (
    <Routes>
      <Route element={<Home_Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="/HealthCheck" element={<HealthCheck />} />
    </Routes>
  );
}
