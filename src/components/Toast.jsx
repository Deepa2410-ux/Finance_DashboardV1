import React from 'react';

const Toast = ({ message }) => {
  if (!message) return null;
  return (
    <div className="toast show">
      <span>{message}</span>
    </div>
  );
};

export default Toast;