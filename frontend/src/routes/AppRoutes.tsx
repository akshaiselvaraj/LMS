import { Routes, Route } from "react-router-dom";
import { Navbar } from "../components/Navbar";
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

export function AppRoutes() {
  return (
    <div className="min-h-screen">
      <Navbar />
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

        <Route path="*" element={
          <main className="mx-auto max-w-6xl px-4 py-20 text-center">
            <p className="eyebrow text-vermilion">404</p>
            <h1 className="mt-2 font-display text-3xl font-bold">This page isn't on the board</h1>
          </main>
        } />
      </Routes>
    </div>
  );
}
