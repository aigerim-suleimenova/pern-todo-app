import React, { useEffect, useState } from "react";
import InputTodo from "./components/InputTodo";
import ListTodos from "./components/ListTodos";
import "./App.css";

const API_URL = "http://localhost:5001";

function App() {
	const [todos, setTodos] = useState([]);

	const getTodos = async () => {
		try {
			const res = await fetch(`${API_URL}/todos`);
			const data = await res.json();
			setTodos(data);
		} catch (err) {
			console.error(err.message);
		}
	};

	const addTodo = async (description) => {
		try {
			const res = await fetch(`${API_URL}/todos`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ description })
			});
			const newTodo = await res.json();
			setTodos((prev) => [...prev, newTodo]);
		} catch (err) {
			console.error(err.message);
		}
	};

	const editTodo = async (id, description) => {
		try {
			await fetch(`${API_URL}/todos/${id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ description })
			});
			setTodos((prev) =>
				prev.map((todo) => (todo.todo_id === id ? { ...todo, description } : todo))
			);
		} catch (err) {
			console.error(err.message);
		}
	};

	const deleteTodo = async (id) => {
		try {
			await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" });
			setTodos((prev) => prev.filter((todo) => todo.todo_id !== id));
		} catch (err) {
			console.error(err.message);
		}
	};

	useEffect(() => {
		getTodos();
	}, []);

	return (
		<div className="container">
			<InputTodo addTodo={addTodo} />
			<ListTodos todos={todos} editTodo={editTodo} deleteTodo={deleteTodo} />
		</div>
	);
}

export default App;
