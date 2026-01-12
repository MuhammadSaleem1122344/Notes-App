import React from "react";
import type { Note } from "../types";
import { exportNoteAsPDF } from "../utils/exportpdf";

type Props = {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
};

export const NoteCard: React.FC<Props> = ({ note, onEdit, onDelete }) => {
  return (
    <div className="note-card">
      <div className="note-content">
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <div className="tags">
          {note.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="note-actions">
        <button className="edit-btn" onClick={() => onEdit(note)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(note.id)}>Delete</button>
        <button className="export-btn" onClick={() => exportNoteAsPDF(note)}>Export PDF</button>
      </div>
    </div>
  );
};
