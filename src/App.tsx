import { Routes, Route } from "react-router-dom";
import "./index.css";
import TeacherListPage from "./pages/admin/TeacherListPage";
import TeacherCreatePage from "./pages/admin/TeacherCreatePage";
import ApplicationListPage from "./pages/admin/ApplicationListPage";
import HomePage from "./pages/user/HomePage";
import ApplicationReasonPage from "./pages/user/ApplicationReasonPage";
import ApplicationTeacherPage from "./pages/user/ApplicationTeacherPage";
import LoginPage from "./pages/user/LoginPage";
import OtherDatePage from "./pages/user/OtherdatePage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/apply/reason" element={<ApplicationReasonPage />} />
        <Route path="/apply/teacher" element={<ApplicationTeacherPage />} />
        <Route path="/apply/other-date" element={<OtherDatePage />} />
        <Route path="/admin/teachers" element={<TeacherListPage />} />
        <Route path="/admin/teachers/new" element={<TeacherCreatePage />} />
        <Route path="/admin/apply" element={<ApplicationListPage />} />
      </Route>
    </Routes>
  );
}

export default App;
