import React from "react";

const Alert = ({ alert }) => {
  return (
    alert && (
      <div className="alert container">
        <p>
          <strong>{alert.type}:</strong> {alert.message}
        </p>
      </div>
    )
  );
};

export default Alert;
