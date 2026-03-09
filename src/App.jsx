import React, { useState } from "react";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";
import ConfirmDialog from "./components/ConfirmDialog";
import Modal from "./components/Modal";
import ExportMenu from "./components/ExportMenu";
import { useStudents } from "./hooks/useStudents";
import { IoSearchOutline, IoCloseCircle, IoPersonAddOutline } from "react-icons/io5";
import { LuGraduationCap } from "react-icons/lu";
import "./App.css";

const App = () => {
  const { students, loading, addStudent, updateStudent, deleteStudent } = useStudents();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (data) => { addStudent(data); setShowAddModal(false); };
  const handleEdit = (data) => { updateStudent(editTarget.id, data); setEditTarget(null); };
  const handleDelete = () => { deleteStudent(deleteTarget.id); setDeleteTarget(null); };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <LuGraduationCap size={36} className="brand-icon" />
            <div>
              <h1 className="brand-title">StudentHub</h1>
              <p className="brand-sub">Manage your student roster</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-chip">
              <span className="stat-number">{students.length}</span>
              <span className="stat-label">Enrolled</span>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="toolbar">
          <div className="search-wrap">
            <IoSearchOutline className="search-icon" size={16} />
            <input
              className="search-input"
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch("")}>
                <IoCloseCircle size={16} />
              </button>
            )}
          </div>
          <div className="toolbar-right">
            <ExportMenu
              allStudents={students}
              filteredStudents={filtered}
              isFiltered={!!search}
            />
            <button className="btn btn-primary btn-add" onClick={() => setShowAddModal(true)}>
              <IoPersonAddOutline size={16} /> Add Student
            </button>
          </div>
        </div>

        {search && (
          <p className="search-result-hint">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{search}"
          </p>
        )}

        <StudentTable
          students={filtered}
          onEdit={setEditTarget}
          onDelete={setDeleteTarget}
          loading={loading}
        />
      </main>

      {showAddModal && (
        <Modal title="Enroll New Student" onClose={() => setShowAddModal(false)}>
          <StudentForm onSubmit={handleAdd} onCancel={() => setShowAddModal(false)} loading={loading} />
        </Modal>
      )}

      {editTarget && (
        <Modal title="Edit Student" onClose={() => setEditTarget(null)}>
          <StudentForm
            initial={{ name: editTarget.name, email: editTarget.email, age: String(editTarget.age) }}
            onSubmit={handleEdit}
            onCancel={() => setEditTarget(null)}
            loading={loading}
          />
        </Modal>
      )}

      {deleteTarget && (
        <ConfirmDialog
          student={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={loading}
        />
      )}
    </div>
  );
};

export default App;
