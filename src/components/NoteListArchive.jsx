import React from "react";
import NoteItem from "./NoteItem";
import { showFormattedDate } from "../utils";

function NoteListArchive({ notes, onDelete, onArchive, isArchive }) {
  return (
    <>
      {notes.length === 0 ? (
        <p className="notes-list__empty-message">Tidak ada catatan</p>
      ) : (
        <div className="notes-list">
          {notes.map((note) => (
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

export default NoteListArchive;
