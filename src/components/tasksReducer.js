// not a jsx because we're not returning a component
export const tasksReducer = (tasks, action) => {
   switch (action.type) {
      case "set_tasks":
         return action.tasks;
      case "delete_task": {
         const updatedTasks = tasks.filter((task, idx) => action.index !== idx);
         return updatedTasks;
      }
      case "add_task": {
         // define a new task object
         const newTask = {
            completed: false, // new tasks are incomplete
            description: action.description,
         };

         // append this task to the taskList state
         const updatedTasks = [...tasks, newTask]; // spread operator copies array
         return updatedTasks;
      }
      case "update_task": {
         // the map function takes an array and applies logic to every item \
         // returning a new item for each item
         const { index, field, value } = action;

         const updatedTasks = tasks.map((task, idx) => {
            if (index == idx) {
               return { ...task, [field]: value };
            }
            return task;
         });

         return updatedTasks;
      }
   }
};
