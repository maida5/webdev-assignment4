import { createSlice } from "@reduxjs/toolkit";

export const tasksSlice = createSlice({
   name: "tasks",
   initialState: [], //equivalent to usestate hook
   reducers: {
      setTasks: (state, action) => {
         const tasks = action.payload;
         return tasks;
      },
      addTask: (state, action) => {
         if (action.payload.trim() === "") {
            console.warn("Cannot add empty task")
            return state
         }


         const newTask = {
            completed: false,
            description: action.payload,
         };

         const updatedTasks = [...state, newTask];
         return updatedTasks;
         // state.push(newTask) // ONLY VALID IN REDUX TOOLKIT
      },
      deleteTask: (state, action) => {
         const updatedTasks = state.filter(
            (task, index) => index !== action.payload
         );
         return updatedTasks;
      },
      updateTask: (state, action) => {
         const { field, index, value } = action.payload;
         console.log(field)

         if (field === "description" && value.trim() === "") {
            console.warn("Cannot add empty task")
            return state
         }

         const updatedTasks = state.map((task, idx) => {
            if (index == idx) {
               return { ...task, [field]: value };
            }
            return task;
         });

         return updatedTasks;
      },
   },
});
