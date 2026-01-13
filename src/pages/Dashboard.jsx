import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { coursesAPI, announcementsAPI, assignmentsAPI } from '../data/api'
import { Link } from 'react-router-dom'
import { Calendar, Bell, FileText, Users, BookOpen, Clock, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { user, isStudent, isLecturer } = useAuth()
  const [stats, setStats] = useState({
    courses: 0,
    announcements: 0,
    assignments: 0,
    upcomingAssignments: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [coursesRes, announcementsRes, assignmentsRes] = await Promise.all([
        coursesAPI.getAll(),
        announcementsAPI.getAll(),
        assignmentsAPI.getUpcoming()
      ])

      setStats({
        courses: coursesRes.count || 0,
        announcements: announcementsRes.count || 0,
        assignments: assignmentsRes.count || 0,
        upcomingAssignments: assignmentsRes.assignments?.slice(0, 5) || []
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-nuk"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
           Hi {user?.firstName || 'there'}, Welcome to your Dashboard!
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2">
            {isStudent ? 'Student' : 'Lecturer'} Dashboard - Northwest University Kano
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Link to="/courses" className="card hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Courses</p>
                <p className="text-2xl sm:text-3xl font-bold text-nuk">{stats.courses}</p>
              </div>
              <BookOpen className="h-10 w-10 sm:h-12 sm:w-12 text-nuk opacity-20" />
            </div>
          </Link>

          <Link to="/announcements" className="card hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Announcements</p>
                <p className="text-2xl sm:text-3xl font-bold text-nuk">{stats.announcements}</p>
              </div>
              <Bell className="h-10 w-10 sm:h-12 sm:w-12 text-nuk opacity-20" />
            </div>
          </Link>

          <Link to="/assignments" className="card hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Assignments</p>
                <p className="text-2xl sm:text-3xl font-bold text-nuk">{stats.assignments}</p>
              </div>
              <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-nuk opacity-20" />
            </div>
          </Link>

          <Link to="/timetable" className="card hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Timetable</p>
                <p className="text-2xl sm:text-3xl font-bold text-nuk">View</p>
              </div>
              <Calendar className="h-10 w-10 sm:h-12 sm:w-12 text-nuk opacity-20" />
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="card">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {isLecturer && (
                <>
                  <Link
                    to="/courses"
                    className="block w-full btn-primary text-center"
                  >
                    Create New Course
                  </Link>
                  <Link
                    to="/announcements"
                    className="block w-full btn-primary text-center"
                  >
                    Post Announcement
                  </Link>
                  <Link
                    to="/assignments"
                    className="block w-full btn-primary text-center"
                  >
                    Create Assignment
                  </Link>
                  <Link
                    to="/attendance"
                    className="block w-full btn-primary text-center"
                  >
                    Mark Attendance
                  </Link>
                </>
              )}
              {isStudent && (
                <>
                  <Link
                    to="/courses"
                    className="block w-full btn-primary text-center"
                  >
                    Browse Courses
                  </Link>
                  <Link
                    to="/timetable"
                    className="block w-full btn-primary text-center"
                  >
                    View Timetable
                  </Link>
                  <Link
                    to="/assignments"
                    className="block w-full btn-primary text-center"
                  >
                    View Assignments
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Upcoming Assignments */}
          <div className="card">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Upcoming Assignments</h2>
            {stats.upcomingAssignments.length > 0 ? (
              <div className="space-y-3">
                {stats.upcomingAssignments.map((assignment) => (
                  <div
                    key={assignment._id}
                    className="border-l-4 border-nuk pl-4 py-2 bg-gray-50 rounded"
                  >
                    <h3 className="font-medium">{assignment.title}</h3>
                    <p className="text-sm text-gray-600">
                      {assignment.course?.courseCode}
                    </p>
                    <div className="flex items-center mt-1 text-sm text-red-600">
                      <Clock className="h-4 w-4 mr-1" />
                      Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No upcoming assignments</p>
            )}
          </div>
        </div>

        {/* Today's Classes */}
        <div className="card">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Today's Classes</h2>
          <Link to="/timetable" className="btn-primary inline-block text-sm sm:text-base">
            View Full Timetable
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
