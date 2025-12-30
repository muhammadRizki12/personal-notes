import React from "react";

class SearchBar extends React.Component {
  constructor(props) {
    super(props);
    this.onSearchChangeEventHandler =
      this.onSearchChangeEventHandler.bind(this);
  }

  onSearchChangeEventHandler(event) {
    this.props.onSearch(event.target.value);
  }

  render() {
    return (
      <div className="note-search">
        <input
          type="text"
          placeholder="Cari catatan ..."
          value={this.props.searchTerm}
          onChange={this.onSearchChangeEventHandler}
        />
      </div>
    );
  }
}

export default SearchBar;
