import React from "react";

class NotesSearch extends React.Component {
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
          className="note-search__input"
          type="text"
          placeholder="Cari catatan ..."
          value={this.props.searchKeyword}
          onChange={this.onSearchChangeEventHandler}
        />
      </div>
    );
  }
}

export default NotesSearch;
