# Quick Start Guide - Three-Panel Quiz System

## 🚀 Quick Setup (5 minutes)

### Step 1: Start MongoDB
```bash
mongod
```
Keep this running in a separate terminal.

### Step 2: Setup Backend

```bash
cd backend
npm install  # If not already installed
npm run seed # Creates test users and sample data
npm start    # Starts on http://localhost:5000
```

### Step 3: Setup Frontend

Open a new terminal:
```bash
cd frontend
npm install  # If not already installed
npm run dev  # Starts on http://localhost:5173
```

### Step 4: Login & Explore

Open http://localhost:5173 in your browser

---

## 👥 Test Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@test.com | admin123 |
| **Teacher** | teacher@test.com | teacher123 |
| **Student** | student@test.com | student123 |

---

## 📋 What You Can Do

### 🔐 Admin Panel
**URL:** http://localhost:5173/admin

1. **Dashboard**
   - View system statistics
   - See total users, teachers, students
   - Monitor quizzes and submissions

2. **User Management**
   - Change user roles
   - Delete users
   - View all registered users

### 👨‍🏫 Teacher Panel
**URL:** http://localhost:5173/teacher

1. **Question Bank**
   - Create MCQ questions
   - Create Coding questions
   - View/Delete your questions

2. **Quiz Management**
   - Schedule new quizzes
   - Select questions for quizzes
   - Set quiz duration and marks
   - Delete quizzes

### 👨‍🎓 Student Panel
**URL:** http://localhost:5173/student

1. **Take Quizzes**
   - View available quizzes
   - Start quiz attempt
   - Answer MCQ questions
   - Write code solutions
   - Submit quiz

2. **View Results**
   - Check submission results
   - See scores and percentages
   - View past attempts

---

## 🎯 Try This Workflow

### As a Teacher:
1. Login with teacher@test.com / teacher123
2. Go to "My Questions" tab
3. Click "Import New Question"
4. Create a new MCQ question:
   - Title: "What is React?"
   - Options: "JavaScript Library", "Framework", "Language", "Database"
   - Correct Answer: Option 1
5. Go to "My Quizzes" tab
6. Click "Schedule New Quiz"
7. Create a quiz with the questions you created
8. Set schedule date to tomorrow

### As a Student:
1. Login with student@test.com / student123
2. See the quiz in "Available Quizzes"
3. Click "Start Quiz"
4. Answer the questions
5. Click "Submit Quiz"
6. Check results in "My Results" tab

### As an Admin:
1. Login with admin@test.com / admin123
2. View Dashboard to see statistics
3. Go to "Manage Users"
4. Change a user's role (e.g., Student → Teacher)
5. Delete a test user

---

## 🔧 Available npm Scripts

### Backend
```bash
npm start      # Start the server
npm run dev    # Start with auto-reload
npm run seed   # Seed database with test data
```

### Frontend
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run ESLint
npm run preview # Preview production build
```

---

## 📱 System Architecture

```
┌─────────────────────────────────────────┐
│         React Frontend (Vite)           │
│  ┌──────────┬──────────┬──────────┐     │
│  │  Admin   │ Teacher  │ Student  │     │
│  │  Panel   │  Panel   │  Panel   │     │
│  └──────────┴──────────┴──────────┘     │
└─────────────────────────────────────────┘
              ↓ HTTP (Axios)
┌─────────────────────────────────────────┐
│    Express.js Backend (Node.js)         │
│  ┌────────┬──────────┬──────────┐       │
│  │ Auth   │ Admin    │ Teacher  │       │
│  │ Routes │ Routes   │ Routes   │       │
│  └────────┴──────────┴──────────┘       │
└─────────────────────────────────────────┘
              ↓ Mongoose ODM
┌─────────────────────────────────────────┐
│        MongoDB Database                 │
│  ┌───────┬──────────┬──────┬────────┐  │
│  │ Users │Questions │Tests │Results │  │
│  └───────┴──────────┴──────┴────────┘  │
└─────────────────────────────────────────┘
```

---

## ⚠️ Troubleshooting

### MongoDB Connection Error
**Problem:** "MongooseServerSelectionError"
**Solution:** Make sure `mongod` is running
```bash
# Windows
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
**Problem:** Port 5000 or 5173 is already in use
**Solution:** 
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Data Not Showing
**Problem:** Database is empty
**Solution:** Run seed script again
```bash
cd backend
npm run seed
```

### CORS Error
**Problem:** Frontend can't communicate with backend
**Solution:** Make sure backend is running on port 5000 and is started before frontend

---

## 📚 Documentation Files

- **MONGODB_SETUP.md** - MongoDB configuration guide
- **THREE_PANEL_SYSTEM.md** - Complete system documentation
- **IMPLEMENTATION_SUMMARY.md** - Technical implementation details

---

## 🎓 Learning Path

1. **Start as Admin**
   - Understand user management
   - View statistics dashboard

2. **Switch to Teacher**
   - Create different question types
   - Schedule multiple quizzes
   - Understand quiz management

3. **Try as Student**
   - Take a quiz
   - Experience the exam interface
   - Check results

4. **Explore Backend**
   - Check MongoDB data in MongoDB Compass
   - Review API responses in browser console
   - Look at database models in `backend/models/`

---

## 🆘 Need Help?

1. Check the error message in browser console (F12)
2. Check backend server logs
3. Verify MongoDB is running
4. Make sure all dependencies are installed: `npm install`
5. Clear browser cache and hard refresh (Ctrl+Shift+R)

---

## 🎉 You're Ready!

Your three-panel quiz system is now running. Start exploring and creating content!

Happy Testing! 🎓

