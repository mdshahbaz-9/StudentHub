import React from "react";
import { useForm } from "react-hook-form";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import "./StudentForm.css";

const StudentForm = ({ initial, onSubmit, onCancel, loading }) => {
  const isEdit = !!initial;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initial || { name: "", email: "", age: "" },
  });

  const onValid = (data) => onSubmit({ ...data, age: Number(data.age) });

  return (
    <form onSubmit={handleSubmit(onValid)} className="student-form" noValidate>
      <div className="form-grid">

        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Jane Doe"
            disabled={loading}
            className={errors.name ? "input-error" : ""}
            {...register("name", {
              required: "Name is required.",
              minLength: { value: 2, message: "Name must be at least 2 characters." },
            })}
          />
          {errors.name && <span className="error-msg">{errors.name.message}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="e.g. jane@school.edu"
            disabled={loading}
            className={errors.email ? "input-error" : ""}
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && <span className="error-msg">{errors.email.message}</span>}
        </div>

        <div className="field field-age">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            placeholder="e.g. 21"
            disabled={loading}
            className={errors.age ? "input-error" : ""}
            {...register("age", {
              required: "Age is required.",
              min: { value: 1, message: "Age must be at least 1." },
              max: { value: 120, message: "Age must be 120 or below." },
              validate: (v) => !isNaN(Number(v)) || "Age must be a number.",
            })}
          />
          {errors.age && <span className="error-msg">{errors.age.message}</span>}
        </div>

      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={loading}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? (
            <span className="btn-spinner">
              <AiOutlineLoading3Quarters className="spin-icon" />
              {isEdit ? "Saving…" : "Adding…"}
            </span>
          ) : isEdit ? "Save Changes" : "Add Student"}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
