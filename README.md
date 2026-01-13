# NUK Campus App - Frontend Only (JSON Storage)

This version uses **localStorage** for data storage instead of a backend server. Perfect for testing and development without setting up MongoDB or a backend server!

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run the App

```bash
npm run dev
```

The app will be available at **http://localhost:3000**

That's it! No backend setup needed! 🎉

## 📝 How It Works

- **Data Storage**: All data is stored in browser's `localStorage` as JSON
- **No Backend Required**: Everything works client-side
- **Persistent**: Data persists across browser sessions
- **Easy Testing**: Perfect for testing the UI and features

## 🎯 Features

All features work exactly the same as the full-stack version:

- ✅ User Registration & Login (Student/Lecturer)
- ✅ Course Management
- ✅ Timetable View
- ✅ Announcements
- ✅ Assignments
- ✅ Attendance Tracking (QR Code)
- ✅ Offline Support

## 🔄 Data Management

Data is stored in browser localStorage with these keys:
- `nuk_users` - All registered users
- `nuk_courses` - All courses
- `nuk_announcements` - All announcements
- `nuk_assignments` - All assignments
- `nuk_attendance` - All attendance records
- `nuk_current_user` - Currently logged in user

## 🧪 Testing

1. **Register as a Lecturer:**
   - Go to Register
   - Select "Lecturer" role
   - Create an account

2. **Create a Course:**
   - Go to Courses
   - Click "New Course"
   - Fill in course details

3. **Register as a Student:**
   - Logout
   - Register with "Student" role
   - Login

4. **Enroll in Course:**
   - Go to Courses
   - Click "Enroll" on a course

5. **Test Features:**
   - Create announcements
   - Create assignments
   - Generate QR codes for attendance
   - View timetable

## 🗑️ Clear Data

To reset all data, open browser console and run:
```javascript
localStorage.clear()
```

Then refresh the page.

## 📦 Build for Production

```bash
npm run build
```

The `dist` folder will contain the production build.

## 🔄 Switching to Backend

If you want to use the full backend version later:
1. Set up MongoDB
2. Start the backend server
3. Update `vite.config.js` to add API proxy
4. Replace `src/data/api.js` imports with axios calls

---

**Enjoy testing the app!** All data is stored locally in your browser. 🎉
