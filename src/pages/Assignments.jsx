import { useEffect, useState } from 'react'
import { assignmentsAPI, coursesAPI } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { format, isPast, isToday, differenceInDays } from 'date-fns'
import { FileText, Plus, Clock, AlertCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const Assignments = () => {
  const { isLecturer } = useAuth()
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course: '',
    dueDate: '',
    maxScore: 100
  })
  const [courses, setCourses] = useState([])

  useEffect(() => {
    fetchAssignments()
    if (isLecturer) {
      fetchCourses()
    }
  }, [])

  const fetchAssignments = async () => {
    try {
      const response = await assignmentsAPI.getAll()
      setAssignments(response.assignments || [])
    } catch (error) {
      console.error('Error fetching assignments:', error)
      toast.error('Failed to load assignments')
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
      await assignmentsAPI.create(formData)
      toast.success('Assignment created successfully!')
      setShowForm(false)
      setFormData({ title: '', description: '', course: '', dueDate: '', maxScore: 100 })
      fetchAssignments()
    } catch (error) {
      toast.error(error.message || 'Failed to create assignment')
    }
  }

  const getDueDateStatus = (dueDate) => {
    const date = new Date(dueDate)
    if (isPast(date) && !isToday(date)) {
      return { status: 'overdue', color: 'text-red-600', bg: 'bg-red-50' }
    }
    if (isToday(date)) {
      return { status: 'due-today', color: 'text-orange-600', bg: 'bg-orange-50' }
    }
    const daysLeft = differenceInDays(date, new Date())
    if (daysLeft <= 3) {
      return { status: 'due-soon', color: 'text-yellow-600', bg: 'bg-yellow-50' }
    }
    return { status: 'upcoming', color: 'text-green-600', bg: 'bg-green-50' }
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
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Assignments</h1>
          {isLecturer && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary flex items-center space-x-2 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>New Assignment</span>
            </button>
          )}
        </div>

        {/* Create Form */}
        {showForm && isLecturer && (
          <div className="card mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Create Assignment</h2>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course
                </label>
                <select
                  required
                  className="input-field"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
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
                  Description
                </label>
                <textarea
                  required
                  rows={6}
                  className="input-field"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Due Date
                  </label>
                  <input
                    type="datetime-local"
                    required
                    className="input-field"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Score
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="input-field"
                    value={formData.maxScore}
                    onChange={(e) => setFormData({ ...formData, maxScore: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Create Assignment
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary w-full sm:w-auto"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Assignments List */}
        {assignments.length === 0 ? (
          <div className="card text-center py-8 sm:py-12">
            <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
            <p className="text-sm sm:text-base text-gray-500">No assignments yet</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {assignments.map((assignment) => {
              const dueStatus = getDueDateStatus(assignment.dueDate)
              return (
                <div key={assignment._id} className="card">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{assignment.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {assignment.course?.courseCode} - {assignment.course?.courseName}
                      </p>
                      <p className="text-xs text-gray-500">
                        By {assignment.lecturer?.firstName} {assignment.lecturer?.lastName} •{' '}
                        {format(new Date(assignment.createdAt), 'MMM dd, yyyy')}
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${dueStatus.bg} ${dueStatus.color}`}>
                      {dueStatus.status === 'overdue' && 'Overdue'}
                      {dueStatus.status === 'due-today' && 'Due Today'}
                      {dueStatus.status === 'due-soon' && 'Due Soon'}
                      {dueStatus.status === 'upcoming' && 'Upcoming'}
                    </div>
                  </div>

                  <div className="prose max-w-none mb-4">
                    <p className="text-gray-700 whitespace-pre-wrap">{assignment.description}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-3 sm:pt-4 border-t gap-2 sm:gap-0">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                      <div className="flex items-center text-gray-600">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy HH:mm')}
                      </div>
                      <div className="text-gray-600">
                        Max Score: {assignment.maxScore}
                      </div>
                    </div>

                    {isLecturer && (
                      <div className="text-xs sm:text-sm text-gray-600">
                        {assignment.submissions?.length || 0} submissions
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Assignments
