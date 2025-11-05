import { Box, Button, Stack, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function TaskDetailPage() {
   const { id } = useParams();
   const [task, setTask] = useState(null);

   useEffect(() => {
      getTask();
   }, []);

   async function getTask() {
      try {
         const response = await axios.get(
            `https://68ebf9e7eff9ad3b14010278.mockapi.io/api/tasks/${id}`
         );
         console.log(id);

         const { data } = response;
         setTask(data);
      } catch (error) {
         console.error(error);
         setTask(null);
      }
   }

   if (!task) return ( <Stack direction='column'
         alignItems='center'
         justifyContent='center'
         minHeight='80vh'>
      <Typography variant='h4'>Task doesn't exist!</Typography>
      </Stack> );
   return (
      <Stack
         direction='column'
         alignItems='center'
         justifyContent='center'
         minHeight='80vh'
      >
         <Stack
            alignItems='center'
            justifyContent='center'
            spacing={1}
            sx={{
               backgroundColor: "rgba(240, 240, 240)",
               padding: "36px 36px",
               // gap: "10px",
               borderRadius: 3,
            }}
         >
            <Typography
               variant='h1'
               // fontSize='9'
               sx={{
                  fontSize: "35px",
               }}
            >
               Task Detail
            </Typography>
            <Typography
               variant='subtitle1'
               sx={{
                  fontSize: "20px",
               }}
            >
               Description: {task.description}
            </Typography>
            <Typography
               variant='subtitle1'
               sx={{
                  fontSize: "20px",
               }}
            >
               Completed: {task.completed ? "Yes" : "No"}
            </Typography>
            <Button variant='contained' component={Link} to={"/tasks"}>
               Back
            </Button>
         </Stack>
      </Stack>
   );
}
export default TaskDetailPage;
