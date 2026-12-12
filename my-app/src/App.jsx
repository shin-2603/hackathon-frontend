import HealthCheck from "./pages/HealthCheck";
import { Routes, Route } from "react-router";
import Home1_Layout from "./components/Home1_Layout";
import Home from "./pages/Home";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home1_Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="/HealthCheck" element={<HealthCheck />} />
    </Routes>
  );
}

export default App;
