import { useEffect, useState } from "react";
import StudentComponent from "../components/StudentComponent";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    yearLevel: "First Year",
    email: "",
    phoneNumber: "",
    course: "Computer Science",
    subjects: "",
    grades: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    // Show loading state for 5 seconds to demonstrate loading
    setLoading(true);

    // Artificial delay to show loading spinner
    await new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();

      const transformedData = data.map((user, index) => ({
        ...user,
        yearLevel: ["First Year", "Second Year", "Third Year", "Final Year"][
          index % 4
        ],
        course: [
          "Computer Science",
          "Information Technology",
          "Software Engineering",
          "Data Science",
        ][index % 4],
        subjects: [
          "React, Node.js, Database",
          "Python, ML, AI",
          "Java, Spring, SQL",
          "JavaScript, CSS, HTML",
        ][index % 4],
        grades: ["3.5", "3.8", "3.2", "3.9"][index % 4],
      }));

      setStudents(transformedData);
      setLoading(false);
    } catch (err) {
      setError(err.message || "An error occurred");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      setStudents(
        students.map((s) =>
          s.id === editingStudent.id ? { ...s, ...formData } : s
        )
      );
      setEditingStudent(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...formData,
      };
      setStudents([...students, newStudent]);
    }

    setShowAddForm(false);
    setFormData({
      name: "",
      yearLevel: "First Year",
      email: "",
      phoneNumber: "",
      course: "Computer Science",
      subjects: "",
      grades: "",
    });
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      yearLevel: student.yearLevel || "First Year",
      email: student.email,
      phoneNumber: student.phoneNumber || student.phone || "",
      course: student.course || "Computer Science",
      subjects: student.subjects || "",
      grades: student.grades || "",
    });
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setEditingStudent(null);
    setFormData({
      name: "",
      yearLevel: "First Year",
      email: "",
      phoneNumber: "",
      course: "Computer Science",
      subjects: "",
      grades: "",
    });
  };

  if (loading) {
    return (
      <div className="students-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading students...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="students-container">
        <div className="error-state">
          <h3>Error Loading Students</h3>
          <p>{error}</p>
          <button className="retry-button" onClick={fetchStudents}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="students-container">
      <div className="students-header">
        <div className="header-left">
          <h1>Students Directory</h1>
          <p className="students-count">{students.length} students found</p>
        </div>
        <button
          className="add-button"
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingStudent(null);
            if (!showAddForm) {
              setFormData({
                name: "",
                yearLevel: "First Year",
                email: "",
                phoneNumber: "",
                course: "Computer Science",
                subjects: "",
                grades: "",
              });
            }
          }}
        >
          <span className="plus-icon">{showAddForm ? "−" : "+"}</span>
          {showAddForm ? "Cancel" : "Add Student"}
        </button>
      </div>

      {/* Add Student Form */}
      {showAddForm && (
        <div className="inline-form">
          <div className="form-header">
            <h3>Add New Student</h3>
          </div>
          <form className="student-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter full name"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter email"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Enter phone"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="yearLevel">Year Level *</label>
                <select
                  id="yearLevel"
                  name="yearLevel"
                  value={formData.yearLevel}
                  onChange={handleInputChange}
                >
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Final Year">Final Year</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="course">Course *</label>
                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Software Engineering">
                    Software Engineering
                  </option>
                  <option value="Data Science">Data Science</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="subjects">Subjects</label>
                <input
                  type="text"
                  id="subjects"
                  name="subjects"
                  value={formData.subjects}
                  onChange={handleInputChange}
                  placeholder="e.g., Math, Science"
                />
              </div>
              <div className="form-group">
                <label htmlFor="grades">Grades (GPA)</label>
                <input
                  type="text"
                  id="grades"
                  name="grades"
                  value={formData.grades}
                  onChange={handleInputChange}
                  placeholder="e.g., 3.5"
                />
              </div>
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={cancelForm}
              >
                Cancel
              </button>
              <button type="submit" className="submit-button">
                Add Student
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="students-content">
        {/* Student List */}
        <div className="students-list">
          {students.map((student) => (
            <StudentComponent
              key={student.id}
              student={student}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {/* Edit Student Form */}
        {editingStudent && (
          <div className="edit-form">
            <div className="edit-form-indicator">
              <span className="indicator-icon">✏️</span>
              <span>
                Editing: <strong>{editingStudent.name}</strong>
              </span>
            </div>
            <div className="form-header">
              <h3>Edit Student</h3>
            </div>
            <form className="student-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="edit-name">Full Name *</label>
                  <input
                    type="text"
                    id="edit-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter full name"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="edit-email">Email Address *</label>
                  <input
                    type="email"
                    id="edit-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="edit-phoneNumber">Phone Number</label>
                  <input
                    type="tel"
                    id="edit-phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="Enter phone"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="edit-yearLevel">Year Level *</label>
                  <select
                    id="edit-yearLevel"
                    name="yearLevel"
                    value={formData.yearLevel}
                    onChange={handleInputChange}
                  >
                    <option value="First Year">First Year</option>
                    <option value="Second Year">Second Year</option>
                    <option value="Third Year">Third Year</option>
                    <option value="Final Year">Final Year</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="edit-course">Course *</label>
                  <select
                    id="edit-course"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">
                      Information Technology
                    </option>
                    <option value="Software Engineering">
                      Software Engineering
                    </option>
                    <option value="Data Science">Data Science</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="edit-subjects">Subjects</label>
                  <input
                    type="text"
                    id="edit-subjects"
                    name="subjects"
                    value={formData.subjects}
                    onChange={handleInputChange}
                    placeholder="e.g., Math, Science"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="edit-grades">Grades (GPA)</label>
                  <input
                    type="text"
                    id="edit-grades"
                    name="grades"
                    value={formData.grades}
                    onChange={handleInputChange}
                    placeholder="e.g., 3.5"
                  />
                </div>
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={cancelForm}
                >
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  Update Student
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;
