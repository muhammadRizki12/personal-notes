import React from "react";
import NoteHeader from "./NoteHeader";
import NoteInput from "./NoteInput";
import NoteListActive from "./NoteListActive";
import NoteListArchive from "./NoteListArchive";

// data
import { getInitialData } from "../utils";

class NoteApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      notes: getInitialData(),
      searchTerm: "",
    };

    // bind handler
    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onSearchNoteHandler = this.onSearchNoteHandler.bind(this);
  }

  onAddNoteHandler({ title, body }) {
    this.setState((prevState) => {
      return {
        notes: [
          ...prevState.notes,
          {
            id: +new Date(),
            title,
            body,
            archived: false,
            createdAt: new Date().toISOString(),
          },
        ],
      };
    });
  }

  onDeleteHandler(id) {
    const notes = this.state.notes.filter((note) => note.id !== id);
    this.setState({ notes });
  }

  onArchiveHandler(id) {
    const notes = this.state.notes;
    const updateNote = notes.map((note) => {
      note.id === id ? (note.archived = !note.archived) : null;
      return note;
    });
    this.setState({ notes: updateNote });
  }

  onSearchNoteHandler(term) {
    this.setState({
      searchTerm: term,
    });
  }

  render() {
    const notes = this.state.notes;
    const activeNotesList = notes.filter((note) => note.archived === false);
    const archiveNotesList = notes.filter((note) => note.archived === true);

    return (
      <div className="note-app">
        <NoteHeader
          searchTerm={this.state.searchTerm}
          onSearch={this.onSearchNoteHandler}
        />

        <div className="note-app__body">
          <NoteInput addNote={this.onAddNoteHandler} />

          {/* Note list Active */}
          <h2>Catatan Aktif</h2>
          <NoteListActive
            notes={activeNotesList}
            onDelete={this.onDeleteHandler}
            onArchive={this.onArchiveHandler}
            isArchive={false}
            searchTerm={this.state.searchTerm}
          />

          {/* Note list Arsip */}
          <h2>Arsip</h2>
          <NoteListArchive
            notes={archiveNotesList}
            onDelete={this.onDeleteHandler}
            onArchive={this.onArchiveHandler}
            isArchive={true}
            searchTerm={this.state.searchTerm}
          />
        </div>
      </div>
    );
  }
}

export default NoteApp;
