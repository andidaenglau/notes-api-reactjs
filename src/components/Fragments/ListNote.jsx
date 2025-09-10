import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNotes, deleteNote } from "../../services/notes.service";
import { me } from "../../services/auth.service";
import Swal from "sweetalert2";
import { PencilSquareIcon, TrashIcon, PlusIcon } from "@heroicons/react/24/solid";

// Functional Component biasa (function declaration)
function ListNote() {
  const [notes, setNotes] = useState([]);
  const [user, setUser] = useState(null);

  // Ambil data user login dari API /api/auth/me
  async function fetchUser() {
    try {
      const res = await me();
      setUser(res.data);
    } catch (err) {
      console.error("Gagal mengambil data user:", err);
      setUser(null);
    }
  }

  // Ambil notes dan filter hanya milik user login
  async function fetchNotes() {
    try {
      const res = await getNotes();
      const allNotes = res.data.data || res.data || [];
      if (user?.id) {
        const myNotes = allNotes.filter((note) => note.user_id === user.id);
        setNotes(myNotes);
      } else {
        setNotes([]);
      }
    } catch (err) {
      console.error("Gagal mengambil notes:", err);
      setNotes([]);
    }
  }

  // Handle delete pakai SweetAlert2
  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await deleteNote(id);
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Your note has been deleted.",
          timer: 2000,
          showConfirmButton: false,
        });
        fetchNotes();
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Failed to delete note!",
        });
      }
    }
  }

  // Load user dan notes
  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (user?.id) fetchNotes();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 pt-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-800">📒 My Notes</h2>
          <Link
            to="/notes/new"
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-indigo-500 transform hover:scale-105 transition"
          >
            <PlusIcon className="w-5 h-5" />
            Add Note
          </Link>
        </div>

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-md border">
            <p className="text-gray-500 text-lg">
              Belum ada catatan. Yuk buat catatan baru ✨
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {notes.map((note) => {
              const createdAt = note.created_at
                ? new Date(note.created_at).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  }) +
                  ", " +
                  new Date(note.created_at).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "";

              return (
                <div
                  key={note.id}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Judul */}
                    <Link
                      to={`/notes/${note.id}`}
                      className="block text-xl font-semibold text-gray-800 mb-3 hover:text-indigo-600 transition"
                    >
                      {note.title || "Untitled"}
                    </Link>

                    {/* Isi singkat */}
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {note.content || "Tidak ada isi..."}
                    </p>

                    {/* Penulis & Tanggal */}
                    <p className="mt-3 text-xs text-gray-500">
                      ✍️ {user?.name || "Anda"} {createdAt ? "· " + createdAt : ""}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-2 mt-5">
                    <Link
                      to={`/notes/${note.id}/edit`}
                      className="p-2 rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition"
                      title="Edit"
                    >
                      <PencilSquareIcon className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
                      title="Delete"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ListNote;
