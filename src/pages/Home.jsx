import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Calendar, Bell, FileText, Users, BookOpen, Smartphone, Wifi, MessageSquare } from 'lucide-react'

const Home = () => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-nuk to-nuk-dark text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-3 sm:mb-4 px-2">
            NUK Campus Management System
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 opacity-90 px-2">
            Northwest University Kano
          </p>
          <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Streamline your academic journey with our comprehensive campus management platform.
            Built for students and lecturers, designed for real-world use.
          </p>
          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-nuk px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 px-2">Core Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="card text-center">
              <Calendar className="h-12 w-12 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Course Timetable</h3>
              <p className="text-gray-600">
                Personalized timetable per student. Never miss a class again.
              </p>
            </div>
            <div className="card text-center">
              <Bell className="h-12 w-12 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Announcements</h3>
              <p className="text-gray-600">
                One post from lecturer → all students notified instantly.
              </p>
            </div>
            <div className="card text-center">
              <FileText className="h-12 w-12 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Assignments</h3>
              <p className="text-gray-600">
                Post assignments with deadlines. Automatic reminders included.
              </p>
            </div>
            <div className="card text-center">
              <Users className="h-12 w-12 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Attendance</h3>
              <p className="text-gray-600">
                QR code scanning or one-click attendance tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Use Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 px-2">Why NUK Campus?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <Smartphone className="h-16 w-16 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Mobile-First</h3>
              <p className="text-gray-600">
                Designed for mobile devices. Access everything on the go.
              </p>
            </div>
            <div className="text-center">
              <Wifi className="h-16 w-16 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Works Offline</h3>
              <p className="text-gray-600">
                Built to work even with poor internet connectivity.
              </p>
            </div>
            <div className="text-center">
              <MessageSquare className="h-16 w-16 text-nuk mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Replaces WhatsApp</h3>
              <p className="text-gray-600">
                Organized communication. Lecturers control information flow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-12 sm:py-16 md:py-20 bg-nuk text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 px-2">Ready to Get Started?</h2>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 px-2">
              Join Northwest University Kano's digital campus today.
            </p>
            <Link
              to="/register"
              className="bg-white text-nuk px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block text-sm sm:text-base"
            >
              Create Your Account
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

export default Home
