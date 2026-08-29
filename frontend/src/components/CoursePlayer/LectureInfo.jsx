import React from 'react';
import './LectureInfo.css';

const LectureInfo = ({ lecture }) => {
  if (!lecture) return null;

  // Mock "In this lecture you will learn" items – you can add this to your lecture data
  const defaultLearnItems = [
    'What is a variable?',
    'Rules for naming variables',
    'Different data types in Python',
    'Examples of each data type'
  ];

  const learnItems = lecture.learnItems || defaultLearnItems;

  return (
    <div className="lecture-info">
      <h3 className="lecture-info-title">{lecture.lectureTitle}</h3>
      <p className="lecture-info-desc">{lecture.description}</p>
      <div className="lecture-info-learn">
        <h4>In this lecture you will learn:</h4>
        <ul>
          {learnItems.map((item, i) => (
            <li key={i}>✅ {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LectureInfo;