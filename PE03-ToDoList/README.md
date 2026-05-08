# Input

The user enters a ToDo description into the input field. The program also receives user actions, such as clicking the “Add Task” button or clicking the “Delete” button next to a task.

# Process

The React app uses the `useState` hook to manage both the current input text and the list of ToDo items. When the user clicks “Add Task,” the program checks that the input is not empty, creates a new ToDo object, and adds it to the list. The `.map()` function is used to display each ToDo item dynamically. Each task is shown through a separate `TodoItem` component, while the full list is handled by the `TodoList` component. When the user clicks “Delete,” the program filters out the selected task from the state.

# Output

The output is an updated ToDo list displayed on the screen. New tasks appear after they are added, and deleted tasks are removed immediately from the list.