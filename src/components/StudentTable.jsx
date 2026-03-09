import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import "./StudentTable.css";

const StudentTable = ({ students, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="table-loading">
        <div className="skeleton-rows">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton-row">
              <div className="skeleton skeleton-name" />
              <div className="skeleton skeleton-email" />
              <div className="skeleton skeleton-age" />
              <div className="skeleton skeleton-actions" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎓</div>
        <p className="empty-title">No students yet</p>
        <p className="empty-sub">Click "Add Student" to enroll the first one.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="students-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id} className="table-row" style={{ animationDelay: `${index * 40}ms` }}>
              <td className="cell-index">{index + 1}</td>
              <td className="cell-name">
                <div className="avatar-name">
                  <div className="avatar" style={{ background: avatarColor(student.name) }}>
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <span>{student.name}</span>
                </div>
              </td>
              <td className="cell-email">{student.email}</td>
              <td className="cell-age">
                <span className="age-badge">{student.age}</span>
              </td>
              <td className="cell-actions">
                <button className="action-btn edit-btn" onClick={() => onEdit(student)} title="Edit student">
                  <FiEdit2 /> Edit
                </button>
                <button className="action-btn delete-btn" onClick={() => onDelete(student)} title="Delete student">
                  <FiTrash2 /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const palette = ["#6366f1","#f43f5e","#10b981","#f59e0b","#3b82f6","#8b5cf6","#ec4899","#14b8a6"];
const avatarColor = (name) => palette[name.charCodeAt(0) % palette.length];

export default StudentTable;
