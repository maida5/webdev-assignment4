import { useState } from "react";
import EditDescription from "./EditDescription";
import { useTaskContext } from "./TaskContext";
import Button from "@mui/material/Button";
import { Checkbox, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
/**
 * This renders a single Task
 * It's purpose is to show the checkbox, the description, and the edit and delete buttons
 * All the logic of the buttons are passed down from App.jsx
 */
function Task({ description = "", completed = false, index }) {
   // Create a state to conditionally render the edit input
   const [editing, setEditing] = useState(false);
   const { deleteTask, updateCompleted, updateDescription } = useTaskContext();

   // after editing, update the description, and then turn off editing
   const handleEdit = (index, description) => {
      updateDescription(index, description);
      setEditing(false);
   };

   // cancel editing
   const handleCancelEdit = () => {
      setEditing(false);
   };

   // on delete, delete the task and then turn off editing (if there is)
   const handleDelete = () => {
      deleteTask(index);
      setEditing(false);
   };

   return (
      <Stack
         // The style prop is similar to CSS syntax
         direction='row'
         sx={{
            display: "flex",
            alignItems: "center",
            padding: "4px 6px 4px 6px",
            // padding: "4px",
            gap: "10px",
            backgroundColor: "rgba(240, 240, 240)",
            borderRadius: 2,
         }}
      >
         <Button
            // variant='outlined'
            size='small'
            component={Link}
            to={`/tasks/${index + 1}`}
         >
            View
         </Button>
         <Checkbox
            type='checkbox'
            checked={completed}
            // sx={{ marginRight: "-4px" }}
            onChange={(e) => {
               updateCompleted(index, e.target.checked);
            }}
         />
         {editing ? (
            <EditDescription
               index={index}
               description={description}
               onEdit={handleEdit}
               onCancel={handleCancelEdit}
            />
         ) : (
            <Typography
               variant='subtitle1'
               sx={{
                  // optional syntax: if true ? this value : otherwise this value
                  textDecoration: completed ? "line-through" : "none",
                  marginRight: "16px",
               }}
            >
               {description}
            </Typography>
         )}
         <Stack
            direction='row'
            sx={{
               display: "flex",
               justifyContent: "flex-end",
               marginLeft: "auto",
               gap: "8px",
            }}
         >
            {!completed && (
               <Button
                  variant='outlined'
                  size='small'
                  startIcon={<EditIcon />}
                  onClick={() => setEditing(true)}
               >
                  Edit
               </Button>
            )}
            <Button
               variant='contained'
               size='small'
               sx={{ backgroundColor: "red" }}
               startIcon={<DeleteIcon />}
               onClick={handleDelete}
            >
               Delete
            </Button>
         </Stack>
      </Stack>
   );
}

export default Task;
