import { useState, useCallback } from "react";
import { initialStudents } from "../data/students";

let nextId = initialStudents.length + 1;

export const useStudents = () => {
  const [students, setStudents] = useState(initialStudents);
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
      setStudents((prev) => [
        ...prev,
        { id: nextId++, ...data, age: Number(data.age) },
      ]);
    });
  }, []);

  const updateStudent = useCallback((id, data) => {
    simulateLoading(() => {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, ...data, age: Number(data.age) } : s
        )
      );
    });
  }, []);

  const deleteStudent = useCallback((id) => {
    simulateLoading(() => {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    });
  }, []);

  return { students, loading, addStudent, updateStudent, deleteStudent };
};
