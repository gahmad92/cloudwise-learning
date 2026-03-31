import { Router, Route } from "@solidjs/router";
import { AdminLayout } from "./components/layout/AdminLayout";
import { AdminDashboard } from "./pages/AdminDashboard";
import { StudentsHubPage } from "./pages/StudentsHubPage";
import { StudentsListPage } from "./pages/StudentsListPage";
import { StudentFormPage } from "./pages/StudentFormPage";
import { EmployeesPage } from "./pages/EmployeesPage";
import { AttendancePage } from "./pages/AttendancePage";
import { CalendarPage } from "./pages/CalendarPage";
import { ClassesPage } from "./pages/ClassesPage";
import { SubjectsPage } from "./pages/SubjectsPage";
import { ExamsPage } from "./pages/ExamsPage";
import { TestsPage } from "./pages/TestsPage";
import { AnnouncementsPage } from "./pages/AnnouncementsPage";

export default function App() {
  return (
    <Router root={AdminLayout}>
      <Route path="/" component={AdminDashboard} />
      <Route path="/students" component={StudentsHubPage} />
      <Route path="/students/list" component={StudentsListPage} />
      <Route path="/students/add" component={StudentFormPage} />
      <Route path="/students/edit/:id" component={StudentFormPage} />
      <Route path="/employees" component={EmployeesPage} />
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/classes" component={ClassesPage} />
      <Route path="/subjects" component={SubjectsPage} />
      <Route path="/exams" component={ExamsPage} />
      <Route path="/tests" component={TestsPage} />
      <Route path="/announcements" component={AnnouncementsPage} />
    </Router>
  );
}
