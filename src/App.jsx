import { useState } from 'react'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {

  const BASE_URL = 'https://student-management-kr0l.onrender.com'
  
  const [students, setStudents] = useState([])
  const [studentId, setStudentId] = useState('')
  const [studentName, setStudentName] = useState('')
  const [studentCourse, setStudentCourse] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  async function getStudent() {
    const response = await axios.get(BASE_URL+'/students')
    setStudents(response.data)
  }

  useEffect(() => {
    getStudent()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const newStudent = {
      id: studentId,
      name: studentName,
      cource: studentCourse
    }
    if (isEditing) {
      await axios.put(BASE_URL+'/students/'+studentId, newStudent)
      setIsEditing(false)
      getStudent()
    } else {
      const response = await axios.post(BASE_URL+'/students', newStudent)
      .then((response) => {
        setStudents([...students, response.data])
        setStudentId('')
        setStudentName('')
        setStudentCourse('')
        getStudent()
      })
      .catch((error) => {
        console.error('Error adding student:', error)
      })
    }
  }

  function editData(student) {
    setStudentId(student.id)
    setStudentName(student.name)
    setStudentCourse(student.cource)
    setIsEditing(true)
  }

  async function deleteData(studentId) {
    const response = await axios.delete(BASE_URL+'/students/' + studentId)
    setStudents(students.filter((student) => student.id !== studentId))
  }

  return (
    <div className="Container"> 
      <h1> Student Management System </h1>

      <form className="student-form">
        <input 
          type="number" 
          placeholder="Enter student ID" 
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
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
        <button type="submit" onClick={() => handleSubmit()}>
          {isEditing ? 'Update' : 'Submit'}
        </button>
      </form>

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
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.cource}</td>
              <td>
                <button className='edit-btn' onClick={() => editData(student)}>Edit</button>
              </td>
              <td>
                <button className='delete-btn' onClick={() => deleteData(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
