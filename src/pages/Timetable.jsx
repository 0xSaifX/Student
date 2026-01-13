import { useEffect, useState } from 'react'
import { timetableAPI } from '../data/api'
import { format } from 'date-fns'
import { Calendar, Clock, MapPin, BookOpen } from 'lucide-react'
import toast from 'react-hot-toast'

const Timetable = () => {
  const [timetable, setTimetable] = useState({})
  const [todayClasses, setTodayClasses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTimetable()
  }, [])

  const fetchTimetable = async () => {
    try {
      const [fullRes, todayRes] = await Promise.all([
        timetableAPI.getAll(),
        timetableAPI.getToday()
      ])

      setTimetable(fullRes.timetable || {})
      setTodayClasses(todayRes.classes || [])
    } catch (error) {
      console.error('Error fetching timetable:', error)
      toast.error('Failed to load timetable')
    } finally {
      setLoading(false)
    }
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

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
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Course Timetable</h1>

        {/* Today's Classes */}
        {todayClasses.length > 0 && (
          <div className="card mb-6 sm:mb-8 bg-gradient-to-r from-nuk to-nuk-dark text-white">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 flex items-center flex-wrap">
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              <span className="text-sm sm:text-base">Today's Classes ({today})</span>
            </h2>
            <div className="space-y-3">
              {todayClasses.map((classItem, index) => (
                <div key={index} className="bg-white/10 rounded-lg p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {classItem.courseCode} - {classItem.courseName}
                      </h3>
                      {classItem.lecturer && (
                        <p className="text-sm opacity-90">
                          {classItem.lecturer.name}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-3 sm:gap-4 mt-2 sm:mt-0">
                      <div className="flex items-center text-xs sm:text-sm">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        {classItem.startTime} - {classItem.endTime}
                      </div>
                      <div className="flex items-center text-xs sm:text-sm">
                        <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        {classItem.venue}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full Timetable */}
        <div className="card">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Full Weekly Timetable</h2>
          
          {Object.keys(timetable).length === 0 ? (
            <p className="text-sm sm:text-base text-gray-500 text-center py-6 sm:py-8 px-2">
              No timetable available. Enroll in courses to see your schedule.
            </p>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {days.map((day) => {
                const dayClasses = timetable[day] || []
                if (dayClasses.length === 0) return null

                return (
                  <div key={day} className="border-b pb-4 sm:pb-6 last:border-b-0">
                    <h3 className={`text-base sm:text-lg font-semibold mb-3 sm:mb-4 ${
                      day === today ? 'text-nuk' : 'text-gray-700'
                    }`}>
                      {day} {day === today && '(Today)'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                      {dayClasses.map((classItem, index) => (
                        <div
                          key={index}
                          className="border rounded-lg p-3 sm:p-4 hover:shadow-md transition"
                        >
                          <div className="flex items-start justify-between mb-2 gap-2">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-nuk text-sm sm:text-base break-words">
                                {classItem.courseCode}
                              </h4>
                              <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                                {classItem.courseName}
                              </p>
                            </div>
                            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 flex-shrink-0" />
                          </div>
                          
                          {classItem.lecturer && (
                            <p className="text-xs text-gray-500 mb-2 break-words">
                              {classItem.lecturer.name}
                            </p>
                          )}
                          
                          <div className="flex items-center text-xs sm:text-sm text-gray-600 mb-1">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
                            <span className="break-words">{classItem.startTime} - {classItem.endTime}</span>
                          </div>
                          
                          <div className="flex items-center text-xs sm:text-sm text-gray-600">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
                            <span className="break-words">{classItem.venue}</span>
                          </div>
                          
                          {classItem.credits && (
                            <div className="mt-2 text-xs text-gray-500">
                              {classItem.credits} Credits
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Timetable
