// src/App.js
import React, { useState } from "react";
import employeesData from "./data/employeesdata";
import Employee from "./components/Employee.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = ["All", "IT", "HR", "Finance", "Marketing"];

  // Filter employees based on department
  const filteredEmployees =
    selectedDept === "All"
      ? employeesData
      : employeesData.filter((emp) => emp.department === selectedDept);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🏢 Employee Directory</h1>

      {/* Department Filter Buttons */}
      <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">
        {departments.map((dept) => (
          <button
            key={dept}
            className={`btn ${selectedDept === dept ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setSelectedDept(dept)}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Conditional Rendering */}
      {filteredEmployees.length > 0 ? (
        <div className="d-flex flex-wrap gap-4 justify-content-center">
          {filteredEmployees.map((emp) => (
            <Employee key={emp.id} employee={emp} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted">
          🚫 No employees found in the <strong>{selectedDept}</strong> department.
        </p>
      )}
    </div>
  );
}

export default App;
