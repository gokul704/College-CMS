"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Building,
  BookOpen,
  Users,
  Download
} from "lucide-react"
import { indianFaculty, getIndianFacultyCourses } from "@/lib/indian-mock-data"

export default function FacultySchedulePage() {
  const [currentFaculty] = useState(indianFaculty[0])
  const [viewMode, setViewMode] = useState<"week" | "list">("week")

  const facultyCourses = getIndianFacultyCourses(currentFaculty.id)

  const weeklySchedule: Record<string, { code: string; title: string; time: string; room: string }[]> = {}
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
  days.forEach(d => { weeklySchedule[d] = [] })
  facultyCourses.forEach(course => {
    course.schedule.forEach(sched => {
      if (weeklySchedule[sched.day]) {
        weeklySchedule[sched.day].push({
          code: course.code,
          title: course.title,
          time: sched.time,
          room: sched.room,
        })
      }
    })
  })

  const allSlots = days.flatMap(day =>
    (weeklySchedule[day] || []).map(s => ({ ...s, day }))
  ).sort((a, b) => a.time.localeCompare(b.time))

  const getCourseColor = (code: string) => {
    const colors = ["bg-blue-100 text-blue-800", "bg-green-100 text-green-800", "bg-purple-100 text-purple-800", "bg-orange-100 text-orange-800"]
    const i = code.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length
    return colors[i]
  }

  return (
    <MainLayout userRole="faculty" userName={currentFaculty.firstName + " " + currentFaculty.lastName}>
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Teaching Schedule</h1>
              <p className="mt-2 text-blue-700">Your classes and timetable</p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Schedule
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{facultyCourses.length}</div>
              <p className="text-xs text-blue-600">This semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Weekly Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allSlots.length}</div>
              <p className="text-xs text-blue-600">Sessions per week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {facultyCourses.reduce((sum, c) => sum + c.currentEnrollment, 0)}
              </div>
              <p className="text-xs text-blue-600">Across all courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Department</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{currentFaculty.department}</div>
              <p className="text-xs text-blue-600">Your department</p>
            </CardContent>
          </Card>
        </div>

        <div className="border-b border-gray-200 mb-6">
          <nav className="flex gap-4">
            <button
              onClick={() => setViewMode("week")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                viewMode === "week" ? "border-blue-500 text-blue-600" : "border-transparent text-blue-600 hover:border-gray-300"
              }`}
            >
              Week View
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                viewMode === "list" ? "border-blue-500 text-blue-600" : "border-transparent text-blue-600 hover:border-gray-300"
              }`}
            >
              List View
            </button>
          </nav>
        </div>

        {viewMode === "week" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Weekly Schedule
              </CardTitle>
              <CardDescription>Your teaching timetable</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {days.map(day => (
                    <div key={day} className="border rounded-lg p-4">
                      <h3 className="font-semibold text-blue-900 mb-3">{day}</h3>
                      <div className="space-y-3">
                        {(weeklySchedule[day] || []).length === 0 ? (
                          <p className="text-sm text-blue-500">No classes</p>
                        ) : (
                          (weeklySchedule[day] || []).map((slot, i) => (
                            <div key={`${day}-${i}`} className={`p-3 rounded-lg ${getCourseColor(slot.code)}`}>
                              <div className="font-medium">{slot.code}</div>
                              <div className="text-xs opacity-90 truncate">{slot.title}</div>
                              <div className="flex items-center gap-2 mt-2 text-xs">
                                <Clock className="h-3 w-3" /> {slot.time}
                                <MapPin className="h-3 w-3" /> {slot.room}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {viewMode === "list" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                All Classes
              </CardTitle>
              <CardDescription>Complete list of your teaching sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {allSlots.map((slot, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-blue-50">
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 text-sm font-semibold rounded ${getCourseColor(slot.code)}`}>
                        {slot.code}
                      </span>
                      <div>
                        <p className="font-medium text-blue-900">{slot.title}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-blue-600">
                          <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{slot.day}</span>
                          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{slot.time}</span>
                          <span className="flex items-center gap-1"><Building className="h-4 w-4" />{slot.room}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  )
}
