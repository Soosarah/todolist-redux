import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    tasks: [
        {
            id: 1,
            description: "Explorers travel through a wormhole in space.",
            isDone: true,
        },
        {
            id: 2,
            description: "Explorers travel through a wormhole in space.",
            isDone: false,
        },
    ],
    filteredTasks: [] ,
    filter:false
};

const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {
        getTask: (state, action) => {
            state.tasks = action.payload;
            state.filteredTasks = action.payload; 
        },
        createTask: (state, action) => {
            state.tasks.push(action.payload);
            state.filteredTasks = state.tasks; 
        },
        editTask: (state, action) => {
            const { id, description, isDone } = action.payload;
            state.tasks = state.tasks.map((task) =>
                task.id === id ? { ...task, description, isDone } : task
            );
            state.filteredTasks = state.tasks; 
        },
        filterTask: (state, action) => {
            if (action.payload === "done") {
                state.filteredTasks = state.tasks.filter((task) => task.isDone === true);
                state.filter=true
            } else if (action.payload === "notDone") {
                state.filteredTasks = state.tasks.filter((task) => task.isDone === false);
                state.filter=true
            } else {
                state.filteredTasks = state.tasks; 
                state.filter=false
            }
        },
    },
});

export const { getTask, createTask, editTask, filterTask } = taskSlice.actions;
export default taskSlice.reducer;
