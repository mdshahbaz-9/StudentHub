import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { MdOutlineWarningAmber } from "react-icons/md";
import { FiTrash2 } from "react-icons/fi";
import "./ConfirmDialog.css";

const ConfirmDialog = ({ student, onConfirm, onCancel, loading }) => {
  return (
    <div className="dialog-backdrop" role="dialog" aria-modal="true">
      <div className="dialog-box">
        <div className="dialog-icon">
          <MdOutlineWarningAmber size={40} />
        </div>
        <h3 className="dialog-title">Delete Student?</h3>
        <p className="dialog-msg">
          You're about to permanently remove <strong>{student?.name}</strong> from
          the roster. This action cannot be undone.
        </p>
        <div className="dialog-actions">
          <button className="btn btn-ghost" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? (
              <span className="btn-spinner">
                <AiOutlineLoading3Quarters className="spin-icon" /> Deleting…
              </span>
            ) : (
              <span className="btn-spinner"><FiTrash2 /> Yes, Delete</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
