import React, { useState } from "react";

const EditTodo = ({ todo, editTodo, cancelEdit }) => {
	const [description, setDescription] = useState(todo.description);

	const onSubmitForm = async (e) => {
		e.preventDefault();
		if (!description.trim()) return;
		await editTodo(todo.todo_id, description);
	};

	return (
		<form className="d-flex mb-2" onSubmit={onSubmitForm}>
			<input
				type="text"
				className="form-control"
				value={description}
				onChange={(e) => setDescription(e.target.value)}
				autoFocus
			/>
			<button className="btn btn-warning ms-2">Save</button>
			<button type="button" className="btn btn-secondary ms-2" onClick={cancelEdit}>
				Cancel
			</button>
		</form>
	);
};

export default EditTodo;
