// Mock API service that mimics backend API using localStorage
import {
  initializeStorage,
  getUsers,
  saveUsers,
  addUser,
  getCourses,
  saveCourses,
  addCourse,
  updateCourse,
  getAnnouncements,
  saveAnnouncements,
  addAnnouncement,
  getAssignments,
  saveAssignments,
  addAssignment,
  updateAssignment,
  getAttendance,
  addAttendance,
  getCurrentUser,
  setCurrentUser,
  generateId
} from './storage'

// Initialize on import
initializeStorage()

// Simulate API delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

// Auth API
export const authAPI = {
  async register(userData) {
    await delay()
    
    const users = getUsers()
    
    // Check if user exists
    if (users.find(u => u.email === userData.email)) {
      throw new Error('User already exists')
    }
    
    // Check if studentId exists (for students)
    if (userData.role === 'student' && userData.studentId) {
      if (users.find(u => u.studentId === userData.studentId)) {
        throw new Error('Student ID already exists')
      }
    }
    
    // Create user
    const newUser = {
      _id: generateId(),
      ...userData,
      password: userData.password, // In real app, this would be hashed
      courses: [],
      enrolledCourses: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    addUser(newUser)
    
    // Return user without password
    const { password, ...userWithoutPassword } = newUser
    setCurrentUser(userWithoutPassword)
    
    return {
      success: true,
      token: 'mock-token-' + newUser._id,
      user: userWithoutPassword
    }
  },
  
  async login(email, password) {
    await delay()
    
    const users = getUsers()
    const user = users.find(u => u.email === email && u.password === password)
    
    if (!user) {
      throw new Error('Invalid credentials')
    }
    
    const { password: _, ...userWithoutPassword } = user
    setCurrentUser(userWithoutPassword)
    
    return {
      success: true,
      token: 'mock-token-' + user._id,
      user: userWithoutPassword
    }
  },
  
  async getMe() {
    await delay()
    const user = getCurrentUser()
    if (!user) {
      throw new Error('Not authenticated')
    }
    
    // Get fresh user data
    const users = getUsers()
    const fullUser = users.find(u => u._id === user._id)
    if (!fullUser) {
      throw new Error('User not found')
    }
    
    const { password, ...userWithoutPassword } = fullUser
    return { user: userWithoutPassword }
  }
}

// Courses API
export const coursesAPI = {
  async getAll() {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser) throw new Error('Not authenticated')
    
    const courses = getCourses()
    
    if (currentUser.role === 'lecturer') {
      return {
        success: true,
        count: courses.filter(c => c.lecturer === currentUser._id).length,
        courses: courses.filter(c => c.lecturer === currentUser._id).map(c => ({
          ...c,
          lecturer: { _id: currentUser._id, firstName: currentUser.firstName, lastName: currentUser.lastName, email: currentUser.email }
        }))
      }
    } else {
      // Students see courses they're enrolled in
      const userCourses = courses.filter(c => c.students?.includes(currentUser._id))
      return {
        success: true,
        count: userCourses.length,
        courses: userCourses
      }
    }
  },
  
  async getById(id) {
    await delay()
    const course = getCourses().find(c => c._id === id)
    if (!course) throw new Error('Course not found')
    return { success: true, course }
  },
  
  async create(courseData) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'lecturer') {
      throw new Error('Only lecturers can create courses')
    }
    
    const courses = getCourses()
    if (courses.find(c => c.courseCode === courseData.courseCode.toUpperCase())) {
      throw new Error('Course code already exists')
    }
    
    const newCourse = {
      _id: generateId(),
      courseCode: courseData.courseCode.toUpperCase(),
      courseName: courseData.courseName,
      description: courseData.description || '',
      lecturer: currentUser._id,
      department: courseData.department || '',
      faculty: courseData.faculty || '',
      level: courseData.level || '100',
      credits: courseData.credits || 3,
      students: [],
      schedule: courseData.schedule || [],
      createdAt: new Date().toISOString()
    }
    
    addCourse(newCourse)
    
    return {
      success: true,
      course: {
        ...newCourse,
        lecturer: { _id: currentUser._id, firstName: currentUser.firstName, lastName: currentUser.lastName, email: currentUser.email }
      }
    }
  },
  
  async enroll(courseId) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'student') {
      throw new Error('Only students can enroll')
    }
    
    const courses = getCourses()
    const course = courses.find(c => c._id === courseId)
    if (!course) throw new Error('Course not found')
    
    if (course.students?.includes(currentUser._id)) {
      throw new Error('Already enrolled in this course')
    }
    
    course.students = course.students || []
    course.students.push(currentUser._id)
    saveCourses(courses)
    
    // Update user's enrolled courses
    const users = getUsers()
    const user = users.find(u => u._id === currentUser._id)
    if (user) {
      user.enrolledCourses = user.enrolledCourses || []
      user.enrolledCourses.push({
        course: courseId,
        enrolledAt: new Date().toISOString()
      })
      saveUsers(users)
      setCurrentUser({ ...currentUser, enrolledCourses: user.enrolledCourses })
    }
    
    return { success: true, message: 'Successfully enrolled in course', course }
  }
}

// Announcements API
export const announcementsAPI = {
  async getAll() {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser) throw new Error('Not authenticated')
    
    const announcements = getAnnouncements()
    const courses = getCourses()
    
    let filteredAnnouncements = []
    
    if (currentUser.role === 'lecturer') {
      const lecturerCourses = courses.filter(c => c.lecturer === currentUser._id)
      const courseIds = lecturerCourses.map(c => c._id)
      filteredAnnouncements = announcements.filter(a => courseIds.includes(a.course))
    } else {
      const userCourses = courses.filter(c => c.students?.includes(currentUser._id))
      const courseIds = userCourses.map(c => c._id)
      filteredAnnouncements = announcements.filter(a => courseIds.includes(a.course))
    }
    
    // Populate author and course
    const populated = filteredAnnouncements.map(a => {
      const author = getUsers().find(u => u._id === a.author)
      const course = courses.find(c => c._id === a.course)
      return {
        ...a,
        author: author ? { _id: author._id, firstName: author.firstName, lastName: author.lastName, email: author.email } : null,
        course: course ? { _id: course._id, courseCode: course.courseCode, courseName: course.courseName } : null
      }
    })
    
    return {
      success: true,
      count: populated.length,
      announcements: populated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  },
  
  async create(announcementData) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'lecturer') {
      throw new Error('Only lecturers can create announcements')
    }
    
    const courses = getCourses()
    const course = courses.find(c => c._id === announcementData.course)
    if (!course) throw new Error('Course not found')
    if (course.lecturer !== currentUser._id) {
      throw new Error('Not authorized to post in this course')
    }
    
    const newAnnouncement = {
      _id: generateId(),
      title: announcementData.title,
      content: announcementData.content,
      author: currentUser._id,
      course: announcementData.course,
      priority: announcementData.priority || 'medium',
      attachments: announcementData.attachments || [],
      readBy: [],
      createdAt: new Date().toISOString()
    }
    
    addAnnouncement(newAnnouncement)
    
    return {
      success: true,
      message: 'Announcement created and students notified',
      announcement: {
        ...newAnnouncement,
        author: { _id: currentUser._id, firstName: currentUser.firstName, lastName: currentUser.lastName, email: currentUser.email },
        course: { _id: course._id, courseCode: course.courseCode, courseName: course.courseName }
      }
    }
  }
}

// Assignments API
export const assignmentsAPI = {
  async getAll() {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser) throw new Error('Not authenticated')
    
    const assignments = getAssignments()
    const courses = getCourses()
    
    let filteredAssignments = []
    
    if (currentUser.role === 'lecturer') {
      filteredAssignments = assignments.filter(a => a.lecturer === currentUser._id)
    } else {
      const userCourses = courses.filter(c => c.students?.includes(currentUser._id))
      const courseIds = userCourses.map(c => c._id)
      filteredAssignments = assignments.filter(a => courseIds.includes(a.course))
    }
    
    // Populate course and lecturer
    const populated = filteredAssignments.map(a => {
      const course = courses.find(c => c._id === a.course)
      const lecturer = getUsers().find(u => u._id === a.lecturer)
      return {
        ...a,
        course: course ? { _id: course._id, courseCode: course.courseCode, courseName: course.courseName } : null,
        lecturer: lecturer ? { _id: lecturer._id, firstName: lecturer.firstName, lastName: lecturer.lastName, email: lecturer.email } : null
      }
    })
    
    return {
      success: true,
      count: populated.length,
      assignments: populated.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    }
  },
  
  async getUpcoming() {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser) throw new Error('Not authenticated')
    
    const result = await this.getAll()
    const now = new Date()
    const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000)
    
    const upcoming = result.assignments.filter(a => {
      const dueDate = new Date(a.dueDate)
      return dueDate >= now && dueDate <= threeDaysFromNow
    })
    
    return {
      success: true,
      count: upcoming.length,
      assignments: upcoming
    }
  },
  
  async create(assignmentData) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'lecturer') {
      throw new Error('Only lecturers can create assignments')
    }
    
    const courses = getCourses()
    const course = courses.find(c => c._id === assignmentData.course)
    if (!course) throw new Error('Course not found')
    if (course.lecturer !== currentUser._id) {
      throw new Error('Not authorized to create assignment for this course')
    }
    
    const newAssignment = {
      _id: generateId(),
      title: assignmentData.title,
      description: assignmentData.description,
      course: assignmentData.course,
      lecturer: currentUser._id,
      dueDate: assignmentData.dueDate,
      maxScore: assignmentData.maxScore || 100,
      attachments: assignmentData.attachments || [],
      submissions: [],
      reminderSent: false,
      createdAt: new Date().toISOString()
    }
    
    addAssignment(newAssignment)
    
    return {
      success: true,
      message: 'Assignment created',
      assignment: {
        ...newAssignment,
        course: { _id: course._id, courseCode: course.courseCode, courseName: course.courseName },
        lecturer: { _id: currentUser._id, firstName: currentUser.firstName, lastName: currentUser.lastName, email: currentUser.email }
      }
    }
  },
  
  async submit(assignmentId, fileData) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'student') {
      throw new Error('Only students can submit assignments')
    }
    
    const assignments = getAssignments()
    const assignment = assignments.find(a => a._id === assignmentId)
    if (!assignment) throw new Error('Assignment not found')
    
    if (assignment.submissions.find(s => s.student === currentUser._id)) {
      throw new Error('Assignment already submitted')
    }
    
    const now = new Date()
    const isLate = now > new Date(assignment.dueDate)
    
    assignment.submissions.push({
      student: currentUser._id,
      file: fileData,
      submittedAt: now.toISOString(),
      score: null,
      feedback: null,
      status: isLate ? 'late' : 'submitted'
    })
    
    saveAssignments(assignments)
    
    return {
      success: true,
      message: isLate ? 'Assignment submitted (late)' : 'Assignment submitted successfully',
      assignment
    }
  }
}

// Attendance API
export const attendanceAPI = {
  async generateQR(courseId, venue) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'lecturer') {
      throw new Error('Only lecturers can generate QR codes')
    }
    
    const courses = getCourses()
    const course = courses.find(c => c._id === courseId)
    if (!course) throw new Error('Course not found')
    if (course.lecturer !== currentUser._id) {
      throw new Error('Not authorized')
    }
    
    const qrData = {
      courseId,
      lecturerId: currentUser._id,
      timestamp: Date.now()
    }
    
    const attendance = {
      _id: generateId(),
      course: courseId,
      lecturer: currentUser._id,
      date: new Date().toISOString(),
      attendanceType: 'qr',
      venue: venue || 'TBA',
      notes: '',
      qrCode: {
        code: JSON.stringify({ ...qrData, attendanceId: null }),
        expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        isActive: true
      },
      students: [],
      createdAt: new Date().toISOString()
    }
    
    // Update QR code with attendance ID
    attendance.qrCode.code = JSON.stringify({ ...qrData, attendanceId: attendance._id })
    
    addAttendance(attendance)
    
    return {
      success: true,
      attendance: {
        id: attendance._id,
        qrCode: attendance.qrCode.code,
        qrCodeImage: attendance.qrCode.code, // For QRCodeSVG component
        expiresAt: attendance.qrCode.expiresAt,
        venue: attendance.venue
      }
    }
  },
  
  async scanQR(qrCode) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'student') {
      throw new Error('Only students can scan QR codes')
    }
    
    let qrData
    try {
      qrData = JSON.parse(qrCode)
    } catch {
      throw new Error('Invalid QR code')
    }
    
    const attendanceList = getAttendance()
    const attendance = attendanceList.find(a => a._id === qrData.attendanceId)
    
    if (!attendance) throw new Error('Attendance session not found')
    
    if (!attendance.qrCode.isActive || new Date() > new Date(attendance.qrCode.expiresAt)) {
      throw new Error('QR code has expired')
    }
    
    const courses = getCourses()
    const course = courses.find(c => c._id === attendance.course)
    if (!course || !course.students?.includes(currentUser._id)) {
      throw new Error('Not enrolled in this course')
    }
    
    if (attendance.students.find(s => s.student === currentUser._id)) {
      throw new Error('Attendance already marked')
    }
    
    attendance.students.push({
      student: currentUser._id,
      status: 'present',
      markedAt: new Date().toISOString(),
      method: 'qr'
    })
    
    const allAttendance = getAttendance()
    const index = allAttendance.findIndex(a => a._id === attendance._id)
    if (index !== -1) {
      allAttendance[index] = attendance
      const { saveAttendance } = await import('./storage')
      saveAttendance(allAttendance)
    }
    
    return {
      success: true,
      message: 'Attendance marked successfully',
      attendance: {
        id: attendance._id,
        course: course.courseCode,
        date: attendance.date
      }
    }
  },
  
  async oneClick(courseId, venue) {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'lecturer') {
      throw new Error('Only lecturers can use one-click attendance')
    }
    
    const courses = getCourses()
    const course = courses.find(c => c._id === courseId)
    if (!course) throw new Error('Course not found')
    if (course.lecturer !== currentUser._id) {
      throw new Error('Not authorized')
    }
    
    const students = course.students || []
    const attendance = {
      _id: generateId(),
      course: courseId,
      lecturer: currentUser._id,
      date: new Date().toISOString(),
      attendanceType: 'one-click',
      venue: venue || 'TBA',
      notes: '',
      students: students.map(studentId => ({
        student: studentId,
        status: 'present',
        markedAt: new Date().toISOString(),
        method: 'one-click'
      })),
      createdAt: new Date().toISOString()
    }
    
    addAttendance(attendance)
    
    return {
      success: true,
      message: `Attendance marked for ${students.length} students`,
      attendance
    }
  }
}

// Timetable API
export const timetableAPI = {
  async getAll() {
    await delay()
    const currentUser = getCurrentUser()
    if (!currentUser) throw new Error('Not authenticated')
    
    const courses = getCourses()
    const users = getUsers()
    let timetable = []
    
    if (currentUser.role === 'student') {
      const userCourses = courses.filter(c => c.students?.includes(currentUser._id))
      
      for (const course of userCourses) {
        if (course.schedule) {
          const lecturer = users.find(u => u._id === course.lecturer)
          for (const schedule of course.schedule) {
            timetable.push({
              courseCode: course.courseCode,
              courseName: course.courseName,
              lecturer: lecturer ? {
                name: `${lecturer.firstName} ${lecturer.lastName}`,
                email: lecturer.email
              } : null,
              day: schedule.day,
              startTime: schedule.startTime,
              endTime: schedule.endTime,
              venue: schedule.venue || 'TBA',
              credits: course.credits
            })
          }
        }
      }
    } else if (currentUser.role === 'lecturer') {
      const lecturerCourses = courses.filter(c => c.lecturer === currentUser._id)
      
      for (const course of lecturerCourses) {
        if (course.schedule) {
          for (const schedule of course.schedule) {
            timetable.push({
              courseCode: course.courseCode,
              courseName: course.courseName,
              day: schedule.day,
              startTime: schedule.startTime,
              endTime: schedule.endTime,
              venue: schedule.venue || 'TBA',
              credits: course.credits,
              studentCount: course.students?.length || 0
            })
          }
        }
      }
    }
    
    // Sort by day and time
    const dayOrder = { 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5, 'Saturday': 6 }
    timetable.sort((a, b) => {
      if (dayOrder[a.day] !== dayOrder[b.day]) {
        return dayOrder[a.day] - dayOrder[b.day]
      }
      return a.startTime.localeCompare(b.startTime)
    })
    
    // Group by day
    const groupedTimetable = {}
    timetable.forEach(item => {
      if (!groupedTimetable[item.day]) {
        groupedTimetable[item.day] = []
      }
      groupedTimetable[item.day].push(item)
    })
    
    return {
      success: true,
      timetable: groupedTimetable,
      flatTimetable: timetable
    }
  },
  
  async getToday() {
    await delay()
    const result = await this.getAll()
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
    const todayClasses = result.flatTimetable.filter(item => item.day === today)
    
    return {
      success: true,
      day: today,
      classes: todayClasses.sort((a, b) => a.startTime.localeCompare(b.startTime))
    }
  }
}
