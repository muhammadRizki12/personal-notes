import React from "react";
import DeleteButton from "./DeleteButton";
import ArchiveButton from "./ArchiveButton";

function NoteItem({
  title,
  body,
  createdAt,
  id,
  onDelete,
  onArchive,
  isArchive,
}) {
  return (
    <div className="note-item">
      <div className="note-item__content">
        <h4 className="note-item__title">{title}</h4>
        <p className="note-item__date">{createdAt}</p>
        <p className="note-item__body">{body}</p>
      </div>

      <div className="note-item__action">
        <DeleteButton id={id} onDelete={onDelete} />
        <ArchiveButton id={id} onArchive={onArchive} isArchive={isArchive} />
      </div>
    </div>
  );
}

export default NoteItem;
