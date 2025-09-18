import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import "./App.css"
import UserManagement from "./components/dashboard/UserManagement";
import DashboardManagement from "./components/dashboard/DashboardManagement";
import ProjectManagement from "./components/dashboard/ProjectManagement";
import Roles from "./components/dashboard/Roles";
import ReportManagement from "./components/dashboard/ReportManagement";
import TeamMemberManagement from "./components/dashboard/TeamMemberManagement";
import Notification from "./components/dashboard/Notification";
import Banner from "./components/pages/home/Banner";
import Profile from "./components/pages/Profile";
import Calender from "./components/dashboard/Calender";

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardManagement />} />
          <Route path="user" element={<UserManagement />} />
          <Route path="profile" element={<Profile />} />
          <Route path="calender" element={<Calender />} />
          <Route path="project" element={<ProjectManagement />} />
          <Route path="my-project" element={<ProjectManagement />} />
          <Route path="roles" element={<Roles />} />
          <Route path="reports" element={<ReportManagement />} />
          <Route path="team-members" element={<TeamMemberManagement />} />
          <Route path="notifications" element={<Notification />} />
        </Route>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
