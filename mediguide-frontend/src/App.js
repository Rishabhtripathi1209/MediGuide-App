import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import DoctorProfile from './pages/DoctorProfile';
import BookAppointment from './pages/BookAppointment';
import UnifiedDiseaseChecker from './pages/UnifiedDiseaseChecker'; // Used for both modes

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/book/:doctorId" element={<BookAppointment />} />
        <Route path="/symptom-checker" element={<UnifiedDiseaseChecker mode="symptom" />} />
        <Route path="/image-checker" element={<UnifiedDiseaseChecker mode="image" />} />
      </Routes>
    </Router>
  );
}

export default App;
