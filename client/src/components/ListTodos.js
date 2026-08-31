import React, { useState } from "react";
import EditTodo from "./EditTodo";

const ListTodos = ({ todos, editTodo, deleteTodo }) => {
	const [editingId, setEditingId] = useState(null);

	const onSave = async (id, description) => {
		await editTodo(id, description);
		setEditingId(null);
	};

	return (
		<table className="table mt-5 text-center">
			<thead>
				<tr>
					<th>Description</th>
					<th>Edit</th>
					<th>Delete</th>
				</tr>
			</thead>
			<tbody>
				{todos.map((todo) => (
					<tr key={todo.todo_id}>
						{editingId === todo.todo_id ? (
							<td colSpan="3">
								<EditTodo
									todo={todo}
									editTodo={onSave}
									cancelEdit={() => setEditingId(null)}
								/>
							</td>
						) : (
							<>
								<td>{todo.description}</td>
								<td>
									<button
										className="btn btn-warning"
										onClick={() => setEditingId(todo.todo_id)}
									>
										Edit
									</button>
								</td>
								<td>
									<button
										className="btn btn-danger"
										onClick={() => deleteTodo(todo.todo_id)}
									>
										Delete
									</button>
								</td>
							</>
						)}
					</tr>
				))}
			</tbody>
		</table>
	);
};

export default ListTodos;
