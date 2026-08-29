import React from 'react';
import './RightInfoPanel.css';

const RightInfoPanel = ({ completed, total }) => {
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="right-info">
      <div className="info-card">
        <div className="card-title">
          <strong>Lecture Progress</strong>
          <span>{completed} of {total} completed</span>
        </div>
        <div className="large-progress">
          <div style={{ width: `${progress}%` }}></div>
        </div>
        <div className="percentage">{progress}%</div>
      </div>
      <div className="info-card">
        <div className="card-title">
          <strong>Quick Notes</strong>
          <span>✎</span>
        </div>
        <textarea placeholder="Add your personal notes for this lecture..." />
      </div>
    </div>
  );
};

export default RightInfoPanel;