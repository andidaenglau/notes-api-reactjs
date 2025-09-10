import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createNote, getNote, updateNote } from "../../services/notes.service";
import Swal from "sweetalert2";
import InputForm from "../Elements/Input/Index";
import TextArea from "../Elements/Input/TextArea";
import Button from "../Elements/Button/Index";

function FormNote({ edit }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);

  // Handle input change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Load note data if edit mode
  useEffect(() => {
    if (edit && id) {
      setLoading(true);
      getNote(id)
        .then((res) => {
          const note = res.data.data || res.data;
          setForm({ title: note.title, content: note.content });
        })
        .catch((err) => {
          console.error("Failed to fetch note:", err);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Failed to load note data!",
          });
        })
        .finally(() => setLoading(false));
    }
  }, [edit, id]);

  // Handle form submit
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      if (edit) {
        await updateNote(id, form);
        Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "Note has been updated successfully.",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        await createNote(form);
        Swal.fire({
          icon: "success",
          title: "Created!",
          text: "Note has been created successfully.",
          timer: 2000,
          showConfirmButton: false,
        });
      }
      navigate("/notes");
    } catch (err) {
      console.error("Failed to save note:", err);
      let errorMsg = "Failed to save note.";
      if (err.response?.data?.errors) {
        const messages = err.response.data.errors;
        errorMsg = Object.values(messages).flat().join(", ");
      }
      Swal.fire({
        icon: "error",
        title: "Error",
        text: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 pt-28">
      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {edit ? "Edit Note" : "New Note"}
        </h2>

        {loading && <p className="text-gray-500 text-center mb-4">Loading...</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputForm
            htmlFor="title"
            label="Title"
            placeholder="Title"
            name="title"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 block"
            value={form.title}
            onChange={handleChange}
            required
          />

          <TextArea
            htmlFor="content"
            label="Content"
            name="content"
            placeholder="Content"
            className=" w-full border border-gray-300 p-3 rounded h-40 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.content}
            onChange={handleChange}
            required
          />

          <Button
            type="submit"
            className={`py-3 rounded font-semibold text-white transition transform hover:scale-105 ${
              edit ? "bg-yellow-500 hover:bg-yellow-600" : "bg-indigo-600 hover:bg-indigo-700"
            }`}
            disabled={loading}
          >
            {edit ? "Update Note" : "Create Note"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default FormNote;
