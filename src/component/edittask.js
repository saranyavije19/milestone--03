
import React, { useState, useEffect } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import axios from 'axios';

function EditTask({ updateTask }) {

    const history = useHistory();
    const { id } = useParams();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('Pending');
    const [priority, setPriority] = useState('Medium');
    const [dueDate, setDueDate] = useState('');

    // LOAD EXISTING TASK
    useEffect(() => {
        const loadTask = async () => {
            try {
                const res = await axios.get(
                    `http://localhost:5000/tasks/${id}`
                );

                setTitle(res.data.title || '');
                setDescription(res.data.description || '');
                setStatus(res.data.status || 'Pending');
                setPriority(res.data.priority || 'Medium');

                setDueDate(
                    res.data.dueDate
                        ? res.data.dueDate.substring(0, 10)
                        : ''
                );

            } catch (error) {
                console.log('Error loading task:', error);
            }
        };

        loadTask();
    }, [id]);

    // UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        const updatedTask = {
            title,
            description,
            status,
            priority,
            dueDate: dueDate || null
        };

        try {
            await updateTask(id, updatedTask);
            alert('Task updated successfully!');
            history.push('/');
        } catch (error) {
            console.log('Update error:', error);
            alert('Unable to update task');
        }
    };

    return (
        <div className="edit-task">

            <h1>Task Management System</h1>
            <h2>Edit Task</h2>

            <form onSubmit={handleSubmit}>

                <label>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <label>Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <label>Priority</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <label>Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <button type="submit">
                    Update Task
                </button>

                <button
                    type="button"
                    onClick={() => history.push('/')}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default EditTask;
