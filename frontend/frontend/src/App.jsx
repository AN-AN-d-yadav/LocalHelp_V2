import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RequesterDashboard from "./pages/RequesterDashboard";
import HelperDashboard from "./pages/HelperDashboard";
import CreateTask from "./pages/CreateTask";
import AvailableTasks from "./pages/AvailableTasks";
import MyTasks from "./pages/MyTasks";
import HelperMyTasks from "./pages/HelperMyTasks";
import TaskDetails from "./pages/TaskDetails";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import Chat from "./pages/Chat";
import Reviews from "./pages/Reviews";
import HelpSupport from "./pages/HelpSupport";
import TaskProgress from "./pages/TaskProgress";
import VerifyOTP from "./pages/VerifyOTP";
import Payment from "./pages/Payment";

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
        <Route path="/available-tasks" element={<AvailableTasks />} />
        <Route path="/my-tasks" element={<MyTasks />} />
        <Route path="/helper/my-tasks" element={<HelperMyTasks />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/help" element={<HelpSupport />} />
        <Route path="/tasks/:id/progress" element={<TaskProgress />} />
        <Route path="/verify-otp/:id" element={<VerifyOTP />} />
        <Route path="/payment/:id" element={<Payment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

