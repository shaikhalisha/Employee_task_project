// src/components/Employee.js
import React from "react";

import "./Employee.css"; // optional if you want custom styling

const Employee = ({ employee }) => {
  return (
    <div className="card shadow-sm p-3 mb-3" style={{ width: "18rem", borderRadius: "10px" }}>
      <h5 className="card-title">{employee.name}</h5>
      <p className="card-text"><strong>Age:</strong> {employee.age}</p>
      <p className="card-text"><strong>Department:</strong> {employee.department}</p>
      <p className="card-text"><strong>Designation:</strong> {employee.designation}</p>
      <p className="card-text"><strong>Salary:</strong> ${employee.salary}</p>
      <p className="card-text"><strong>Location:</strong> {employee.location}</p>
    </div>
  );
};

export default Employee;