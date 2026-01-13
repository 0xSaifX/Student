import { useEffect, useState } from 'react'
import { coursesAPI } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { BookOpen, Plus, Users, Calendar, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'
import { faculties } from '../data/faculties'

const Courses = () => {
  const { isLecturer, isStudent } = useAuth()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    description: '',
    department: '',
    faculty: '',
    level: '100',
    credits: 3,
    schedule: []
  })

  // Filters for list
  const [selectedFacultyId, setSelectedFacultyId] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')

  // Form state (for creating a course)
  const [formFacultyId, setFormFacultyId] = useState('')
  const [formDepartment, setFormDepartment] = useState('')
  const [formProgrammeId, setFormProgrammeId] = useState('')

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll()
      setCourses(response.courses || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
      toast.error('Failed to load courses')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const facultyObj = faculties.find(f => f.id === formFacultyId)

      const payload = {
        ...formData,
        faculty: facultyObj ? facultyObj.name : formData.faculty,
        department: formDepartment || formData.department,
        level: formData.level,
        programmeId: formProgrammeId || undefined
      }

      await coursesAPI.create(payload)
      toast.success('Course created successfully!')
      setShowForm(false)

      setFormData({
        courseCode: '',
        courseName: '',
        description: '',
        department: '',
        faculty: '',
        level: '100',
        credits: 3,
        schedule: []
      })
      setFormFacultyId('')
      setFormDepartment('')
      setFormProgrammeId('')

      fetchCourses()
    } catch (error) {
      toast.error(error.message || 'Failed to create course')
    }
  }

  const handleEnroll = async (courseId) => {
    try {
      await coursesAPI.enroll(courseId)
      toast.success('Successfully enrolled in course!')
      fetchCourses()
    } catch (error) {
      toast.error(error.message || 'Failed to enroll')
    }
  }

  // ---------- Derived options (filters + form) ----------

  // All faculties for dropdowns
  const facultyOptions = faculties.map(f => ({
    id: f.id,
    name: f.name
  }))

  // Filters (list view)
  const selectedFaculty = faculties.find(f => f.id === selectedFacultyId)
  const departmentOptions = selectedFaculty?.departments || []

  // Form (create course)
  const selectedFormFaculty = faculties.find(f => f.id === formFacultyId)
  const formDepartmentOptions = selectedFormFaculty?.departments || []

  // Programme options depend on selected faculty and (optionally) department
  const formProgrammeOptions = selectedFormFaculty
    ? selectedFormFaculty.programmes.filter(p =>
        !formDepartment || p.department === formDepartment
      )
    : []

  const selectedProgramme = formProgrammeOptions.find(
    (p) => p.id === formProgrammeId
  )

  // Allowed levels depend on programme duration (100, 200, ..., n*100)
  const allowedLevels = selectedProgramme
    ? Array.from(
        { length: selectedProgramme.durationYears },
        (_, i) => `${(i + 1) * 100}`
      )
    : ['100', '200', '300', '400', '500', '600']

  // Filter the displayed courses
  const filteredCourses = courses.filter(course => {
    const matchFaculty =
      !selectedFacultyId ||
      (course.faculty && course.faculty === selectedFaculty?.name)

    const matchDepartment =
      !selectedDepartment ||
      (course.department && course.department === selectedDepartment)

    const matchLevel =
      !selectedLevel ||
      (course.level && course.level === selectedLevel)

    return matchFaculty && matchDepartment && matchLevel
  })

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
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Courses</h1>
          {isLecturer && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary flex items-center space-x-2 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>New Course</span>
            </button>
          )}
        </div>

        {/* Create Form */}
        {showForm && isLecturer && (
          <div className="card mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Create Course</h2>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {/* Code + Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Course Code
                  </label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    value={formData.courseCode}
                    onChange={(e) =>
                      setFormData({ ...formData, courseCode: e.target.value })
                    }
                    placeholder="e.g., CSC 301"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Level
                  </label>
                  <select
                    required
                    className="input-field"
                    value={formData.level}
                    onChange={(e) =>
                      setFormData({ ...formData, level: e.target.value })
                    }
                  >
                    {allowedLevels.map(lvl => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Course Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Name
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.courseName}
                  onChange={(e) =>
                    setFormData({ ...formData, courseName: e.target.value })
                  }
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  className="input-field"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              {/* Faculty / Department / Programme */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Faculty select */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Faculty
                  </label>
                  <select
                    required
                    className="input-field"
                    value={formFacultyId}
                    onChange={(e) => {
                      const newFacultyId = e.target.value
                      setFormFacultyId(newFacultyId)
                      setFormDepartment('')
                      setFormProgrammeId('')

                      const facultyObj = faculties.find(f => f.id === newFacultyId)
                      setFormData({
                        ...formData,
                        faculty: facultyObj ? facultyObj.name : '',
                        department: '',
                        level: '100'
                      })
                    }}
                  >
                    <option value="">Select Faculty</option>
                    {facultyOptions.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Department select */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <select
                    required
                    className="input-field"
                    value={formDepartment}
                    onChange={(e) => {
                      const dept = e.target.value
                      setFormDepartment(dept)
                      setFormProgrammeId('')
                      setFormData({
                        ...formData,
                        department: dept
                      })
                    }}
                    disabled={!formFacultyId}
                  >
                    <option value="">Select Department</option>
                    {formDepartmentOptions.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Programme select */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Programme
                  </label>
                  <select
                    className="input-field"
                    value={formProgrammeId}
                    onChange={(e) => {
                      const progId = e.target.value
                      setFormProgrammeId(progId)
                      const prog = formProgrammeOptions.find(p => p.id === progId)

                      if (prog) {
                        setFormData({
                          ...formData,
                          courseName: prog.name,
                          level: '100'
                        })
                      }
                    }}
                    disabled={!formFacultyId}
                  >
                    <option value="">Select Programme (optional)</option>
                    {formProgrammeOptions.map((prog) => (
                      <option key={prog.id} value={prog.id}>
                        {prog.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Credits */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Credits
                </label>
                <input
                  type="number"
                  min="1"
                  className="input-field"
                  value={formData.credits}
                  onChange={(e) =>
                    setFormData({ ...formData, credits: e.target.value })
                  }
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Create Course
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

        {/* Filters */}
        <div className="card mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Filter Courses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {/* Faculty filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Faculty
              </label>
              <select
                className="input-field"
                value={selectedFacultyId}
                onChange={(e) => {
                  setSelectedFacultyId(e.target.value)
                  setSelectedDepartment('')
                }}
              >
                <option value="">All Faculties</option>
                {facultyOptions.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Department filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <select
                className="input-field"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                disabled={!selectedFacultyId}
              >
                <option value="">All Departments</option>
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Level filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Level
              </label>
              <select
                className="input-field"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="">All Levels</option>
                <option value="100">100</option>
                <option value="200">200</option>
                <option value="300">300</option>
                <option value="400">400</option>
                <option value="500">500</option>
                <option value="600">600</option>
              </select>
            </div>
          </div>
        </div>

        {/* Courses List */}
        {filteredCourses.length === 0 ? (
          <div className="card text-center py-8 sm:py-12">
            <BookOpen className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
            <p className="text-sm sm:text-base text-gray-500">
              {isLecturer ? 'No courses created yet' : 'No courses enrolled yet'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCourses.map((course) => (
              <div key={course._id} className="card hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-nuk truncate">
                      {course.courseCode}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{course.courseName}</p>
                  </div>
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-gray-400 flex-shrink-0 ml-2" />
                </div>

                {course.description && (
                  <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                    {course.description}
                  </p>
                )}

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    {course.lecturer?.firstName} {course.lecturer?.lastName}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Level {course.level} • {course.credits} Credits
                  </div>
                  {course.department && (
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {course.department}
                    </div>
                  )}
                  {isLecturer && (
                    <div className="text-xs text-gray-500">
                      {course.students?.length || 0} students enrolled
                    </div>
                  )}
                </div>

                {isStudent && (
                  <button
                    onClick={() => handleEnroll(course._id)}
                    className="btn-primary w-full text-sm sm:text-base"
                    disabled={course.students?.includes(course._id)}
                  >
                    {course.students?.includes(course._id) ? 'Enrolled' : 'Enroll'}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Courses