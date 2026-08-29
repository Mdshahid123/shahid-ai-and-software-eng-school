import React from 'react';
import './CoursePlayerHeader.css';

const CoursePlayerHeader = () => {
  // ─── Hard-coded data ───
  const courseName = 'Python for Beginners';
  const moduleName = 'Module 2';
  const topicName = 'Variables & Data Types';
  const completed = 3;
  const total = 20;
  
  // Calculate progress
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <header className="cp-header">
      {/* ─── Left: Breadcrumb ─── */}
      <div className="cp-header-left">
        <div className="cp-breadcrumb">
          <span className="cp-breadcrumb-item">{courseName}</span>
          <span className="cp-breadcrumb-separator">›</span>
          <span className="cp-breadcrumb-item">{moduleName}</span>
          <span className="cp-breadcrumb-separator">›</span>
          <span className="cp-breadcrumb-item cp-breadcrumb-current">{topicName}</span>
        </div>
      </div>

      {/* ─── Right: Progress ─── */}
      <div className="cp-header-right">
        <span className="cp-progress-label">Progress</span>
        <div className="cp-progress-track">
          <div 
            className="cp-progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <span className="cp-progress-percentage">{progress}%</span>
      </div>
    </header>
  );
};

export default CoursePlayerHeader;