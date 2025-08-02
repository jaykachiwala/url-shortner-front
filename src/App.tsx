import { Routes, Route } from 'react-router-dom';
import UrlShortenerForm from './components/UrlShortenerForm';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
  return (
    <Routes>
      <Route path="/" element={<UrlShortenerForm />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
