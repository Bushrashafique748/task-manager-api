# 📝 Task Manager API

A professional RESTful API built to manage daily tasks. This project serves as a demonstration of my skills in **Node.js, Express.js, and MongoDB Atlas**.

## 🚀 Features
- **Full CRUD:** Create, Read, Update, and Delete tasks.
- **Cloud Database:** Integrated with MongoDB Atlas.
- **Timestamps:** Automatic tracking of task creation and updates.
- **Data Validation:** Schema-based validation using Mongoose.

## 🛠️ Tech Stack
- **Backend:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Cloud)
- **ODM:** Mongoose
- **Testing Tool:** Postman

## 📂 Project Structure
- `models/`: Database schema definitions.
- `routes/`: API endpoint definitions.
- `config/`: Database connection settings.
- `server.js`: Main entry point of the application.

## 🔗 API Endpoints (Test via Postman)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| PUT | `/api/tasks/:id` | Update task status (Complete/Incomplete) |
| DELETE | `/api/tasks/:id` | Remove a task |

---
*Created as part of my Backend Development portfolio.*