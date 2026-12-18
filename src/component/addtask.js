import { useHistory } from 'react-router-dom';
import { useState } from 'react';

function AddTask({ addTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("Low");
    const [dueDate, setDueDate] = useState("");
    const history = useHistory();

    const handleSubmit = (event) => {
        event.preventDefault();

        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            status: status,
            priority: priority,
            dueDate: dueDate
        };

        addTask(newTask);

        history.push("/");
    };

    return (
        <div className="task-container">

            <h1>Task Management System</h1>
            <h2>Add Task</h2>

            <form className="basic-form" onSubmit={handleSubmit}>

                <label>Task Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <br />

                <label>Task Description</label>
                <input
                    type="text"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    required
                />

                <br />

                <label>Task Status</label>
                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <br />

                <label>Task Priority</label>
                <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <br />

                <label>Task Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    required
                />

                <br />

                <button type="submit">Add Task</button>

            </form>

        </div>
    );
}

export default AddTask;
