import { useHistory } from 'react-router-dom';

function TaskDashboard({ tasks, deleteTask }) {

    const history = useHistory();

    const showAddTask = () => {
        history.push("/addtask");
    };

    return (
        <div className="task-container">

            <center>
                <h1>Task Management System</h1>

                <h2>Task Dashboard</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Task Title</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id}>
                                <td>{task.title}</td>
                                <td>{task.description}</td>
                                <td>{task.status}</td>
                                <td>{task.priority}</td>
                                <td>{task.dueDate}</td>

                                <td>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteTask(task.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <button
                    className="my-button"
                    onClick={showAddTask}
                >
                    Add Task
                </button>

            </center>

        </div>
    );
}

export default TaskDashboard;
