# Todo List

A dynamic, object-oriented task management web application built as part of the Full-Stack JavaScript curriculum from [The Odin Project](https://theodinproject.com). This project focuses heavily on DOM manipulation, the Single Responsibility Principle (SRP), and modular JavaScript architecture.

## Features

* **List Management:** Create and delete isolated environments (lists) for different project scopes.
* **Task CRUD Operations:** Add, view, edit, and delete tasks within specific lists.
* **Subtask Handling:** Granular control over complex tasks via checklist integration.
* **Priority Levels:** Visual indicators for High, Medium, and Low priority assignments.
* **Persistent Storage:** Real-time state saving utilizing the browser's `localStorage` API to ensure data retention across sessions.

## Technical Implementation

The application is structured using ES6 Modules to enforce separation of concerns:

* **Model (`collection.js`, `todo.js`):** Handles data encapsulation, object creation, and state mutation algorithms.
* **View (`gui.js`):** Strictly responsible for rendering the UI and reflecting the current state of the application.
* **Controller (`event_master.js`):** Intercepts user inputs, delegates logic execution to the Model, and triggers UI updates via View callbacks.

## Usage Guide

1. **Adding a List:** Click the `Add List` button in the header. Enter a unique name for your project scope.
2. **Managing Tasks:** * Click on a specific List card's upper section (colored) to expand it and view options.
    * Select `Add Task` to define a new todo item with its corresponding title, description, due date, and priority level.
3. **Task Operations:**
    * **Complete:** Click the checkbox next to a task.
    * **Edit:** Click directly on a task's property (Title, Description, Due Date, or Priority) to open inline editing options. `Shift + Click` on the task's property to close the inline editing options.
    * **Delete:** `Ctrl + Click` on a specific task row to remove it entirely.
4. **Subtasks:** Use the `Add Subtask` button inside a specific task to break down complex objectives. Similar to main tasks, use `Shift + Click` to edit and `Ctrl + Click` to delete.

## Installation & Setup

To run this project locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Bether12/todo-list.git
   ```

2. Navigate to the project directory:

    ```bash
    cd todo-list
    ```

3. Install dependencies:

    ```bash
    npm install
    ```

4. Build the assets:

    ```bash
    npm run build
    ```

5. Open `dist/index.html` in your preferred web browser.

## Live Page

* [Test the app](https://bether12.github.io/todo-list/)

## Screenshots

* Page look and feel:

    ![Default list](./screenshots/page.png)

* Dialog for adding tasks:

    ![Task dialog](./screenshots/add_task.png)

## Future Optimizations

* Implementation of targeted DOM mutation to avoid full-tree reflows upon state changes.

* Refactoring UI generation into a Factory pattern to adhere more strictly to DRY principles.
