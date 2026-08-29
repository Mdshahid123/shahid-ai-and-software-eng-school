import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Course from "./pages/Course"
import CoursePlayer from './pages/CoursePlayer';
import CoursePlayers from './pages/CoursePlayers';
import CourseSidebar from './components/CoursePlayer/LectureSidebar';

function App() {
  return (


    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
        <Route path="/coursePlayer" element={<CoursePlayer />} />
        <Route path="/CoursePlayers" element={<CoursePlayers />} />
        <Route path="/CourseSidebar" element={<CourseSidebar />} />
      
      </Routes>
    
    </BrowserRouter>
    
    
  );
}

export default App;