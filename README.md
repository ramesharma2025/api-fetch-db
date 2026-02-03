# User Management CRUD App – Student Guidelines

This project is a **User Management CRUD application** built using **Vanilla JavaScript (ES6 modules)**, **JSON Server** for backend, and a **modern UI**. It allows users to **Add, Edit, Delete, and View data** with dynamic forms, a department dropdown, and persistent storage. It is designed as a learning project for students to practice **full CRUD operations, modern JavaScript, and API handling**.

---

## Features

- Add new users with **Name, Email, Job, and Department** fields
- Edit existing users; form automatically populates for editing
- Delete users from the table and database
- Dynamic **Add User / Update User** button behavior
- Department dropdown with predefined options: **Engineering, Design, Operations**
- Persistent data storage with **JSON Server**
- Modern JavaScript: **ES6 modules, async/await, fetch API**
- Responsive and clean UI with header, footer, form on left, table on right

---

## Project Structure

**File Descriptions:**

- `index.html`: Contains the layout of the application.
- `script.js`: Handles all frontend interactions, dynamic table rendering, form reset, and button switching.
- `method.js`: Encapsulates API calls to JSON Server (GET, POST, PUT, DELETE).
- `db.json`: Stores initial user data and persists CRUD operations.

---

## JSON Server Setup

**Database file (`db.json`) sample content:**

```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "job": "Developer",
      "department": "Engineering"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "job": "Designer",
      "department": "Design"
    },
    {
      "id": 3,
      "name": "Alice Brown",
      "email": "alice@example.com",
      "job": "Manager",
      "department": "Operations"
    }
  ]
}

npm install -g json-server

Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned //script execution error,

json-server --watch db.json --port 3000

Endpoints:
http://localhost:3000/users


```
