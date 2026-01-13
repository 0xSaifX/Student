import { useEffect, useState } from 'react'
import { attendanceAPI, coursesAPI } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { QRCodeSVG } from 'qrcode.react'
import { QrCode, Users, CheckCircle, XCircle, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

const Attendance = () => {
  const { isLecturer, isStudent } = useAuth()
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [qrCode, setQrCode] = useState(null)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [showQRScanner, setShowQRScanner] = useState(false)

  useEffect(() => {
    if (isLecturer) {
      fetchCourses()
      fetchAttendanceRecords()
    }
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll()
      setCourses(response.courses || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
    }
  }

  const fetchAttendanceRecords = async () => {
    try {
      setLoading(true)
      // Attendance records can be fetched from storage if needed
      setLoading(false)
    } catch (error) {
      console.error('Error fetching attendance:', error)
      setLoading(false)
    }
  }

  const generateQRCode = async (courseId) => {
    try {
      const response = await attendanceAPI.generateQR(courseId, 'TBA')
      setQrCode(response.attendance)
      toast.success('QR code generated! Students can now scan it.')
    } catch (error) {
      toast.error(error.message || 'Failed to generate QR code')
    }
  }

  const scanQRCode = async (qrData) => {
    try {
      await attendanceAPI.scanQR(qrData)
      toast.success('Attendance marked successfully!')
      setShowQRScanner(false)
    } catch (error) {
      toast.error(error.message || 'Failed to mark attendance')
    }
  }

  const oneClickAttendance = async (courseId) => {
    if (!confirm('Mark all enrolled students as present?')) return

    try {
      const response = await attendanceAPI.oneClick(courseId, 'TBA')
      toast.success(`Attendance marked for ${response.attendance.students.length} students`)
      fetchAttendanceRecords()
    } catch (error) {
      toast.error(error.message || 'Failed to mark attendance')
    }
  }

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Attendance</h1>

        {isLecturer && (
          <>
            {/* QR Code Generation */}
            {qrCode && (
              <div className="card mb-6 sm:mb-8 text-center">
                <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">QR Code for Attendance</h2>
                <div className="bg-white p-2 sm:p-4 rounded-lg inline-block mb-3 sm:mb-4">
                  <QRCodeSVG value={qrCode.qrCode} size={200} className="sm:w-64 sm:h-64" />
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Expires: {new Date(qrCode.expiresAt).toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 mb-4">Venue: {qrCode.venue}</p>
                <button
                  onClick={() => setQrCode(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            )}

            {/* Attendance Actions */}
            <div className="card mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Mark Attendance</h2>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Course
                  </label>
                  <select
                    id="courseSelect"
                    className="input-field"
                    onChange={(e) => {
                      const courseId = e.target.value
                      if (courseId) {
                        // Store for use in buttons
                        window.selectedCourseId = courseId
                      }
                    }}
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.courseCode} - {course.courseName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    onClick={() => {
                      const courseId = document.getElementById('courseSelect').value
                      if (courseId) generateQRCode(courseId)
                      else toast.error('Please select a course first')
                    }}
                    className="btn-primary flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <QrCode className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>Generate QR Code</span>
                  </button>

                  <button
                    onClick={() => {
                      const courseId = document.getElementById('courseSelect').value
                      if (courseId) oneClickAttendance(courseId)
                      else toast.error('Please select a course first')
                    }}
                    className="btn-primary flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>One-Click Attendance</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {isStudent && (
          <div className="card mb-8">
            <h2 className="text-xl font-semibold mb-4">Scan QR Code</h2>
            <button
              onClick={() => setShowQRScanner(true)}
              className="btn-primary flex items-center justify-center space-x-2 w-full"
            >
              <QrCode className="h-5 w-5" />
              <span>Open QR Scanner</span>
            </button>
            
            {showQRScanner && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-4">
                  Point your camera at the QR code displayed by your lecturer
                </p>
                <input
                  type="text"
                  placeholder="Or paste QR code data here"
                  className="input-field mb-4"
                  onBlur={(e) => {
                    if (e.target.value) {
                      scanQRCode(e.target.value)
                    }
                  }}
                />
                <button
                  onClick={() => setShowQRScanner(false)}
                  className="btn-secondary"
                >
                  Close Scanner
                </button>
              </div>
            )}
          </div>
        )}

        {/* Attendance Records */}
        {isLecturer && (
          <div className="card">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Attendance Records</h2>
            {attendanceRecords.length === 0 ? (
              <p className="text-sm sm:text-base text-gray-500 text-center py-6 sm:py-8 px-2">
                No attendance records yet. Generate a QR code or use one-click attendance to start.
              </p>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {/* Attendance records would be displayed here */}
                <p className="text-sm sm:text-base text-gray-500 px-2">Attendance records will appear here</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Attendance
