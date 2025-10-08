import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TasksProps } from "../../types/tasksTypes";

type Task = TasksProps & { id: string };

type InitialState = {
  tasks: Task[];
};


const initialState: InitialState = {
  tasks: [],
};


export const taskSlice = createSlice({
  name: "Task",
  initialState,
 
  reducers: {
    saveTasks: (state, action: PayloadAction<Task>) => {
      state.tasks = [...state.tasks, action.payload];
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(task => task.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
  },
});


export const { saveTasks, deleteTask, updateTask } = taskSlice.actions;


export default taskSlice.reducer;