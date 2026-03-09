import { useState, useCallback } from "react";
import { initialStudents } from "../data/students";

const STORAGE_KEY = "studenthub_students";

const loadStudents = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : initialStudents;
  } catch {
    return initialStudents;
  }
};

const saveStudents = (students) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
};

let nextId = (() => {
  const stored = loadStudents();
  return stored.length ? Math.max(...stored.map((s) => s.id)) + 1 : 1;
})();

export const useStudents = () => {
  const [students, setStudents] = useState(loadStudents);
  const [loading, setLoading] = useState(false);

  const simulateLoading = (fn) => {
    setLoading(true);
    setTimeout(() => {
      fn();
      setLoading(false);
    }, 600);
  };

  const addStudent = useCallback((data) => {
    simulateLoading(() => {
      setStudents((prev) => {
        const updated = [...prev, { id: nextId++, ...data, age: Number(data.age) }];
        saveStudents(updated);
        return updated;
      });
    });
  }, []);

  const updateStudent = useCallback((id, data) => {
    simulateLoading(() => {
      setStudents((prev) => {
        const updated = prev.map((s) =>
          s.id === id ? { ...s, ...data, age: Number(data.age) } : s
        );
        saveStudents(updated);
        return updated;
      });
    });
  }, []);

  const deleteStudent = useCallback((id) => {
    simulateLoading(() => {
      setStudents((prev) => {
        const updated = prev.filter((s) => s.id !== id);
        saveStudents(updated);
        return updated;
      });
    });
  }, []);

  return { students, loading, addStudent, updateStudent, deleteStudent };
};