import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RequesterDashboard from "./pages/RequesterDashboard";
import HelperDashboard from "./pages/HelperDashboard";
import CreateTask from "./pages/CreateTask";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/requester/dashboard" element={<RequesterDashboard />} />
        <Route path="/helper/dashboard" element={<HelperDashboard />} />
        <Route path="/tasks/create" element={<CreateTask />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;