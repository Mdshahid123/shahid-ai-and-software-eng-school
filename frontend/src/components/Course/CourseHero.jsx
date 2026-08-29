import React from 'react'
const Hero = () => {
  return (

      <section className="course-hero">
        <div className="course-hero-grid"></div>
        <div className="container course-hero-container">
          <div className="course-hero-content">
            <div className="course-badge">{course.level} • {course.duration} Months</div>
            <h1 className="course-title">{course.courseName}</h1>
            <p className="course-description">{course.courseDescription}</p>
            <div className="course-meta">
              <span>⭐ 4.9 (2.5k ratings)</span>
              <span>👨‍🏫 {course.instructor.name}</span>
              <span>📚 {course.syllabus.reduce((acc, m) => acc + m.lectures.length, 0)} lectures</span>
            </div>
            <button className="btn btn-primary btn-large" onClick={handleEnroll}>
              Enroll Now – ₹{course.price}
            </button>
          </div>
          <div className="course-hero-image">
            <img src={course.image} alt={course.courseName} />
          </div>
        </div>
      </section>
  )
}

export default Hero


