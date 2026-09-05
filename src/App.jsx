import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const BASE_URL = 'https://student-management-kr0l.onrender.com'

  const [students, setStudents] = useState([])
  const [studentId, setStudentId] = useState('')
  const [studentName, setStudentName] = useState('')
  const [studentCourse, setStudentCourse] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  // ==========================================
  // GET ALL STUDENTS
  // ==========================================
  async function getStudents() {
    try {
      const response = await axios.get(`${BASE_URL}/students`)
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
      alert('Unable to fetch students')
    }
  }

  // Load students when page opens
  useEffect(() => {
    getStudents()
  }, [])


  // ==========================================
  // SUBMIT / UPDATE STUDENT
  // ==========================================
  async function handleSubmit(e) {

    e.preventDefault()

    // Basic validation
    if (!studentId || !studentName || !studentCourse) {
      alert('Please fill all fields')
      return
    }

    const studentData = {
      id: Number(studentId),
      name: studentName,
      cource: studentCourse
    }

    try {

      // UPDATE
      if (isEditing) {

        await axios.put(
          `${BASE_URL}/students/${studentId}`,
          studentData
        )

        alert('Student updated successfully')

      }

      // CREATE
      else {

        await axios.post(
          `${BASE_URL}/students`,
          studentData
        )

        alert('Student added successfully')
      }

      // Refresh student list
      await getStudents()

      // Clear form
      clearForm()

    } catch (error) {

      console.error('Error:', error)

      if (error.response) {
        alert(
          error.response.data.detail ||
          'Something went wrong'
        )
      } else {
        alert('Server is not responding')
      }
    }
  }


  // ==========================================
  // EDIT STUDENT
  // ==========================================
  function editData(student) {

    setStudentId(student.id)
    setStudentName(student.name)
    setStudentCourse(student.cource)
    setIsEditing(true)
  }


  // ==========================================
  // DELETE STUDENT
  // ==========================================
  async function deleteData(studentId) {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) {
      return
    }

    try {

      await axios.delete(
        `${BASE_URL}/students/${studentId}`
      )

      alert('Student deleted successfully')

      // Refresh list
      await getStudents()

    } catch (error) {

      console.error('Error deleting student:', error)

      if (error.response) {
        alert(
          error.response.data.detail ||
          'Unable to delete student'
        )
      } else {
        alert('Server is not responding')
      }
    }
  }


  // ==========================================
  // CLEAR FORM
  // ==========================================
  function clearForm() {

    setStudentId('')
    setStudentName('')
    setStudentCourse('')
    setIsEditing(false)
  }


  // ==========================================
  // UI
  // ==========================================
  return (
    <div className="Container">

      <h1>Student Management System</h1>


      {/* ================= FORM ================= */}

      <form
        className="student-form"
        onSubmit={handleSubmit}
      >

        <input
          type="number"
          placeholder="Enter student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          disabled={isEditing}
        />

        <input
          type="text"
          placeholder="Enter student name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter student course"
          value={studentCourse}
          onChange={(e) => setStudentCourse(e.target.value)}
        />


        <button type="submit">
          {isEditing ? 'Update' : 'Submit'}
        </button>


        {isEditing && (
          <button
            type="button"
            onClick={clearForm}
          >
            Cancel
          </button>
        )}

      </form>


      {/* ================= TABLE ================= */}

      <table>

        <thead>

          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Student Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>

        </thead>


        <tbody>

          {students.length === 0 ? (

            <tr>
              <td colSpan="5">
                No students found
              </td>
            </tr>

          ) : (

            students.map((student) => (

              <tr key={student.id}>

                <td>
                  {student.id}
                </td>

                <td>
                  {student.name}
                </td>

                <td>
                  {student.cource}
                </td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => editData(student)}
                  >
                    Edit
                  </button>

                </td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() => deleteData(student.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  )
}

export default App
