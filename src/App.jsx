import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import NoteDetail from "./pages/note_detail";
import NoteForm from "./pages/note_form";
import ProtectedRoute from "./components/ProtectedRoute";
import NotesList from "./pages/note_list";
import GuestRoute from "./components/GuestRoute";
import LoginPage from "./pages/login";
import NoteDetailPage from "./pages/note_detail";
import NoteFormPage from "./pages/note_form";
import NoteListPage from "./pages/note_list";
import RegisterPage from "./pages/register";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
      
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <GuestRoute>
                <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
                <RegisterPage />
            </GuestRoute>
          }
        />
        <Route
          path="/notes"
          element={
            <ProtectedRoute>
                <NoteListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/new"
          element={
            <ProtectedRoute>
                <NoteFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/:id"
          element={
            <ProtectedRoute>
                <NoteDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/:id/edit"
          element={
            <ProtectedRoute>
                <NoteFormPage edit />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

