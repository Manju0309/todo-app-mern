# 📝 MERN Todo App

A full-stack Todo application built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js) with authentication, dark mode, and a clean modern UI inspired by Microsoft To Do.

---

## 🚀 Features

- User registration and login using **JWT authentication**
- Secure password hashing with **bcrypt**
- Create, read, update, and delete (CRUD) todos
- User-specific todos (each user sees only their own tasks)
- Mark tasks as completed
- **Dark mode** with persistent theme (localStorage)
- **Toast notifications** for better UX
- **Loader animations** while fetching data
- Clean, responsive, card-based UI

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- CSS
- react-toastify

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

---

## 📂 Project Structure

todo-app-mern/
│
├── client/ # React frontend
├── server/ # Node + Express backend
└── README.md

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/todo-app-mern.git
2️⃣ Backend setup
bash
Copy code
cd server
npm install
Create a .env file in the server folder:

env
Copy code
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Start backend:

bash
Copy code
npm start
3️⃣ Frontend setup
bash
Copy code
cd client
npm install
npm start
The app will open at:

arduino
Copy code
http://localhost:3000
✨ Future Improvements
Deployment (Vercel / Render)

Drag-and-drop todos

Due dates and reminders

Profile management

👩‍💻 Author
Manjusree
🔗 GitHub: https://github.com/manju0309

