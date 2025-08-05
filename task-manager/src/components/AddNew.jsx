import React, { useEffect, useState } from "react";
import './styles/AddNew.css';

function AddNew({ onTaskAdd, onTaskUpdate, taskToEdit, onClose }) {
  const [inputs, setInputs] = useState({});

  useEffect(() => {
    if (taskToEdit) {
      setInputs(taskToEdit);
    } else {
      setInputs({});
    }
  }, [taskToEdit]);

  const updateInputs = (event) => {
    const { name, value } = event.target;
    setInputs(values => ({ ...values, [name]: value }));
  };

  const submitForm = () => {
    const method = taskToEdit ? 'PUT' : 'POST';
    const url = taskToEdit 
      ? `http://localhost:3000/tasks/${taskToEdit.id}` 
      : `http://localhost:3000/tasks`;

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs)
    })
      .then(res => res.json())
      .then(data => {
        taskToEdit ? onTaskUpdate(data) : onTaskAdd(data);
        setInputs({});
      });
  };

  return (
    <div className="add-new">
      <div className="heading2">{taskToEdit ? 'Edit Task' : 'Add New Task'}</div> 
      <div className="input-wrapper">
        <div>Title</div>
        <input
          type="text"
          name="title"
          value={inputs.title || ''}
          placeholder="Enter Title"
          onChange={updateInputs}
          required
        />

        <div>Description</div>
        <input
          type="text"
          name="description"
          value={inputs.description || ''}
          placeholder="Enter Description"
          onChange={updateInputs}
        />

        <div>Due Date</div>
        <input
          type="date"
          name="dueDate"
          value={inputs.dueDate || ''}
          onChange={updateInputs}
          required
        />

        <div>Status</div>
        <select name="status" value={inputs.status || ''} onChange={updateInputs}>
          <option value="" disabled hidden>Select Option</option>
          <option value="Pending">Pending</option>
          <option value="Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="btn-wrapper">
        <button className="save-btn" onClick={submitForm}>
          {taskToEdit ? 'Update' : 'Save'}
        </button>
        <button className="close" onClick={taskToEdit ? onClose : () => setInputs({})}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AddNew;
