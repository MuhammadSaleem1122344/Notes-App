import React, { useState, useEffect } from "react";
import type { Note } from "../types";

type Props = {
  onSave: (note: Note) => void;
  editingNote?: Note | null;
  onCancel: () => void;
  darkMode?: boolean;
};

export const NoteForm: React.FC<Props> = ({ onSave, editingNote, onCancel, darkMode }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setTags(editingNote.tags.join(", "));
    }
  }, [editingNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const note: Note = {
      id: editingNote ? editingNote.id : Date.now().toString(),
      title,
      content,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      createdAt: editingNote ? editingNote.createdAt : new Date().toISOString(),
    };
    onSave(note);
    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <form
      className={`note-form ${darkMode ? "dark-mode" : ""}`}
      onSubmit={handleSubmit}
      style={{
        backgroundColor: darkMode ? "#1f2937" : "#ffffff",
        padding: "24px",
        borderRadius: "16px",
        boxShadow: darkMode
          ? "0 10px 25px rgba(0,0,0,0.3)"
          : "0 10px 25px rgba(0,0,0,0.08)",
        marginBottom: "25px",
        transition: "all 0.3s ease",
      }}
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={inputStyle(darkMode)}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={textareaStyle(darkMode)}
      />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        style={inputStyle(darkMode)}
      />

      <div
        className="form-actions"
        style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "12px" }}
      >
        <button type="submit" style={buttonStyle("#667eea", "#764ba2")}>
          {editingNote ? "Update" : "Add"} Note
        </button>
        {editingNote && (
          <button
            type="button"
            onClick={onCancel}
            style={buttonStyle("#EF4444", "#F87171")}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

/* ================== STYLES ================== */
const inputStyle = (darkMode?: boolean): React.CSSProperties => ({
  width: "100%",
  padding: "12px",
  marginBottom: "14px",
  borderRadius: "12px",
  border: darkMode ? "1px solid #374151" : "1px solid #d1d5db",
  backgroundColor: darkMode ? "#111827" : "#ffffff",
  color: darkMode ? "#f3f4f6" : "#111827",
  fontSize: "14px",
  outline: "none",
  transition: "all 0.3s ease",
  boxShadow: darkMode ? "0 2px 6px rgba(0,0,0,0.3)" : "0 2px 6px rgba(0,0,0,0.08)",
});

const textareaStyle = (darkMode?: boolean): React.CSSProperties => ({
  ...inputStyle(darkMode),
  minHeight: "100px",
  resize: "vertical",
});

const buttonStyle = (color1: string, color2: string): React.CSSProperties => ({
  background: `linear-gradient(135deg, ${color1}, ${color2})`,
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  borderRadius: "12px",
  fontWeight: 600,
  fontSize: "14px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
  minWidth: "100px",
  textAlign: "center",
  outline: "none",
  hover: {
    transform: "scale(1.05)",
  },
});
