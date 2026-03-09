import React, { useState, useRef, useEffect } from "react";
import { exportToExcel } from "../utils/exportExcel";
import { PiMicrosoftExcelLogo } from "react-icons/pi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { HiOutlineTableCells } from "react-icons/hi2";
import { BiFilterAlt } from "react-icons/bi";
import "./ExportMenu.css";

const ExportMenu = ({ allStudents, filteredStudents, isFiltered }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleExport = (data, label) => {
    const now = new Date().toISOString().slice(0, 10);
    exportToExcel(data, `students-${label}-${now}.xlsx`);
    setOpen(false);
  };

  return (
    <div className="export-wrap" ref={ref}>
      <button className="btn-export" onClick={() => setOpen((o) => !o)} title="Download Excel">
        <PiMicrosoftExcelLogo size={16} />
        Export Excel
        <RiArrowDropDownLine size={20} className={`chevron ${open ? "open" : ""}`} />
      </button>

      {open && (
        <div className="export-dropdown">
          <div className="export-dropdown-header">Download as .xlsx</div>

          <button className="export-option" onClick={() => handleExport(allStudents, "all")}>
            <HiOutlineTableCells size={20} className="export-option-icon" />
            <div>
              <div className="export-option-label">Full Roster</div>
              <div className="export-option-sub">
                {allStudents.length} student{allStudents.length !== 1 ? "s" : ""}
              </div>
            </div>
          </button>

          <button
            className={`export-option ${!isFiltered ? "export-option-disabled" : ""}`}
            onClick={() => isFiltered && handleExport(filteredStudents, "filtered")}
            disabled={!isFiltered}
          >
            <BiFilterAlt size={20} className="export-option-icon" />
            <div>
              <div className="export-option-label">Filtered Results</div>
              <div className="export-option-sub">
                {isFiltered
                  ? `${filteredStudents.length} student${filteredStudents.length !== 1 ? "s" : ""} shown`
                  : "No filter active"}
              </div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportMenu;
