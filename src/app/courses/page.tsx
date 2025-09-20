'use client'
import { useState } from 'react'
import { BookOpen, Plus, ArrowLeft } from 'lucide-react'

type Course = {
  id: number
  name: string
  duration: string
  topics: { id: number; name: string; subtopics: string[] }[]
}

export default function CoursesPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState({ name: '', duration: '', topics: [''] })
  const [courses, setCourses] = useState<Course[]>([])
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<any>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newCourse: Course = {
      id: Date.now(),
      name: form.name,
      duration: form.duration,
      topics: form.topics.map((t, i) => ({
        id: i + 1,
        name: t.trim(),
        subtopics: [`${t.trim()} - intro`, `${t.trim()} - advanced`], // misol uchun
      })),
    }
    setCourses([...courses, newCourse])
    setForm({ name: '', duration: '', topics: [''] })
    setIsOpen(false)
  }

  const handleTopicChange = (index: number, value: string) => {
    const updatedTopics = [...form.topics]
    updatedTopics[index] = value
    setForm({ ...form, topics: updatedTopics })
  }

  const addTopicField = () => {
    setForm({ ...form, topics: [...form.topics, ''] })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      {!selectedCourse && !selectedTopic && (
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
            <p className="text-gray-600 mt-2">
              Manage all courses and curriculum
            </p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Course
          </button>
        </div>
      )}

      {/* Course Cards */}
      {!selectedCourse && courses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border rounded-lg shadow-sm p-6 hover:shadow-md transition cursor-pointer"
              onClick={() => setSelectedCourse(course)}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {course.name}
              </h3>
              <p className="text-gray-600 mb-4">Duration: {course.duration}</p>
              <p className="text-gray-500">
                {course.topics.length} topics available
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Topics inside a Course */}
      {selectedCourse && !selectedTopic && (
        <div>
          <button
            onClick={() => setSelectedCourse(null)}
            className="flex items-center gap-2 text-blue-600 hover:underline mb-4"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Courses
          </button>
          <h2 className="text-2xl font-bold mb-4">
            {selectedCourse.name} - Topics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedCourse.topics.map((topic) => (
              <div
                key={topic.id}
                className="bg-white border rounded-lg shadow-sm p-6 hover:shadow-md transition cursor-pointer"
                onClick={() => setSelectedTopic(topic)}
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {topic.name}
                </h3>
                <p className="text-gray-500">{topic.subtopics.length} lessons</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtopics inside a Topic */}
      {selectedTopic && (
        <div>
          <button
            onClick={() => setSelectedTopic(null)}
            className="flex items-center gap-2 text-blue-600 hover:underline mb-4"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Topics
          </button>
          <h2 className="text-2xl font-bold mb-4">
            {selectedTopic.name} - Lessons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedTopic.subtopics.map((st: string, i: number) => (
              <div
                key={i}
                className="bg-white border rounded-lg shadow-sm p-4 hover:shadow-md transition"
              >
                <h3 className="text-md font-semibold text-gray-800">{st}</h3>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
            <h2 className="text-xl font-bold mb-4">Add New Course</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Course Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Duration
                </label>
                <input
                  type="text"
                  value={form.duration}
                  onChange={(e) =>
                    setForm({ ...form, duration: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Topics
                </label>
                {form.topics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2 mt-2">
                    <input
                      type="text"
                      value={topic}
                      onChange={(e) => handleTopicChange(index, e.target.value)}
                      placeholder={`Topic ${index + 1}`}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      required
                    />
                    {index === form.topics.length - 1 && (
                      <button
                        type="button"
                        onClick={addTopicField}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
