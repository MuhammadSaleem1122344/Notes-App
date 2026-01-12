import React, { useState, useEffect } from "react";
import type  { Note } from "./types";
import { Header } from "./components/Header";
import { NoteCard } from "./components/NoteCard";
import { NoteForm } from "./components/NoteForm";
import { SearchBar } from "./components/SearchBar";
import { TagFilter } from "./components/TagFilter";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("notes");
    if (stored) setNotes(JSON.parse(stored));
  }, []);

  const saveNote = (note: Note) => {
    let updated: Note[];
    if (editingNote) {
      updated = notes.map((n) => n.id === note.id ? note : n);
    } else {
      updated = [...notes, note];
    }
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
    setEditingNote(null);
  };

  const deleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  const uniqueTags = Array.from(new Set(notes.flatMap((n) => n.tags)));

  const filteredNotes = notes.filter((note) => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  ).filter((note) => selectedTag === "" || note.tags.includes(selectedTag));

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      <div className="container">
        <NoteForm onSave={saveNote} editingNote={editingNote} onCancel={() => setEditingNote(null)} />
        <SearchBar query={searchQuery} onChange={setSearchQuery} />
        <TagFilter tags={uniqueTags} selectedTag={selectedTag} onSelect={setSelectedTag} />
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} onEdit={setEditingNote} onDelete={deleteNote} />
          ))}
        </div>
      </div>
    </div>
  );
}
