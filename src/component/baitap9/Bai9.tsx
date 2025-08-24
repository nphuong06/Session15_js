import React, { Component } from "react";

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

type State = {
    todos: Todo[];
    newTodo: string;
};

export default class TodoApp extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            todos: [
                { id: 1, text: "Học toán", completed: false },
                { id: 2, text: "Học code", completed: true },
            ],
            newTodo: "",
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ newTodo: e.target.value });
    };

    handleAdd = () => {
        const { newTodo, todos } = this.state;
        if (newTodo.trim() === "") return;
        const newTask: Todo = {
            id: Date.now(),
            text: newTodo,
            completed: false,
        };
        this.setState({ todos: [...todos, newTask], newTodo: "" });
    };

    handleDelete = (id: number) => {
        this.setState({ todos: this.state.todos.filter((t) => t.id !== id) });
    };

    handleToggle = (id: number) => {
        this.setState({
            todos: this.state.todos.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            ),
        });
    };

    handleEdit = (id: number) => {
        const newText = prompt("Nhập nội dung mới:");
        if (newText !== null && newText.trim() !== "") {
            this.setState({
                todos: this.state.todos.map((t) =>
                    t.id === id ? { ...t, text: newText } : t
                ),
            });
        }
    };

    render() {
        return (
            <div
                style={{
                    maxWidth: "400px",
                    margin: "30px auto",
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
            >
                <h2 style={{ textAlign: "center" }}>Danh sách công việc</h2>

                <div style={{ display: "flex", marginBottom: "15px" }}>
                    <input
                        type="text"
                        placeholder="Thêm công việc mới..."
                        value={this.state.newTodo}
                        onChange={this.handleChange}
                        style={{
                            flex: 1,
                            padding: "8px",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                        }}
                    />
                    <button
                        onClick={this.handleAdd}
                        style={{
                            marginLeft: "10px",
                            backgroundColor: "#4285f4",
                            color: "#fff",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "4px",
                            cursor: "pointer",
                        }}
                    >
                        Thêm
                    </button>
                </div>

                <ul style={{ listStyle: "none", padding: 0 }}>
                    {this.state.todos.map((todo) => (
                        <li
                            key={todo.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "10px",
                                background: "#f9f9f9",
                                padding: "8px",
                                borderRadius: "6px",
                            }}
                        >
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => this.handleToggle(todo.id)}
                            />
                            <span
                                style={{
                                    flex: 1,
                                    marginLeft: "10px",
                                    textDecoration: todo.completed ? "line-through" : "none",
                                }}
                            >
                                {todo.text}
                            </span>
                            <button
                                onClick={() => this.handleEdit(todo.id)}
                                style={{
                                    marginRight: "5px",
                                    background: "orange",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "4px",
                                    cursor: "pointer",
                                }}
                            >
                                Sửa
                            </button>
                            <button
                                onClick={() => this.handleDelete(todo.id)}
                                style={{
                                    background: "red",
                                    color: "#fff",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "4px",
                                    cursor: "pointer",
                                }}
                            >
                                Xóa
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}
