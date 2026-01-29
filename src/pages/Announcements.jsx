import { useEffect, useState } from 'react'
import { announcementsAPI, coursesAPI } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { format } from 'date-fns'
import { Bell, Plus, AlertCircle, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

const Announcements = () => {
  const { isLecturer } = useAuth()
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    course: '',
    priority: 'medium'
  })
  const [courses, setCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState('')

  useEffect(() => {
    fetchAnnouncements()
    if (isLecturer) {
      fetchCourses()
    }
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const response = await announcementsAPI.getAll()
      setAnnouncements(response.announcements || [])
    } catch (error) {
      console.error('Error fetching announcements:', error)
      toast.error('Failed to load announcements')
    } finally {
      setLoading(false)
    }
  }

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll()
      setCourses(response.courses || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await announcementsAPI.create(formData)
      toast.success('Announcement posted successfully!')
      setShowForm(false)
      setFormData({ title: '', content: '', course: '', priority: 'medium' })
      fetchAnnouncements()
    } catch (error) {
      toast.error(error.message || 'Failed to post announcement')
    }
  }

  const handleCourseChange = (e) => {
    setSelectedCourse(e.target.value)
    setFormData({ ...formData, course: e.target.value })
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300'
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
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Announcements</h1>
          {isLecturer && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary flex items-center space-x-2 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>New Announcement</span>
            </button>
          )}
        </div>

        {/* Create Form */}
        {showForm && isLecturer && (
          <div className="card mb-8">
            <h2 className="text-xl font-semibold mb-4">Create Announcement</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course
                </label>
                <select
                  required
                  className="input-field"
                  value={formData.course}
                  onChange={handleCourseChange}
                >
                  <option value="">Select a course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>
                      {course.courseCode} - {course.courseName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  className="input-field"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  required
                  rows={6}
                  className="input-field"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                />
              </div>

              <div className="flex space-x-4">
                <button type="submit" className="btn-primary">
                  Post Announcement
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Announcements List */}
        {announcements.length === 0 ? (
          <div className="card text-center py-8 sm:py-12">
            <Bell className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
            <p className="text-sm sm:text-base text-gray-500">No announcements yet</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement._id} className="card">
                <div className="flex items-start justify-between mb-3 gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold break-words">{announcement.title}</h3>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium border self-start ${getPriorityColor(
                          announcement.priority
                        )}`}
                      >
                        {announcement.priority}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 break-words">
                      {announcement.course?.courseCode} - {announcement.course?.courseName}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      By {announcement.author?.firstName} {announcement.author?.lastName} •{' '}
                      {format(new Date(announcement.createdAt), 'MMM dd, yyyy HH:mm')}
                    </p>
                  </div>
                </div>
                <div className="prose max-w-none">
                  <p className="text-sm sm:text-base text-gray-700 whitespace-pre-wrap break-words">{announcement.content}</p>
                </div>
                {announcement.attachments && announcement.attachments.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-medium mb-2">Attachments:</p>
                    <div className="space-y-2">
                      {announcement.attachments.map((att, idx) => (
                        <a
                          key={idx}
                          href={att.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-sm text-nuk hover:underline"
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          {att.filename}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Announcements
