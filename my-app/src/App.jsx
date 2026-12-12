import HealthCheck from "./pages/HealthCheck";
import { Routes, Route } from "react-router";
import Home1_Layout from "./components/Home1_Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
function App() {
  return (
    <Routes>
      <Route element={<Home1_Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/HealthCheck" element={<HealthCheck />} />
    </Routes>
  );
}

export default App;
