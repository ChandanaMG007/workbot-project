import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Meetings from "./pages/meetings";
import Tasks from "./pages/tasks";
import Announcements from "./pages/announcements";
import Profile from "./pages/profile";
import Chatbot from "./pages/chatbot";





function App() {
  return (
    <Router>
      <Routes>
        {/* AUTH */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD PAGES */}
        <Route path="/announcements" element={<Announcements />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/meetings" element={<Meetings />} />
        <Route path="/tasks" element={<Tasks />} />
       
        <Route path="/profile" element={<Profile />} />
        <Route path="/chatbot" element={<Chatbot />} />
      </Routes>
    </Router>
  );
}

export default App;
