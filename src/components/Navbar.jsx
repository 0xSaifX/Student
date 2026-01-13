import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, LogOut, Home, Calendar, Bell, FileText, Users, BookOpen } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-nuk text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="font-bold text-lg sm:text-xl">NUK Campus</span>
            </Link>
            <span className="hidden sm:inline ml-2 sm:ml-4 text-xs sm:text-sm opacity-90">Northwest University Kano</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="flex items-center space-x-1 hover:opacity-80 transition">
                  <Home className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                <Link to="/timetable" className="flex items-center space-x-1 hover:opacity-80 transition">
                  <Calendar className="h-4 w-4" />
                  <span>Timetable</span>
                </Link>
                <Link to="/announcements" className="flex items-center space-x-1 hover:opacity-80 transition">
                  <Bell className="h-4 w-4" />
                  <span>Announcements</span>
                </Link>
                <Link to="/assignments" className="flex items-center space-x-1 hover:opacity-80 transition">
                  <FileText className="h-4 w-4" />
                  <span>Assignments</span>
                </Link>
                <Link to="/attendance" className="flex items-center space-x-1 hover:opacity-80 transition">
                  <Users className="h-4 w-4" />
                  <span>Attendance</span>
                </Link>
                <Link to="/courses" className="flex items-center space-x-1 hover:opacity-80 transition">
                  <BookOpen className="h-4 w-4" />
                  <span>Courses</span>
                </Link>
                <div className="flex items-center space-x-2 ml-4 pl-4 border-l border-white/20">
                  <span className="text-sm">{user?.firstName} {user?.lastName}</span>
                  <span className="text-xs opacity-75">({user?.role})</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 hover:opacity-80 transition ml-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:opacity-80 transition">Login</Link>
                <Link to="/register" className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-nuk-dark">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/timetable"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Timetable
                </Link>
                <Link
                  to="/announcements"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Announcements
                </Link>
                <Link
                  to="/assignments"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Assignments
                </Link>
                <Link
                  to="/attendance"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Attendance
                </Link>
                <Link
                  to="/courses"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Courses
                </Link>
                <div className="border-t border-white/20 mt-2 pt-2">
                  <div className="px-3 py-2 text-sm">
                    {user?.firstName} {user?.lastName} ({user?.role})
                  </div>
                  <button
                    onClick={() => {
                      handleLogout()
                      setMobileMenuOpen(false)
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md hover:bg-white/10"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
