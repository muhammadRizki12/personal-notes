import React from "react";
import SearchBar from "./SearchBar";

class NoteHeader extends React.Component {
  render() {
    return (
      <nav className="note-app__header">
        <h1>Notes</h1>
        <SearchBar
          searchTerm={this.props.searchTerm}
          onSearch={this.props.onSearch}
        />
      </nav>
    );
  }
}

export default NoteHeader;
