import axios from "axios";

const API_URL = "http://localhost:5000/";

export const checkStatus = () => {
    return axios.get(API_URL);
}

// Add
export const addTaskToDB = (newTask) => {
    return axios.post(API_URL + "tasks", newTask);
}

// Get all
export const fetchAllTasks = () => {
    return axios.get(API_URL + "tasks");
}

// Get by id
export const fetchTaskById = (id) => {
    return axios.get(API_URL + "tasks/" + id);
}

// Delete
export const deleteTaskFromDB = (id) => {
    return axios.delete(API_URL + "tasks/" + id);
}

// Update (PATCH)
export const updateTaskInDB = (id, data) => {
    return axios.patch(API_URL + "tasks/" + id, data);
}

// Filter by status
export const fetchTasksByStatus = (status) => {
    return axios.get(API_URL + "tasksbyStatus", { params: { status } });
}

// Filter by priority
export const fetchTasksByPriority = (priority) => {
    return axios.get(API_URL + "tasksbyPriority", { params: { priority } });
}

// Sort (latest / oldest)
export const fetchTasksSorted = (sort) => {
    return axios.get(API_URL + "tasksSort", { params: { sort } });
}

// Count
export const fetchTaskStats = () => {
    return axios.get(API_URL + "tasksStats");
}

// Limit
export const fetchTasksLimit = (limit) => {
    return axios.get(API_URL + "tasksLimit", { params: { limit } });
}