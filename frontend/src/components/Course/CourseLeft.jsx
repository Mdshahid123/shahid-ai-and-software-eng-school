import React from 'react'

const CourseLeft = () => {
  return (
    <>
      {/* Left column */}
          <div className="course-left">
            {/* What You'll Learn */}
            <section className="course-section">
              <h2>What You'll Learn</h2>
              <div className="learn-grid">
                {course.whatYouLearn.map((item, i) => (
                  <div key={i} className="learn-item">
                    <span className="check-icon">✅</span>
                    {item}
                  </div>
                ))}
              </div>
            </section>

            {/* Syllabus */}
            <section className="course-section">
              <h2>Course Content</h2>
              <div className="syllabus">
                {course.syllabus.map((module, idx) => {
                  const isExpanded = expandedModules[idx];
                  const lectureCount = module.lectures.length;
                  return (
                    <div key={idx} className="module-wrapper">
                      <div
                        className="module-header"
                        onClick={() => toggleModule(idx)}
                      >
                        <div className="module-title">
                          <span className="module-number">{String(idx + 1).padStart(2, '0')}</span>
                          {module.moduleTitle}
                        </div>
                        <div className="module-meta">
                          <span>{lectureCount} lectures</span>
                          <span className="toggle-icon">{isExpanded ? '−' : '+'}</span>
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="module-lectures">
                          {module.lectures.map((lec, li) => (
                            <div key={li} className="lecture-item">
                              <span className="lecture-title">▶ {lec.lectureTitle}</span>
                              <span className="lecture-duration">{lec.videoDuration}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Requirements */}
            <section className="course-section">
              <h2>Requirements</h2>
              <ul className="requirements-list">
                {course.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </section>

            {/* Description */}
            <section className="course-section">
              <h2>Description</h2>
              <p className="course-long-desc">{course.longDescription}</p>
            </section>
          </div>
    </>

  )
}

export default CourseLeft
