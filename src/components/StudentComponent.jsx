import { useState } from "react";
import "./StudentComponent.css";

function StudentComponent({ student, onEdit, onDelete }) {
  const [showDetails, setShowDetails] = useState(false);

  const { name, yearLevel, email, phoneNumber, course, subjects, grades } =
    student;

  return (
    <div className="student-card">
      <div className="student-header">
        <div className="student-info-header">
          <h3 className="student-name">{name}</h3>
          <div className="student-badges">
            <span className="badge course-badge">{course}</span>
            <span className="badge year-badge">{yearLevel}</span>
          </div>
        </div>
        <div className="student-actions">
          <button
            className="toggle-button"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? "Hide" : "Show"}
          </button>
          <button className="edit-button" onClick={() => onEdit(student)}>
            Edit
          </button>
          <button
            className="delete-button"
            onClick={() => onDelete(student.id)}
          >
            Delete
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="student-details">
          <div className="details-section">
            <h4 className="section-title">Contact Information</h4>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">{email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone Number</span>
                <span className="detail-value">{phoneNumber || "N/A"}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h4 className="section-title">Academic Information</h4>
            <div className="detail-grid academic-grid">
              <div className="detail-item">
                <span className="detail-label">Subjects</span>
                <span className="detail-value subjects-value">
                  {subjects || "No subjects assigned"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Grades (GPA)</span>
                <span className="detail-value grade-value">
                  {grades || "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentComponent;
