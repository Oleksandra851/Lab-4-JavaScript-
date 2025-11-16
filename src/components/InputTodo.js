import React, { Component } from "react";

class InputTodo extends Component {
  state = {
    title: ""
  };

  onChange = e => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = e => {
    e.preventDefault();
    if (this.state.title.trim()) {
      this.props.addTodoProps(this.state.title);
      this.setState({ title: "" });
    } else {
      alert("Будь ласка, введіть опис завдання.");
    }
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="form-container">
        <input
          type="text"
          className="input-text"
          placeholder="Нове завдання для аналітика..." // Оновлений текст
          value={this.state.title}
          name="title"
          onChange={this.onChange}
        />
        <input
          type="submit"
          className="input-submit"
          value="Додати"
        />
      </form>
    );
  }
}
export default InputTodo;