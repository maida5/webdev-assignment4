import { Box, Divider, Stack, Typography } from "@mui/material";
import Task from "./Task";
import { useTaskContext } from "./TaskContext";

// This component specifically renders the list of tasks.
// If there are no tasks, it will render "No tasks to display"

// This also renders how many tasks are in the list.
function TaskList() {
   const { tasks } = useTaskContext();
   return (
      <Stack
         divider={<Divider orientation='horizontal' flexItem />}
         gap={1}
         sx={{}}
      >
         {tasks.length > 0 ? (
            tasks.map((task, index) => (
               <Task
                  key={index} // in a map, always pass a unique key value
                  {...task}
                  index={index}
               />
            ))
         ) : (
            <Typography>No tasks to display!</Typography>
         )}

         {tasks.length > 0 && (
            <Typography marginTop={1}>
               There are {tasks.length} tasks in the list.{" "}
            </Typography>
         )}
      </Stack>
   );
}
export default TaskList;
