import { useEffect } from "react";
import { TaskContext, TaskForm, TaskList } from "../components";
import axios from "axios";
import { tasksSlice } from "../redux/tasksSlice";
import { useDispatch, useSelector } from "react-redux";
import { Stack } from "@mui/material";
import bgImage from "../assets/taskspagebg.jpg";

function TasksPage() {
   // This creates a state to track our list of tasks
   // Initalized to an empty array because we'll populate it with our API.
   const taskList = useSelector((state) => state.tasks);
   const dispatch = useDispatch();

   const actions = tasksSlice.actions;

   useEffect(() => {
      // logic to run on component mount
      getTasks();
   }, []); // Empty dependency array = run on component mount only

   // async means our function will run asynchronously
   async function getTasks() {
      try {
         // await means JS will wait for this to finish before moving on
         const response = await axios.get(
            "https://68ebf9e7eff9ad3b14010278.mockapi.io/api/tasks"
         );

         // destruct data from response
         // same as response.data
         const { data } = response;

         // set the value of our state

         dispatch(actions.setTasks(data));
      } catch (error) {
         console.error("Something went wrong", error);
         // if something goes wrong, set the task list back to empty
         //  setTaskList([]);
         dispatch(actions.setTasks([]));
      }
   }

   // deleteTask takes an index and removes the task at that index
   function deleteTask(index) {
      dispatch(actions.deleteTask(index));
   }

   // addTask adds a task to our array with the description
   function addTask(description) {
      dispatch(actions.addTask(description));
   }

   // updateTaskField is a helper function that updates the task at index
   // it updates the field (either description or completed) to
   // value
   function updateTaskField(index, field, value) {
      dispatch(actions.updateTask({ index, field, value }));
   }

   // updateCompleted updates the completed field of our task
   function updateCompleted(index, completed) {
      updateTaskField(index, "completed", completed);
   }

   // updateDescription updates the description field of our task
   function updateDescription(index, description) {
      updateTaskField(index, "description", description);
   }

   // This is the render function: what visually shows in the UI
   return (
      <Stack
         direction='column'
         justifyContent='center'
         alignItems='center'
         sx={{
            backgroundColor: "white",
            backgroundSize: "cover",
            backgroundPosition: "center",
         }}
         gap={2}
         marginTop={2}
         marginBottom={2}
      >
         <TaskContext
            value={{
               tasks: taskList,
               deleteTask,
               updateDescription,
               updateCompleted,
               addTask,
            }}
         >
            <TaskForm />
            <TaskList />
         </TaskContext>
      </Stack>
   );
}

export default TasksPage;
