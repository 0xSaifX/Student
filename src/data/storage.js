// Local storage management for JSON data
const STORAGE_KEYS = {
  USERS: 'nuk_users',
  COURSES: 'nuk_courses',
  ANNOUNCEMENTS: 'nuk_announcements',
  ASSIGNMENTS: 'nuk_assignments',
  ATTENDANCE: 'nuk_attendance',
  CURRENT_USER: 'nuk_current_user'
}

// Initialize storage with default data if empty
export const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.COURSES)) {
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS)) {
    localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.ATTENDANCE)) {
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify([]))
  }
}

// Generic storage helpers
export const getStorage = (key) => {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : []
}

export const setStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data))
}

// User storage
export const getUsers = () => getStorage(STORAGE_KEYS.USERS)
export const saveUsers = (users) => setStorage(STORAGE_KEYS.USERS, users)
export const addUser = (user) => {
  const users = getUsers()
  users.push(user)
  saveUsers(users)
  return user
}

// Course storage
export const getCourses = () => getStorage(STORAGE_KEYS.COURSES)
export const saveCourses = (courses) => setStorage(STORAGE_KEYS.COURSES, courses)
export const addCourse = (course) => {
  const courses = getCourses()
  courses.push(course)
  saveCourses(courses)
  return course
}
export const updateCourse = (courseId, updates) => {
  const courses = getCourses()
  const index = courses.findIndex(c => c._id === courseId)
  if (index !== -1) {
    courses[index] = { ...courses[index], ...updates }
    saveCourses(courses)
    return courses[index]
  }
  return null
}

// Announcement storage
export const getAnnouncements = () => getStorage(STORAGE_KEYS.ANNOUNCEMENTS)
export const saveAnnouncements = (announcements) => setStorage(STORAGE_KEYS.ANNOUNCEMENTS, announcements)
export const addAnnouncement = (announcement) => {
  const announcements = getAnnouncements()
  announcements.push(announcement)
  saveAnnouncements(announcements)
  return announcement
}

// Assignment storage
export const getAssignments = () => getStorage(STORAGE_KEYS.ASSIGNMENTS)
export const saveAssignments = (assignments) => setStorage(STORAGE_KEYS.ASSIGNMENTS, assignments)
export const addAssignment = (assignment) => {
  const assignments = getAssignments()
  assignments.push(assignment)
  saveAssignments(assignments)
  return assignment
}
export const updateAssignment = (assignmentId, updates) => {
  const assignments = getAssignments()
  const index = assignments.findIndex(a => a._id === assignmentId)
  if (index !== -1) {
    assignments[index] = { ...assignments[index], ...updates }
    saveAssignments(assignments)
    return assignments[index]
  }
  return null
}

// Attendance storage
export const getAttendance = () => getStorage(STORAGE_KEYS.ATTENDANCE)
export const saveAttendance = (attendance) => setStorage(STORAGE_KEYS.ATTENDANCE, attendance)
export const addAttendance = (attendance) => {
  const attendanceList = getAttendance()
  attendanceList.push(attendance)
  saveAttendance(attendanceList)
  return attendance
}

// Current user
export const getCurrentUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
  return user ? JSON.parse(user) : null
}
export const setCurrentUser = (user) => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user))
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
  }
}

// Generate ID helper
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}
