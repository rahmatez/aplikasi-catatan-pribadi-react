import React from "react";

class NotesInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: "",
      body: "",
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const title = event.target.value;
    if (title.length <= 50) {
      this.setState({ title });
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState({ body: event.target.value });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    if (this.state.title.trim() && this.state.body.trim()) {
      this.props.onAddNote(this.state);
      this.setState({
        title: "",
        body: "",
      });
    }
  }

  render() {
    const titleLimit = 50;
    const remainingChars = titleLimit - this.state.title.length;

    return (
      <div className="note-input">
        <h2>Buat Catatan</h2>
        <form className="note-input__form" onSubmit={this.onSubmitEventHandler}>
          <div className="note-input__title__char-limit">
            Sisa karakter: {remainingChars}
          </div>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
          />
          <button type="submit">Buat</button>
        </form>
      </div>
    );
  }
}

export default NotesInput;
