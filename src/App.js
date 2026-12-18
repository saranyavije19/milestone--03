
import './App.css';

import { BrowserRouter, Switch, Route } from 'react-router-dom';
import TaskDashboard from './component/taskdashboard';
import AddTask from './component/addtask';
import EditTask from './component/edittask';

import { useState, useEffect } from "react";

import {
  checkStatus,
  addTaskToDB,
  fetchAllTasks,
  deleteTaskFromDB,
  updateTaskInDB,
  fetchTasksByStatus,
  fetchTasksByPriority,
  fetchTasksSorted,
  fetchTaskStats,
  fetchTasksLimit
} from './service/apiService';

function App() {

  const [tasks, setTasks] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    doCheckServerStatus();
    doLoadTasks();
    doLoadStats();
  }, []);

  // CHECK SERVER STATUS
  const doCheckServerStatus = async () => {
    try {
      const result = await checkStatus();
      console.log(result.data);
    } catch (e) {
      console.log(e);
    }
  };

  // LOAD ALL TASKS
  const doLoadTasks = async () => {
    try {
      const res = await fetchAllTasks();
      setTasks(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  // LOAD TASK COUNT
  const doLoadStats = async () => {
    try {
      const res = await fetchTaskStats();
      setTotalCount(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  // ADD TASK
  const addTask = async (newTask) => {
    try {
      await addTaskToDB(newTask);
      await doLoadTasks();
      await doLoadStats();
    } catch (e) {
      console.log(e);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      await deleteTaskFromDB(id);
      await doLoadTasks();
      await doLoadStats();
    } catch (e) {
      console.log(e);
    }
  };

  // UPDATE TASK
  const updateTask = async (id, data) => {
    try {
      await updateTaskInDB(id, data);
      await doLoadTasks();
      await doLoadStats();
    } catch (e) {
      console.log(e);
    }
  };

  // FILTER BY STATUS
  const filterByStatus = async (status) => {
    try {
      const res = await fetchTasksByStatus(status);
      setTasks(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  // FILTER BY PRIORITY
  const filterByPriority = async (priority) => {
    try {
      const res = await fetchTasksByPriority(priority);
      setTasks(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  // SORT TASKS
  const sortTasks = async (sort) => {
    try {
      const res = await fetchTasksSorted(sort);
      setTasks(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  // LIMIT TASKS
  const limitTasks = async (limit) => {
    try {
      const res = await fetchTasksLimit(limit);
      setTasks(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="App">

      <BrowserRouter>
        <Switch>

          <Route
            exact
            path="/"
            render={() => (
              <TaskDashboard
                tasks={tasks}
                totalCount={totalCount}
                deleteTask={deleteTask}
                reload={doLoadTasks}
                filterByStatus={filterByStatus}
                filterByPriority={filterByPriority}
                sortTasks={sortTasks}
                limitTasks={limitTasks}
              />
            )}
          />

          <Route
            exact
            path="/addtask"
            render={() => <AddTask addTask={addTask} />}
          />

          <Route
            exact
            path="/edittask/:id"
            render={() => <EditTask updateTask={updateTask} />}
          />

        </Switch>
      </BrowserRouter>
    </div>
  );
}

export default App;
