import React, { useMemo } from "react";
import "./CourseSidebar.css";

const courseModules = [
  {
    id: 1,
    title: "Introduction to Web Development",
    lectures: [
      {
        id: 101,
        title: "What is Web Development?",
        duration: "12:35",
        completed: true,
      },
      {
        id: 102,
        title: "How Websites Work",
        duration: "18:20",
        completed: true,
      },
      {
        id: 103,
        title: "Frontend vs Backend",
        duration: "15:42",
        completed: false,
      },
      {
        id: 104,
        title: "Developer Tools Setup",
        duration: "21:10",
        completed: false,
      },
    ],
  },

  {
    id: 2,
    title: "HTML Fundamentals",
    lectures: [
      {
        id: 201,
        title: "Introduction to HTML",
        duration: "14:22",
        completed: true,
      },
      {
        id: 202,
        title: "HTML Elements",
        duration: "20:15",
        completed: true,
      },
      {
        id: 203,
        title: "Forms and Inputs",
        duration: "25:40",
        completed: false,
      },
      {
        id: 204,
        title: "Semantic HTML",
        duration: "18:32",
        completed: false,
      },
    ],
  },

  {
    id: 3,
    title: "CSS Fundamentals",
    lectures: [
      {
        id: 301,
        title: "Introduction to CSS",
        duration: "16:20",
        completed: true,
      },
      {
        id: 302,
        title: "Selectors",
        duration: "19:45",
        completed: true,
      },
      {
        id: 303,
        title: "Box Model",
        duration: "22:10",
        completed: false,
      },
      {
        id: 304,
        title: "Flexbox",
        duration: "27:30",
        completed: false,
      },
      {
        id: 305,
        title: "CSS Grid",
        duration: "30:15",
        completed: false,
      },
    ],
  },

  {
    id: 4,
    title: "JavaScript Fundamentals",
    lectures: [
      {
        id: 401,
        title: "Introduction to JavaScript",
        duration: "17:30",
        completed: false,
      },
      {
        id: 402,
        title: "Variables and Data Types",
        duration: "24:15",
        completed: false,
      },
      {
        id: 403,
        title: "Operators",
        duration: "21:45",
        completed: false,
      },
      {
        id: 404,
        title: "Conditional Statements",
        duration: "26:20",
        completed: false,
      },
      {
        id: 405,
        title: "Loops",
        duration: "29:40",
        completed: false,
      },
    ],
  },

  {
    id: 5,
    title: "React Fundamentals",
    lectures: [
      {
        id: 501,
        title: "Introduction to React",
        duration: "18:30",
        completed: false,
      },
      {
        id: 502,
        title: "Components",
        duration: "23:15",
        completed: false,
      },
      {
        id: 503,
        title: "Props and State",
        duration: "31:20",
        completed: false,
      },
      {
        id: 504,
        title: "React Hooks",
        duration: "35:10",
        completed: false,
      },
    ],
  },
];

function CourseSidebar({
  activeLecture,
  setActiveLecture,
  completedLectures,
  setCompletedLectures,
}) {
  const toggleLecture = (lectureId) => {
    setCompletedLectures((previous) => {
      const updated = new Set(previous);

      if (updated.has(lectureId)) {
        updated.delete(lectureId);
      } else {
        updated.add(lectureId);
      }

      return updated;
    });
  };

  const getModuleProgress = (lectures) => {
    const completed = lectures.filter((lecture) =>
      completedLectures.has(lecture.id)
    ).length;

    if (lectures.length === 0) return 0;

    return Math.round((completed / lectures.length) * 100);
  };

  const totalLectures = useMemo(() => {
    return courseModules.reduce(
      (total, module) => total + module.lectures.length,
      0
    );
  }, []);

  const totalCompleted = completedLectures.size;

  const overallProgress =
    totalLectures > 0
      ? Math.round((totalCompleted / totalLectures) * 100)
      : 0;

  return (
    <aside className="course-sidebar">

      {/* Sidebar Header */}
      <div className="sidebar-header">

        <div className="course-heading">
          <span className="course-label">COURSE CONTENT</span>

          <h2>Full Stack Development</h2>
        </div>

        <div className="overall-progress">

          <div className="overall-progress-top">
            <span>Your Progress</span>

            <strong>{overallProgress}%</strong>
          </div>

          <div className="overall-progress-track">
            <div
              className="overall-progress-fill"
              style={{
                width: `${overallProgress}%`,
              }}
            />
          </div>

          <span className="progress-info">
            {totalCompleted} of {totalLectures} lectures completed
          </span>

        </div>
      </div>

      {/* Scrollable modules */}
      <div className="modules-container">

        {courseModules.map((module) => {

          const progress = getModuleProgress(module.lectures);

          return (
            <section
              className="module-card"
              key={module.id}
            >

              {/* Module Header */}
              <div className="module-header">

                <div className="module-number">
                  {module.id}
                </div>

                <div className="module-info">

                  <h3>{module.title}</h3>

                  <div className="module-meta">
                    <span>
                      {module.lectures.length} lectures
                    </span>

                    <span className="module-percentage">
                      {progress}%
                    </span>
                  </div>

                </div>

              </div>

              {/* Module Progress */}
              <div className="module-progress">

                <div className="module-progress-track">
                  <div
                    className="module-progress-fill"
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>

              </div>

              {/* Lectures */}
              <div className="lecture-list">

                {module.lectures.map((lecture) => {

                  const isCompleted =
                    completedLectures.has(lecture.id);

                  const isActive =
                    activeLecture === lecture.id;

                  return (
                    <div
                      key={lecture.id}
                      className={`lecture-item ${
                        isActive ? "active" : ""
                      } ${
                        isCompleted ? "completed" : ""
                      }`}
                      onClick={() =>
                        setActiveLecture(lecture.id)
                      }
                    >

                      {/* Checkbox */}
                      <button
                        className={`lecture-checkbox ${
                          isCompleted ? "checked" : ""
                        }`}
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleLecture(lecture.id);
                        }}
                        aria-label={
                          isCompleted
                            ? "Mark lecture incomplete"
                            : "Mark lecture complete"
                        }
                      >
                        {isCompleted && "✓"}
                      </button>

                      {/* Lecture icon */}
                      <div className="lecture-play">

                        {isActive ? (
                          <span className="playing-icon">
                            ▶
                          </span>
                        ) : (
                          <span>▶</span>
                        )}

                      </div>

                      {/* Lecture information */}
                      <div className="lecture-content">

                        <p className="lecture-title">
                          {lecture.title}
                        </p>

                        <span className="lecture-duration">
                          {lecture.duration}
                        </span>

                      </div>

                    </div>
                  );
                })}

              </div>

            </section>
          );
        })}

      </div>

    </aside>
  );
}

export default CourseSidebar;