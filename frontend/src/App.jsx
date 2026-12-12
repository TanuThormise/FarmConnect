import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import FarmerDashboard from "./pages/FarmerDashboard.jsx";
import WorkerDashboard from "./pages/WorkerDashboard.jsx";
import EditWorkerProfile from "./components/editWorkerProfile.jsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/FarmerDashboard" element={<FarmerDashboard />} />
        <Route path="/WorkerDashboard" element={<WorkerDashboard />} />
        <Route path="/edit-worker-profile" element={<EditWorkerProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
