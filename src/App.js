// Fest - A simple React app
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import './App.css';
import Team from './Team';
import Contact from './Contact'
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Team />} />
           <Route path="/con" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
