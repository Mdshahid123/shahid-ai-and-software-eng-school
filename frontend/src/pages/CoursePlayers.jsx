import React, { useEffect, useMemo, useRef, useState } from "react";
import "./CoursePlayers.css";

/* ============================================================
   COURSE DATA
   Replace these demo URLs with your own video-server URLs.
============================================================ */

const courseModules = [
  {
    id: 1,
    title: "Module 1: Introduction",
    lessons: [
      {
        id: 1,
        title: "Introduction to Python",
        duration: "08:15",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
      {
        id: 2,
        title: "Python Setup and Installation",
        duration: "12:36",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
    ],
  },
  {
    id: 2,
    title: "Module 2: Python Basics",
    lessons: [
      {
        id: 3,
        title: "Variables & Data Types",
        duration: "14:28",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
      {
        id: 4,
        title: "Operators in Python",
        duration: "16:20",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
      {
        id: 5,
        title: "Conditional Statements",
        duration: "17:45",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
      {
        id: 6,
        title: "Loops in Python",
        duration: "18:30",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
      {
        id: 7,
        title: "Type Casting",
        duration: "10:10",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
    ],
  },
  {
    id: 3,
    title: "Module 3: Advanced Concepts",
    lessons: [
      {
        id: 8,
        title: "Lists in Python",
        duration: "15:20",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
      {
        id: 9,
        title: "Tuples in Python",
        duration: "11:20",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
    ],
  },
  {
    id: 4,
    title: "Module 4: Functions",
    lessons: [
      {
        id: 10,
        title: "Functions Introduction",
        duration: "14:40",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        qualities: {
          "360p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "720p": "https://www.w3schools.com/html/mov_bbb.mp4",
          "1080p": "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        caption: "",
      },
    ],
  },
];

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function CoursePlayer() {

  /* ==========================================================
     REFERENCES
  ========================================================== */

  const videoRef = useRef(null);
  const playerRef = useRef(null);

  /* ==========================================================
     ALL LESSONS
  ========================================================== */

  const allLessons = useMemo(() => {
    return courseModules.flatMap((module) => module.lessons);
  }, []);

  /* ==========================================================
     CURRENT LESSON
  ========================================================== */

  const [currentLessonId, setCurrentLessonId] = useState(3);

  const currentLesson = allLessons.find((lesson) => lesson.id === currentLessonId) || allLessons[0];
  const currentIndex = allLessons.findIndex((lesson) => lesson.id === currentLessonId);

  /* ==========================================================
     THEME
  ========================================================== */

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("skillbridge-theme");
    return savedTheme || "light";
  });

  useEffect(() => {
    localStorage.setItem("skillbridge-theme", theme);
  }, [theme]);

  /* ==========================================================
     VIDEO STATE
  ========================================================== */

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1.25);
  const [quality, setQuality] = useState("720p");
  const [captions, setCaptions] = useState(false);

  /* ==========================================================
     SETTINGS MENU
  ========================================================== */

  const [showSettings, setShowSettings] = useState(false);

  /* ==========================================================
     COMPLETED LESSONS
  ========================================================== */

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem("skillbridge-completed-lessons");
    return saved ? JSON.parse(saved) : [1, 2];
  });

  useEffect(() => {
    localStorage.setItem("skillbridge-completed-lessons", JSON.stringify(completedLessons));
  }, [completedLessons]);

  /* ==========================================================
     OVERALL COURSE PROGRESS
  ========================================================== */

  const courseProgress = allLessons.length === 0
    ? 0
    : Math.round((completedLessons.length / allLessons.length) * 100);

  /* ==========================================================
     MODULE OPEN/CLOSE
  ========================================================== */

  const [openModules, setOpenModules] = useState({
    1: true,
    2: true,
    3: false,
    4: false,
  });

  /* ==========================================================
     TABS
  ========================================================== */

  const [activeTab, setActiveTab] = useState("about");

  /* ==========================================================
     NOTES
  ========================================================== */

  const [notes, setNotes] = useState("");

  useEffect(() => {
    const savedNotes = localStorage.getItem(`lecture-note-${currentLessonId}`) || "";
    setNotes(savedNotes);
  }, [currentLessonId]);

  const saveNotes = (value) => {
    setNotes(value);
    localStorage.setItem(`lecture-note-${currentLessonId}`, value);
  };

  /* ==========================================================
     AI ASSISTANT
  ========================================================== */

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "user",
      text: "Why do we need variables in Python?",
      time: "11:35 AM",
    },
    {
      type: "ai",
      text: "Variables are used to store data values in memory so that we can use and manipulate that data throughout our program. They make our code dynamic and reusable.",
      time: "11:35 AM",
    },
  ]);

  /* ==========================================================
     LOAD NEW LESSON
  ========================================================== */

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    video.load();
  }, [currentLessonId]);

  /* ==========================================================
     VIDEO EVENT LISTENERS
  ========================================================== */

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration || 0);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      markComplete(currentLessonId);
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
  }, [currentLessonId]);

  /* ==========================================================
     PLAY / PAUSE
  ========================================================== */

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Video play failed:", error);
      }
    } else {
      video.pause();
    }
  };

  /* ==========================================================
     SKIP
  ========================================================== */

  const skip = (seconds) => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = video.currentTime + seconds;
    video.currentTime = Math.max(0, Math.min(newTime, video.duration || 0));
  };

  /* ==========================================================
     SEEK
  ========================================================== */

  const seekVideo = (event) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Number(event.target.value);
  };

  /* ==========================================================
     VOLUME
  ========================================================== */

  const changeVolume = (event) => {
    const value = Number(event.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.volume = value;
    video.muted = value === 0;
    setVolume(value);
    setMuted(value === 0);
  };

  /* ==========================================================
     MUTE
  ========================================================== */

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  /* ==========================================================
     PLAYBACK SPEED
  ========================================================== */

  const changeSpeed = (value) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = value;
    setSpeed(value);
  };

  /* ==========================================================
     QUALITY
  ========================================================== */

  const changeQuality = (newQuality) => {
    const video = videoRef.current;
    if (!video) return;

    const newSource = currentLesson.qualities?.[newQuality];
    if (!newSource) {
      setShowSettings(false);
      return;
    }

    const previousTime = video.currentTime;
    const wasPlaying = !video.paused;

    setQuality(newQuality);
    video.src = newSource;
    video.load();

    const restorePosition = () => {
      try {
        if (Number.isFinite(previousTime)) {
          video.currentTime = Math.min(previousTime, video.duration || previousTime);
        }
      } catch (error) {
        console.error(error);
      }
      if (wasPlaying) {
        video.play().catch(() => {});
      }
    };

    video.addEventListener("loadedmetadata", restorePosition, { once: true });
    setShowSettings(false);
  };

  /* ==========================================================
     CAPTIONS
  ========================================================== */

  const toggleCaptions = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!currentLesson.caption) {
      alert("No caption file is available for this lecture.");
      return;
    }

    const newState = !captions;
    for (let i = 0; i < video.textTracks.length; i++) {
      video.textTracks[i].mode = newState ? "showing" : "hidden";
    }
    setCaptions(newState);
  };

  /* ==========================================================
     FULLSCREEN
  ========================================================== */

  const fullscreen = async () => {
    if (!document.fullscreenElement) {
      try {
        await playerRef.current?.requestFullscreen();
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        await document.exitFullscreen();
      } catch (error) {
        console.error(error);
      }
    }
  };

  /* ==========================================================
     MARK COMPLETE
  ========================================================== */

  const markComplete = (lessonId) => {
    setCompletedLessons((previous) => {
      if (previous.includes(lessonId)) {
        return previous;
      }
      return [...previous, lessonId];
    });
  };

  /* ==========================================================
     TOGGLE COMPLETE
  ========================================================== */

  const toggleComplete = (lessonId) => {
    setCompletedLessons((previous) => {
      if (previous.includes(lessonId)) {
        return previous.filter((id) => id !== lessonId);
      }
      return [...previous, lessonId];
    });
  };

  /* ==========================================================
     MODULE OPEN/CLOSE
  ========================================================== */

  const toggleModule = (moduleId) => {
    setOpenModules((previous) => ({
      ...previous,
      [moduleId]: !previous[moduleId],
    }));
  };

  /* ==========================================================
     NEXT LESSON
  ========================================================== */

  const nextLesson = () => {
    if (currentIndex < allLessons.length - 1) {
      markComplete(currentLessonId);
      setCurrentLessonId(allLessons[currentIndex + 1].id);
    }
  };

  /* ==========================================================
     PREVIOUS LESSON
  ========================================================== */

  const previousLesson = () => {
    if (currentIndex > 0) {
      setCurrentLessonId(allLessons[currentIndex - 1].id);
    }
  };

  /* ==========================================================
     SEND AI QUESTION
  ========================================================== */

  const sendQuestion = () => {
    if (!question.trim()) {
      return;
    }

    const userQuestion = question.trim();
    const currentTimeString = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessages((previous) => [
      ...previous,
      {
        type: "user",
        text: userQuestion,
        time: currentTimeString,
      },
    ]);

    setQuestion("");

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          type: "ai",
          text: "This is a demo AI response. Connect your RAG backend here to answer questions using the current lecture transcript and course chunks.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 600);
  };

  /* ==========================================================
     FORMAT TIME
  ========================================================== */

  const formatTime = (seconds) => {
    if (!seconds || Number.isNaN(seconds)) {
      return "00:00";
    }

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <div className="skillbridge-player" data-theme={theme}>

      {/* ======================================================
          MINIMAL TOP HEADER
      ====================================================== */}

      <header className="sb-top-header">

        <div className="sb-brand">
          <div className="brand-logo">◆</div>
          <span>Skill<span>Bridge</span></span>
        </div>

        <div className="sb-header-right">

          <button className="nav-icon" title="Search">⌕</button>

          <button className="nav-icon notification" title="Notifications">
            ♧
            <i>3</i>
          </button>

          <div className="profile">
            <div className="profile-avatar">MS</div>
            <strong>Md Shahid</strong>
            <span>⌄</span>
          </div>

          <button
            className="theme-button"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            title="Toggle theme"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

        </div>

      </header>

      {/* ======================================================
          PAGE
      ====================================================== */}

      <div className="sb-page">

        {/* ====================================================
            LEFT COLUMN
        ==================================================== */}

        <main className="sb-main">

          {/* ==================================================
              BREADCRUMB (now inside left column, above video)
          ================================================== */}

          <div className="breadcrumb-bar">
            <span>Python for Beginners</span>
            <span>›</span>
            <span>Module 2</span>
            <span>›</span>
            <strong>{currentLesson.title}</strong>
          </div>

          {/* ==================================================
              VIDEO PLAYER
          ================================================== */}

          <div className="video-player-container" ref={playerRef}>

            {/* VIDEO SCREEN */}
            <div  className="video-screen">

              {/* <video
                ref={videoRef}
                className="sb-video"
                src={currentLesson.qualities?.[quality] || currentLesson.video}
                preload="metadata"
                playsInline
              >
                {currentLesson.caption && (
                  <track
                    kind="subtitles"
                    src={currentLesson.caption}
                    srcLang="en"
                    label="English"
                  />
                )}
              </video> */}
              
              <iframe style={{objectFit:"cover" ,aspectRatio:'16 / 9'}} width="100%" height="315px" src="https://www.youtube.com/embed/EVW4nj1jCy0?si=-EyIMTK5MJBrpa1a" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>

            {/* VIDEO CONTROLS */}
            <div className="video-controls">

              {/* PLAY */}
              <button
                onClick={togglePlay}
                className="video-control play-control"
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? "❚❚" : "▶"}
              </button>

              {/* BACKWARD */}
              <button
                onClick={() => skip(-10)}
                className="video-control"
                title="Backward 10 seconds"
              >
                ↶
              </button>

              {/* FORWARD */}
              <button
                onClick={() => skip(10)}
                className="video-control"
                title="Forward 10 seconds"
              >
                ↷
              </button>

              {/* SPEAKER */}
              <button
                onClick={toggleMute}
                className="video-control speaker"
                title="Mute / Unmute"
              >
                {muted ? "🔇" : "🔊"}
              </button>

              {/* VOLUME */}
              <input
                className="volume-range"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={muted ? 0 : volume}
                onChange={changeVolume}
                title="Volume"
              />

              {/* VIDEO SEEK */}
              <input
                className="video-range"
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                step="0.1"
                onChange={seekVideo}
              />

              {/* TIME */}
              <span className="video-time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              {/* SPEED */}
              <div className="video-setting">
                <button
                  className="speed-button"
                  onClick={() => setShowSettings(!showSettings)}
                  title="Playback speed"
                >
                  {speed}x
                </button>
              </div>

              {/* SETTINGS */}
              <div className="video-setting">

                <button
                  className="settings-button"
                  onClick={() => setShowSettings(!showSettings)}
                  title="Settings"
                >
                  ⚙
                </button>

                {showSettings && (
                  <div className="settings-menu">

                    {/* SPEED */}
                    <div className="settings-title">Playback Speed</div>
                    <div className="speed-options">
                      {[0.75, 1, 1.25, 1.5, 1.75, 2].map((value) => (
                        <button
                          key={value}
                          className={speed === value ? "selected" : ""}
                          onClick={() => changeSpeed(value)}
                        >
                          {value}x
                        </button>
                      ))}
                    </div>

                    {/* QUALITY */}
                    <div className="settings-title">Quality</div>
                    {["1080p", "720p", "360p"].map((value) => (
                      <button
                        key={value}
                        className={quality === value ? "quality-selected" : ""}
                        onClick={() => changeQuality(value)}
                      >
                        <span>{value}</span>
                        {quality === value && <span>✓</span>}
                      </button>
                    ))}

                    {/* CAPTIONS */}
                    <button onClick={toggleCaptions}>
                      <span>Captions</span>
                      <span>{captions ? "ON" : "OFF"}</span>
                    </button>

                  </div>
                )}

              </div>

              {/* FULLSCREEN */}
              <button
                onClick={fullscreen}
                className="video-control"
                title="Fullscreen"
              >
                ⛶
              </button>

            </div>

          </div>

          {/* ==================================================
              LECTURE NAVIGATION
          ================================================== */}

          <div className="lecture-navigation">

            <button
              onClick={previousLesson}
              disabled={currentIndex === 0}
              className="previous-button"
            >
              ← Previous Lecture
            </button>

            <strong>
              Lecture {currentIndex + 1} of {allLessons.length}
            </strong>

            <button
              onClick={nextLesson}
              disabled={currentIndex === allLessons.length - 1}
              className="next-button"
            >
              Next Lecture →
            </button>

          </div>

          {/* ==================================================
              LOWER CONTENT (Tabs + AI Panel)
          ================================================== */}

          <div className="lower-content">

            {/* ─── TABS ─── */}
            <section className="content-tabs">

              <div className="tabs-header">

                <button
                  className={activeTab === "about" ? "active-tab" : ""}
                  onClick={() => setActiveTab("about")}
                >
                  About
                </button>

                <button
                  className={activeTab === "notes" ? "active-tab" : ""}
                  onClick={() => setActiveTab("notes")}
                >
                  Notes
                </button>

                <button
                  className={activeTab === "resources" ? "active-tab" : ""}
                  onClick={() => setActiveTab("resources")}
                >
                  Resources
                </button>

                <button
                  className={activeTab === "downloads" ? "active-tab" : ""}
                  onClick={() => setActiveTab("downloads")}
                >
                  Downloads
                </button>

                <button
                  className={activeTab === "ai" ? "active-tab ai-tab" : "ai-tab"}
                  onClick={() => setActiveTab("ai")}
                >
                  AI Assistant ✦
                </button>

              </div>

              {/* ABOUT */}
              {activeTab === "about" && (
                <div className="tab-body">
                  <h2>{currentLesson.title}</h2>
                  <p>
                    In this lecture, you will learn important Python concepts and
                    understand how they are used in real-world programming.
                  </p>
                  <hr />
                  <h3>In this lecture you will learn:</h3>
                  <ul className="learning-list">
                    <li><span>✓</span> Understanding the concept</li>
                    <li><span>✓</span> Practical examples</li>
                    <li><span>✓</span> Common programming patterns</li>
                    <li><span>✓</span> Practice questions</li>
                  </ul>
                </div>
              )}

              {/* NOTES */}
              {activeTab === "notes" && (
                <div className="tab-body">
                  <h2>My Notes</h2>
                  <textarea
                    className="large-notes"
                    value={notes}
                    onChange={(event) => saveNotes(event.target.value)}
                    placeholder="Write your notes for this lecture..."
                  />
                </div>
              )}

              {/* RESOURCES */}
              {activeTab === "resources" && (
                <div className="tab-body">
                  <h2>Resources</h2>
                  <div className="resource-card">📄 Lecture Notes</div>
                  <div className="resource-card">💻 Practice Code</div>
                  <div className="resource-card">📝 Practice Questions</div>
                </div>
              )}

              {/* DOWNLOADS */}
              {activeTab === "downloads" && (
                <div className="tab-body">
                  <h2>Downloads</h2>
                  <div className="download-card">
                    <span>📄 Lecture PDF</span>
                    <button>Download</button>
                  </div>
                  <div className="download-card">
                    <span>💻 Source Code</span>
                    <button>Download</button>
                  </div>
                </div>
              )}

              {/* AI TAB */}
              {activeTab === "ai" && (
                <div className="tab-body">
                  <h2>AI Teaching Assistant</h2>
                  <p>Ask questions about the current lecture.</p>
                  <div className="ai-tab-input">
                    <input
                      value={question}
                      onChange={(event) => setQuestion(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          sendQuestion();
                        }
                      }}
                      placeholder="Ask anything about this lecture..."
                    />
                    <button onClick={sendQuestion}>➤</button>
                  </div>
                </div>
              )}

            </section>

            {/* ─── AI ASSISTANT PANEL ─── */}
            <section className="ai-panel">

              <div className="ai-header">
                <div className="ai-heading">
                  <div className="ai-logo">✦</div>
                  <strong>AI Assistant</strong>
                </div>
                <div className="ai-actions">↻ ⋮</div>
              </div>

              <div className="chat-area">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={
                      message.type === "user"
                        ? "chat-message user-chat"
                        : "chat-message ai-chat"
                    }
                  >
                    <p>{message.text}</p>
                    <small>
                      {message.time}
                      {message.type === "user" && <span> ✓✓</span>}
                    </small>
                  </div>
                ))}
              </div>

              <div className="ai-input">
                <input
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      sendQuestion();
                    }
                  }}
                  placeholder="Ask anything about this lecture..."
                />
                <button onClick={sendQuestion}>➤</button>
              </div>

            </section>

          </div>

        </main>

        {/* ====================================================
            RIGHT SIDEBAR (REDESIGNED, SCROLLABLE, THEMED)
        ==================================================== */}

        <aside className="course-sidebar">

          {/* ─── Overall Progress Card ─── */}
          <div className="sidebar-card progress-card">
            <div className="progress-card-header">
              <span className="progress-label">Course Progress</span>
              <span className="progress-count">
                {completedLessons.length} / {allLessons.length}
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${courseProgress}%` }} />
            </div>
            <div className="progress-percent">{courseProgress}%</div>
          </div>

          {/* ─── Course Content Card ─── */}
          <div className="sidebar-card content-card">
            <div className="content-card-header">
              <h3>Course Content</h3>
              <span className="lesson-badge">{allLessons.length} lessons</span>
            </div>

            <div className="modules-list">
              {courseModules.map((module) => {
                const completedInModule = module.lessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                const moduleProgress =
                  module.lessons.length === 0
                    ? 0
                    : Math.round((completedInModule / module.lessons.length) * 100);
                const isOpen = openModules[module.id];

                return (
                  <div className="module-item" key={module.id}>
                    {/* Module header */}
                    <div
                      className="module-head"
                      onClick={() => toggleModule(module.id)}
                    >
                      <div className="module-title">
                        <span>{module.title}</span>
                        <span className="module-meta">
                          {completedInModule}/{module.lessons.length}
                        </span>
                      </div>
                      <span className="module-toggle">{isOpen ? '−' : '+'}</span>
                    </div>

                    {/* Module progress bar */}
                    <div className="module-progress">
                      <div className="module-progress-bar">
                        <div style={{ width: `${moduleProgress}%` }} />
                      </div>
                      <span className="module-progress-text">{moduleProgress}%</span>
                    </div>

                    {/* Lessons (expandable) */}
                    {isOpen && (
                      <div className="lessons-list">
                        {module.lessons.map((lesson) => {
                          const completed = completedLessons.includes(lesson.id);
                          const active = lesson.id === currentLessonId;

                          return (
                            <div
                              key={lesson.id}
                              className={`lesson-item ${active ? 'active' : ''}`}
                            >
                              <button
                                className={`lesson-status ${completed ? 'done' : ''} ${active ? 'playing' : ''}`}
                                onClick={() => toggleComplete(lesson.id)}
                                title={completed ? 'Mark incomplete' : 'Mark complete'}
                              >
                                {completed ? '✓' : active ? '▶' : ''}
                              </button>
                              <button
                                className="lesson-link"
                                onClick={() => setCurrentLessonId(lesson.id)}
                              >
                                <span className="lesson-title">{lesson.title}</span>
                                <span className="lesson-duration">{lesson.duration}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── Quick Notes Card ─── */}
          <div className="sidebar-card notes-card">
            <div className="notes-header">
              <span>Quick Notes</span>
              <span className="notes-icon">✎</span>
            </div>
            <textarea
              className="notes-textarea"
              value={notes}
              onChange={(e) => saveNotes(e.target.value)}
              placeholder="Add your personal notes…"
            />
          </div>

        </aside>

      </div>

    </div>
  );

}