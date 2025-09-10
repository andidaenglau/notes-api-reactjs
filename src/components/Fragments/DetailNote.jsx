import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getNote } from "../../services/notes.service";

function DetailNote() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getNote(id)
      .then((res) => {
        setNote(res.data.data || res.data);
        setError("");
      })
      .catch((err) => {
        console.error("Failed to fetch note:", err);
        setError("Failed to load note.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  if (error)
    return (
      <p className="text-center mt-10 text-red-500 font-semibold">{error}</p>
    );
  if (!note)
    return <p className="text-center mt-10 text-gray-500">Note not found.</p>;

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
    <div className="min-h-screen pt-28 px-4 bg-gradient-to-br from-indigo-50 via-white to-indigo-50">
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4 tracking-tight">
          {note.title}
        </h2>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-gray-500 text-sm mb-6">
          <span>✍️ {note.user?.name || "Unknown"}</span>
          <span>{createdAt}</span>
        </div>

        {/* Content */}
        <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">
          {note.content}
        </p>

        {/* Edit Button */}
        <div className="flex justify-end">
          <Link
            to={`/notes/${note.id}/edit`}
            className="bg-yellow-400 text-blue-900 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition transform hover:-translate-y-1"
          >
            Edit Note
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DetailNote;
