import React from 'react'

const CourseRight = () => {
  return (
     
          {/* Right column – Pricing Card */}
          <div className="course-right">
            <div className="pricing-card">
              <div className="pricing-image">
                <img src={course.image} alt={course.courseName} />
              </div>
              <h3 className="pricing-title">{course.courseName}</h3>
              <div className="pricing-price">
                <span className="current-price">₹{course.price}</span>
                <span className="original-price">₹{course.originalPrice}</span>
                <span className="discount-badge">
                  {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% off
                </span>
              </div>
              <ul className="pricing-features">
                <li>📹 {course.syllabus.reduce((acc, m) => acc + m.lectures.length, 0)} lectures</li>
                <li>📁 Downloadable resources</li>
                <li>📜 Certificate of Completion</li>
                <li>🔒 Lifetime access</li>
              </ul>
              <button className="btn btn-primary btn-block" onClick={handleEnroll}>
                Enroll Now
              </button>
              <p className="pricing-guarantee">✅ 7-day money-back guarantee</p>
            </div>
          </div>   
  )
}

export default CourseRight
