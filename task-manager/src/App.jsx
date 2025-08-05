import React, { useState, useEffect } from 'react';
import './App.css';
import AddNew from './components/AddNew';
import TaskTable from './components/TaskTable';
import Modal from './components/Modal';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const response = await fetch('http://localhost:3000/tasks');
    const data = await response.json();
    setTasks(data.tasks || data);
  };

  const addTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (updatedTask) => {
    setTasks(prev =>
      prev.map(task => task.id === updatedTask.id ? updatedTask : task)
    );
    closeModals();
  };

  const confirmDeleteTask = async () => {
    await fetch(`http://localhost:3000/tasks/${deleteTaskId}`, {
      method: 'DELETE'
    });
    setTasks(prev => prev.filter(task => task.id !== deleteTaskId));
    closeModals();
  };

  const openEditModal = (task) => {
    setEditTask(task);
    setShowEditModal(true);
  };

  const openDeleteModal = (taskId) => {
    setDeleteTaskId(taskId);
    setShowDeleteModal(true);
  };

  const closeModals = () => {
    setShowEditModal(false);
    setShowDeleteModal(false);
    setEditTask(null);
    setDeleteTaskId(null);
  };

  const filterTable = async (event) => {
    const query = event.target.value;
    const url = query !== 'all'
      ? `http://localhost:3000/tasks?status=${query}`
      : `http://localhost:3000/tasks`;
    const response = await fetch(url);
    const data = await response.json();
    setTasks(data);
  };

  const searchTable = async (event) => {
    const query = event.target.value.toLowerCase();
    const response = await fetch(`http://localhost:3000/tasks`);
    const data = await response.json();
    const filtered = data.filter(task =>
      task.title?.toLowerCase().includes(query)
    );
    setTasks(filtered);
  };

  return (
    <>

      <div className='container'>

        <div className='heading'>Task Manager</div>
        
        <AddNew onTaskAdd={addTask} />

        <div className='table-wrapper'>

          <div className="heading2">Task List</div> 
      
          <input type="text" placeholder="Search.." onChange={searchTable} style={{marginRight: '10px', marginBottom: '5px'}}/>

          <select onChange={filterTable}>
            <option value="all">All</option>
            <option value="Pending">Pending</option>
            <option value="Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <TaskTable
            tasks={tasks}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
          />
        </div>
      </div>
  
      <Modal isOpen={showEditModal} onClose={closeModals}>
        <AddNew
          taskToEdit={editTask}
          onTaskUpdate={updateTask}
          onClose={closeModals} 
        />
      </Modal>

      <Modal isOpen={showDeleteModal} onClose={closeModals}>
        <p>Are you sure you want to delete this task?</p>
        <button style={{marginRight: '10px', backgroundColor: '#e53935',color: 'white', width: '100px', padding: '10px', border: 'none', borderRadius: '5px', fontSize: '15px'}} onClick={confirmDeleteTask}>Yes, Delete</button>
        <button style={{marginRight: '10px', backgroundColor: '#5f5c5cff',color: 'white', width: '100px', padding: '10px', border: 'none', borderRadius: '5px', fontSize: '15px'}} onClick={closeModals}>Cancel</button>
      </Modal>
    </>
  );
}

export default App;
