import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { RoadmapProvider } from "./context/RoadmapContext";
import Navbar from "./components/Navbar";
import ChatWidget from "./components/ChatWidget";
import RouteMeta from "./components/RouteMeta";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import PathPicker from "./pages/onboarding/PathPicker";
import ProfileForm from "./pages/onboarding/ProfileForm";
import RoadmapView from "./pages/RoadmapView";
import TopicDetail from "./pages/TopicDetail";
import CourseList from "./pages/courses/CourseList";
import CourseDetail from "./pages/courses/CourseDetail";
import PurchasedCourses from "./pages/courses/PurchasedCourses";
import Profile from "./pages/Profile";
import AdminSignin from "./pages/admin/AdminSignin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CourseForm from "./pages/admin/CourseForm";

export default function App() {
  return (
    <AuthProvider>
      <RoadmapProvider>
        <RouteMeta />
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signin" element={<Auth />} />

          <Route
            path="/onboarding/path"
            element={
              <ProtectedRoute requireRole="user">
                <PathPicker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/onboarding/profile"
            element={
              <ProtectedRoute requireRole="user">
                <ProfileForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmap"
            element={
              <ProtectedRoute requireRole="user">
                <RoadmapView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmap/topic/:topicId"
            element={
              <ProtectedRoute requireRole="user">
                <TopicDetail />
              </ProtectedRoute>
            }
          />

          <Route path="/courses" element={<CourseList />} />
          <Route path="/courses/:courseId" element={<CourseDetail />} />
          <Route
            path="/purchases"
            element={
              <ProtectedRoute requireRole="user">
                <PurchasedCourses />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="/admin/signin" element={<AdminSignin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/course/new"
            element={
              <ProtectedRoute requireRole="admin">
                <CourseForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/course/:courseId/edit"
            element={
              <ProtectedRoute requireRole="admin">
                <CourseForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={<p className="px-6 py-10 text-center text-sm text-gray-500">Page not found.</p>}
          />
        </Routes>
        <ChatWidget />
      </RoadmapProvider>
    </AuthProvider>
  );
}
