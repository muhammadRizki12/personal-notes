import React from "react";
import NoteItem from "./NoteItem";
import { showFormattedDate } from "../utils";

function NoteListActive({ notes, onDelete, onArchive, isArchive, searchTerm }) {
  const filteredResults =
    searchTerm.trim() === ""
      ? notes
      : notes.filter((note) =>
          note.title.toLowerCase().includes(searchTerm.toLowerCase())
        );

  return (
    <>
      {notes.length === 0 || !filteredResults.length ? (
        <p className="notes-list__empty-message">Tidak ada catatan</p>
      ) : (
        <div className="notes-list">
          {filteredResults.map((note) => (
            <NoteItem
              key={note.id}
              id={note.id}
              onDelete={onDelete}
              onArchive={onArchive}
              isArchive={isArchive}
              {...note}
              createdAt={showFormattedDate(note.createdAt)}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default NoteListActive;
