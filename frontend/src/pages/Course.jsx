import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Course.css';
import NavBar from '../components/Home/NavBar';
import { FaBookReader } from "react-icons/fa";
import { VscAccount } from "react-icons/vsc";
import { FaFolderPlus } from "react-icons/fa";
import { AiFillSafetyCertificate } from "react-icons/ai"
import { IoIosLock } from "react-icons/io";
import { IoIosStar } from "react-icons/io";

// ─── Mock Course Data ───
const mockCourse = {
  _id: 'mock-mern-001',
  courseName: 'MERN Stack Web Development',
  courseDescription: 'Master MongoDB, Express.js, React, and Node.js to build full‑stack web applications from scratch.',
  longDescription: 'This comprehensive MERN Stack course takes you from a beginner to a confident full‑stack developer. You\'ll build multiple real‑world projects, learn to design REST APIs, create dynamic frontends with React, manage data with MongoDB, and deploy your apps to the cloud.',
  image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
  price: 4999,
  originalPrice: 9999,
  level: 'Intermediate',
  duration: '4',
  whatYouLearn: [
    'Build full‑stack applications with MERN stack',
    'Create RESTful APIs with Express and Node.js',
    'Design interactive UIs with React and hooks',
    'Manage data with MongoDB and Mongoose',
    'Implement authentication and authorization',
    'Deploy applications to production',
    'Work with third‑party APIs and services'
  ],
  requirements: [
    'Basic JavaScript knowledge',
    'HTML & CSS fundamentals',
    'A computer with internet access'
  ],
  syllabus: [
    {
      moduleTitle: 'Introduction to MERN Stack',
      lectures: [
        { lectureTitle: 'Course Overview', videoDuration: '5:30' },
        { lectureTitle: 'Setting Up the Environment', videoDuration: '8:15' },
        { lectureTitle: 'Your First Node.js App', videoDuration: '12:00' },
        { lectureTitle: 'Understanding npm and Modules', videoDuration: '10:45' }
      ]
    },
    {
      moduleTitle: 'Backend Development with Node.js & Express',
      lectures: [
        { lectureTitle: 'Express.js Fundamentals', videoDuration: '15:20' },
        { lectureTitle: 'Routing and Middleware', videoDuration: '18:30' },
        { lectureTitle: 'REST API Design', videoDuration: '22:10' },
        { lectureTitle: 'Working with MongoDB', videoDuration: '20:45' },
        { lectureTitle: 'Mongoose ODM', videoDuration: '25:00' }
      ]
    },
    {
      moduleTitle: 'Frontend Development with React',
      lectures: [
        { lectureTitle: 'React Components', videoDuration: '15:20' },
        { lectureTitle: 'State and Props', videoDuration: '18:45' },
        { lectureTitle: 'Hooks (useState, useEffect)', videoDuration: '22:10' },
        { lectureTitle: 'React Router', videoDuration: '20:30' },
        { lectureTitle: 'State Management with Context API', videoDuration: '25:00' }
      ]
    },
    {
      moduleTitle: 'Authentication & Authorization',
      lectures: [
        { lectureTitle: 'JWT Authentication', videoDuration: '15:20' },
        { lectureTitle: 'Protected Routes', videoDuration: '18:45' },
        { lectureTitle: 'Login/Register Flow', videoDuration: '22:10' }
      ]
    },
    {
      moduleTitle: 'Final Project – Full Stack Application',
      lectures: [
        { lectureTitle: 'Project Setup', videoDuration: '15:20' },
        { lectureTitle: 'Building the API', videoDuration: '18:45' },
        { lectureTitle: 'Building the Frontend', videoDuration: '22:10' },
        { lectureTitle: 'Connecting Frontend to Backend', videoDuration: '20:30' },
        { lectureTitle: 'Deployment', videoDuration: '25:00' }
      ]
    }
  ],
  instructor: {
    name: 'Shahid',
    profilePicture: 'https://randomuser.me/api/portraits/men/32.jpg',
    bio: 'Full Stack Developer & AI Expert | 5+ Years Teaching Experience'
  }
};

// ─── Component ───
const Course = () => {
  const course = mockCourse;
  const [showPayment, setShowPayment] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [expandedModules, setExpandedModules] = useState({});

  const toggleModule = (index) => {
    setExpandedModules(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleEnroll = () => {
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setEnrolling(true);
    setTimeout(() => {
      setEnrolling(false);
      setShowPayment(false);
      alert('✅ Enrollment successful! (Demo)');
    }, 1500);
  };

  return (


    <>

    {/* <NavBar></NavBar> */}
    <div className="course-landing">
      {/* ─── Hero ─── */}
      <section className="course-hero">
        <div className="course-hero-grid"></div>
        <div className="container course-hero-container">
          <div className="course-hero-content">
            <div className="course-badge">{course.level} • {course.duration} Months</div>
            <h1 className="course-title">{course.courseName}</h1>
            <p className="course-description">{course.courseDescription}</p>
            <div className="course-meta">
              <span><IoIosStar /> 4.9 (2.5k ratings)</span>
              <span><VscAccount /> {course.instructor.name}</span>
              <span><FaBookReader /> {course.syllabus.reduce((acc, m) => acc + m.lectures.length, 0)} lectures</span>
            </div>
            <button className="btn btn-primary btn-large" onClick={handleEnroll}>
              Enroll Now – ₹{course.price}
            </button>
          </div>
          <div className="course-hero-image">
            <img  src="https://skillbridgetech.in/uploads/images/instructorImage-1779512463885-182335873.png" alt={course.courseName} />
          </div>
        </div>
      </section>

      {/* ─── Main Content ─── */}
        <div className="course-grid">

          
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
                <li><FaFolderPlus /> Downloadable resources</li>
                <li><AiFillSafetyCertificate /> Certificate of Completion</li>
                <li><IoIosLock /> Lifetime access</li>
              </ul>
              <button className="btn btn-primary btn-block" onClick={handleEnroll}>
                Enroll Now
              </button>
             
            </div>
          </div>


        </div>
  

      {/* ─── Payment Modal ─── */}
      {showPayment && (
        <div className="modal-overlay" onClick={() => setShowPayment(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>Secure Payment</h2>
            <form onSubmit={(e) => { e.preventDefault(); handlePaymentSuccess(); }}>
              <input type="text" placeholder="Cardholder Name" required />
              <input type="text" placeholder="Card Number" required />
              <div className="row">
                <input type="text" placeholder="MM/YY" required />
                <input type="text" placeholder="CVV" required />
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={enrolling}>
                {enrolling ? 'Processing...' : `Pay ₹${course.price}`}
              </button>
            </form>
            <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => setShowPayment(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
    </>

  );
};

export default Course