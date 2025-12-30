import React from "react";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    // inisialisasi state
    this.state = {
      title: "",
      body: "",
      maxLength: 50,
    };

    // bind handler
    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  // handler
  onTitleChangeEventHandler(event) {
    const value = event.target.value;
    if (value.length <= this.state.maxLength) {
      this.setState(() => {
        return {
          title: value,
        };
      });
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
  }

  render() {
    return (
      <form className="note-input" onSubmit={this.onSubmitEventHandler}>
        <h2>Buat Catatan</h2>
        <p className="note-input__title__char-limit">
          Sisa Karakter: {this.state.maxLength - this.state.title.length}
        </p>
        <input
          type="text"
          placeholder="Masukkan judul"
          value={this.state.title}
          onChange={this.onTitleChangeEventHandler}
        />

        <textarea
          rows={6}
          placeholder="Masukkan note"
          value={this.state.body}
          onChange={this.onBodyChangeEventHandler}
        ></textarea>
        <button type="submit">Buat</button>
      </form>
    );
  }
}

export default NoteInput;
