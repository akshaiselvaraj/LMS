import { Routes, Route } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Catalog } from "../pages/Catalog";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { CourseDetail } from "../pages/CourseDetail";
import { LessonViewer } from "../pages/LessonViewer";
import { MyLearning } from "../pages/MyLearning";
import { InstructorDashboard } from "../pages/InstructorDashboard";
import { CourseEditor } from "../pages/CourseEditor";
import { AdminUsers } from "../pages/AdminUsers";
import { ProtectedRoute } from "./ProtectedRoute";
import { ScrollToTop } from "./ScrollToTop";
import { usePageTitle } from "../hooks/usePageTitle";

function NotFound() {
  usePageTitle("Page not found");
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-center">
      <p className="eyebrow !text-vermilion">404</p>
      <h1 className="mt-3 font-display text-fluid-3xl font-extrabold tracking-tight text-ink">This page isn't on the board</h1>
      <p className="mt-3 text-muted">The lesson you're looking for may have moved or never existed.</p>
    </main>
  );
}

export function AppRoutes() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses/:id" element={<CourseDetail />} />

          <Route element={<ProtectedRoute roles={["STUDENT"]} />}>
            <Route path="/my-learning" element={<MyLearning />} />
            <Route path="/courses/:courseId/lessons/:lessonId" element={<LessonViewer />} />
          </Route>

          <Route element={<ProtectedRoute roles={["INSTRUCTOR", "ADMIN"]} />}>
            <Route path="/teach" element={<InstructorDashboard />} />
            <Route path="/teach/courses/:id" element={<CourseEditor />} />
          </Route>

          <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
