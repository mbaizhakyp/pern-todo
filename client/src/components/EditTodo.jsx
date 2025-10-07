import React, { useState } from "react";

const EditTodo = ({ todo, onUpdate }) => {
  // 1. Create a state variable to track if the modal is open
  const [isOpen, setIsOpen] = useState(false);
  const [description, setDescription] = useState(todo.description);
  const updateDescription = async (e) => {
    e.preventDefault();
    setIsOpen(false);
    try {
      const body = { description };
      const response = await fetch(
        `http://localhost:5001/todos/${todo.todo_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );
      //console.log(response);
      onUpdate({ ...todo, description });
    } catch (err) {
      console.error(err.message);
    }
  };
  const handleClose = () => {
    setDescription(todo.description);
    setIsOpen(false);
  };
  return (
    <>
      {/* 2. On click, set the state to true to show the modal */}
      <button
        type="button"
        className="btn btn-warning" // Changed to warning for "Edit"
        onClick={() => setIsOpen(true)}
        // data-toggle="modal"
        // data-target={`#id${todo.todo_id}`}
      >
        Edit
      </button>

      {/* 3. Conditionally render the modal based on the 'isOpen' state */}
      {isOpen && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">Edit Todo</h4>
                {/* The button below is the corrected version */}
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleClose}
                ></button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  className="form-control"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={updateDescription}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleClose}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditTodo;
