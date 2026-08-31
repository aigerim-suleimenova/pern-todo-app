import React, { Fragment, useState } from "react";

const InputTodo = ({ addTodo }) => {
	const [description, setDescription] = useState("");

	const onSubmitForm = async (e) => {
		e.preventDefault();
		if (!description.trim()) return;
		await addTodo(description);
		setDescription("");
	};

	return (
		<Fragment>
			<h1 className="text-center mt-5">PERN Todo</h1>
			<form className="d-flex mt-5" onSubmit={onSubmitForm}>
				<input
					type="text"
					className="form-control"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					placeholder="Add a todo..."
				/>
				<button className="btn btn-success ms-2">Add</button>
			</form>
		</Fragment>
	);
};

export default InputTodo;
