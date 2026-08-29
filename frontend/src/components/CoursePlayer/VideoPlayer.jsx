import { useEffect, useMemo, useRef, useState } from "react";
import "./VideoPlayer.css";

// ─── Course Data ──────────────────────────────────────────
const courseModules = [
  {
    id: 1,
    title: "Module 1: Introduction",
    lessons: [
      { id: 1, title: "Introduction to Python", duration: "08:15", video: "/videos/introduction.mp4", caption: "/captions/introduction.vtt" },
      { id: 2, title: "Setup and Installation", duration: "12:36", video: "/videos/setup.mp4", caption: "/captions/setup.vtt" },
    ],
  },
  {
    id: 2,
    title: "Module 2: Python Basics",
    lessons: [
      { id: 3, title: "Variables & Data Types", duration: "14:28", video: "/videos/variables.mp4", caption: "/captions/variables.vtt" },
      { id: 4, title: "Operators in Python", duration: "16:20", video: "/videos/operators.mp4", caption: "/captions/operators.vtt" },
      { id: 5, title: "Conditional Statements", duration: "17:45", video: "/videos/conditions.mp4", caption: "/captions/conditions.vtt" },
      { id: 6, title: "Loops in Python", duration: "18:30", video: "/videos/loops.mp4", caption: "/captions/loops.vtt" },
    ],
  },
  {
    id: 3,
    title: "Module 3: Advanced Python",
    lessons: [
      { id: 7, title: "Lists", duration: "15:20", video: "/videos/lists.mp4", caption: "/captions/lists.vtt" },
      { id: 8, title: "Tuples", duration: "11:20", video: "/videos/tuples.mp4", caption: "/captions/tuples.vtt" },
    ],
  },
];

function CoursePlayer() {
  const videoRef = useRef(null);

  const [isDark, setIsDark] = useState(() => {
    // Check if user has a preference or stored preference
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [currentLessonId, setCurrentLessonId] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [activeTab, setActiveTab] = useState("about");
  const [notes, setNotes] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [openModules, setOpenModules] = useState({ 1: true, 2: true, 3: true });

  const allLessons = useMemo(() => courseModules.flatMap(m => m.lessons), []);
  const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
  const currentLesson = allLessons[currentIndex];
  const progress = allLessons.length === 0 ? 0 : (completedLessons.length / allLessons.length) * 100;

  // ─── Theme toggle ─────────────────────────────────────
  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
    document.body.classList.toggle("dark-mode", newDark);
  };

  // Apply theme on mount and when isDark changes
  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);
  }, [isDark]);

  // ─── Video logic ──────────────────────────────────────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.load();
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
  }, [currentLessonId]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      video.volume = volume;
      video.muted = isMuted;
      video.playbackRate = playbackRate;
    };
    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      markLessonComplete(currentLessonId);
    };
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);
    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
    };
  }, [volume, isMuted, playbackRate, currentLessonId]);

  // ─── Controls ─────────────────────────────────────────
  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try { await video.play(); } catch (error) { console.error("Video play error:", error); }
    } else {
      video.pause();
    }
  };

  const skip = (seconds) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(Math.max(video.currentTime + seconds, 0), video.duration || 0);
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Number(e.target.value);
  };

  const handleVolume = (e) => {
    const value = Number(e.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.volume = value;
    video.muted = value === 0;
    setVolume(value);
    setIsMuted(value === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const changeSpeed = (speed) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    setPlaybackRate(speed);
    setShowSpeedMenu(false);
  };

  const toggleCaptions = () => {
    const video = videoRef.current;
    if (!video) return;
    const tracks = video.textTracks;
    if (!tracks.length) {
      alert("No caption file is available for this lecture.");
      return;
    }
    const newState = !captionsEnabled;
    for (let i = 0; i < tracks.length; i++) {
      tracks[i].mode = newState ? "showing" : "hidden";
    }
    setCaptionsEnabled(newState);
  };

  const toggleFullscreen = async () => {
    const player = document.querySelector(".video-player");
    if (!document.fullscreenElement) {
      await player.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const markLessonComplete = (lessonId) => {
    setCompletedLessons(prev => prev.includes(lessonId) ? prev : [...prev, lessonId]);
  };

  const toggleLessonCompletion = (lessonId) => {
    setCompletedLessons(prev => prev.includes(lessonId) ? prev.filter(id => id !== lessonId) : [...prev, lessonId]);
  };

  const toggleModule = (moduleId) => {
    setOpenModules(prev => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const nextLesson = () => {
    if (currentIndex < allLessons.length - 1) {
      markLessonComplete(currentLessonId);
      setCurrentLessonId(allLessons[currentIndex + 1].id);
    }
  };

  const previousLesson = () => {
    if (currentIndex > 0) {
      setCurrentLessonId(allLessons[currentIndex - 1].id);
    }
  };

  const sendQuestion = () => {
    if (!question.trim()) return;
    const userQuestion = question.trim();
    setMessages(prev => [...prev, { type: "user", text: userQuestion }]);
    setQuestion("");
    setTimeout(() => {
      setMessages(prev => [...prev, {
        type: "ai",
        text: `This is an AI response related to "${currentLesson.title}". Connect your RAG backend here.`
      }]);
    }, 700);
  };

  const formatTime = (seconds) => {
    if (!seconds || Number.isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="course-player" data-theme={isDark ? "dark" : "light"}>
      {/* ─── NAVBAR ─── */}
      <header className="course-navbar">
       
        <div className="breadcrumb">
          <span>Python for Beginners</span>
          <span>›</span>
          <span>{currentLesson.title}</span>
        </div>
        <div className="navbar-progress">
          <span>Progress</span>
          <strong>{Math.round(progress)}%</strong>
          <div className="top-progress">
            <div style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDark ? "☀️" : "🌙"}
        </button>
      </header>

      {/* ─── MAIN LAYOUT ─── */}
      <main className="course-layout">
        {/* LEFT COLUMN */}
        <section className="course-main">
          {/* Video Player */}
          <div className="video-player">
            <video
              ref={videoRef}
              key={currentLesson.id}
              src={currentLesson.video}
              className="course-video"
              preload="metadata"
              playsInline
            >
              {currentLesson.caption && (
                <track kind="subtitles" src={currentLesson.caption} srcLang="en" label="English" />
              )}
            </video>

            {/* Controls */}
            <div className="video-controls">
              <button className="control" onClick={() => skip(-10)} title="Backward 10s">↶<small>10</small></button>
              <button className="play" onClick={togglePlay}>{isPlaying ? "❚❚" : "▶"}</button>
              <button className="control" onClick={() => skip(10)} title="Forward 10s">↷<small>10</small></button>
              <span className="video-time">{formatTime(currentTime)}</span>
              <input className="seek" type="range" min="0" max={duration || 0} step="0.1" value={currentTime} onChange={handleSeek} />
              <span className="video-time">{formatTime(duration)}</span>
              <button className="control" onClick={toggleMute} title="Mute">{isMuted ? "🔇" : "🔊"}</button>
              <input className="volume" type="range" min="0" max="1" step="0.01" value={isMuted ? 0 : volume} onChange={handleVolume} />
              <div className="menu-wrapper">
                <button className="control-text" onClick={() => setShowSpeedMenu(!showSpeedMenu)}>{playbackRate}x</button>
                {showSpeedMenu && (
                  <div className="dropdown">
                    {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(speed => (
                      <button key={speed} className={speed === playbackRate ? "selected-option" : ""} onClick={() => changeSpeed(speed)}>
                        {speed}x
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className={`caption ${captionsEnabled ? "active-caption" : ""}`} onClick={toggleCaptions}>CC</button>
              <button className="control" onClick={toggleFullscreen}>⛶</button>
            </div>
          </div>

          {/* Lecture Navigation */}
          <div className="lecture-navigation">
            <button onClick={previousLesson} disabled={currentIndex === 0}>← Previous Lecture</button>
            <span>Lecture {currentIndex + 1} of {allLessons.length}</span>
            <button onClick={nextLesson} disabled={currentIndex === allLessons.length - 1}>Next Lecture →</button>
          </div>

          {/* Tabs Section */}
          <div className="lecture-area">
            <div className="tabs">
              {["about", "notes", "resources", "ai"].map(tab => (
                <button
                  key={tab}
                  className={`${activeTab === tab ? "active" : ""} ${tab === "ai" ? "ai-tab" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "ai" ? "🤖 AI Assistant" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === "about" && (
                <>
                  <h2>{currentLesson.title}</h2>
                  <p>In this lecture you will learn important concepts with practical examples.</p>
                  <hr />
                  <h3>What you will learn</h3>
                  <ul>
                    <li>Understand the concept</li>
                    <li>Learn with practical examples</li>
                    <li>Write programs</li>
                    <li>Practice the concept</li>
                  </ul>
                </>
              )}
              {activeTab === "notes" && (
                <>
                  <h2>My Notes</h2>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your notes for this lecture..." />
                </>
              )}
              {activeTab === "resources" && (
                <>
                  <h2>Resources</h2>
                  <div className="resource">📄 Lecture Notes</div>
                  <div className="resource">💻 Practice Code</div>
                  <div className="resource">📝 Assignment</div>
                </>
              )}
              {activeTab === "ai" && (
                <div className="ai-tab-content">
                  <div className="ai-title">
                    <div>
                      <span className="ai-icon">🤖</span>
                      <div>
                        <strong>AI Teaching Assistant</strong>
                        <small>Ask questions about this lecture</small>
                      </div>
                    </div>
                  </div>
                  <div className="chat-messages">
                    {messages.length === 0 && (
                      <div className="ai-welcome">
                        <h3>👋 Hi!</h3>
                        <p>Ask me anything about <strong>{currentLesson.title}</strong></p>
                      </div>
                    )}
                    {messages.map((msg, idx) => (
                      <div key={idx} className={`message ${msg.type === "user" ? "user-message" : "ai-message"}`}>
                        {msg.text}
                      </div>
                    ))}
                  </div>
                  <div className="ai-input">
                    <input
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendQuestion()}
                      placeholder="Ask anything about this lecture..."
                    />
                    <button onClick={sendQuestion}>➤</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ─── SIDEBAR ─── */}
        <aside className="course-sidebar">
          <div className="sidebar-heading">
            <div>
              <h2>Course Content</h2>
              <small>{completedLessons.length} of {allLessons.length} completed</small>
            </div>
            <strong>{Math.round(progress)}%</strong>
          </div>
          <div className="sidebar-progress">
            <div style={{ width: `${progress}%` }} />
          </div>

          <div className="modules">
            {courseModules.map(module => {
              const moduleCompleted = module.lessons.filter(l => completedLessons.includes(l.id)).length;
              return (
                <div className="module" key={module.id}>
                  <button className="module-header" onClick={() => toggleModule(module.id)}>
                    <div>
                      <strong>{module.title}</strong>
                      <small>{moduleCompleted}/{module.lessons.length} completed</small>
                    </div>
                    <span>{openModules[module.id] ? "⌃" : "›"}</span>
                  </button>
                  {openModules[module.id] && (
                    <div className="module-lessons">
                      {module.lessons.map(lesson => {
                        const isActive = currentLessonId === lesson.id;
                        const isCompleted = completedLessons.includes(lesson.id);
                        return (
                          <div key={lesson.id} className={`lesson ${isActive ? "active-lesson" : ""}`}>
                            <input
                              type="checkbox"
                              checked={isCompleted}
                              onChange={() => toggleLessonCompletion(lesson.id)}
                            />
                            <button className="lesson-button" onClick={() => setCurrentLessonId(lesson.id)}>
                              <span className="lesson-title">{lesson.title}</span>
                              <span className="lesson-duration">{lesson.duration}</span>
                            </button>
                            {isActive && <span className="playing">▶</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="quick-notes">
            <div className="quick-notes-heading">
              <strong>Quick Notes</strong>
              <span>✎</span>
            </div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add your personal notes..." />
          </div>
        </aside>
      </main>
    </div>
  );
}

export default CoursePlayer;