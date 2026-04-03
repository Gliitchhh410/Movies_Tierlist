import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieContext, { MovieProvider } from './context/MovieContext.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import ManageCatalog from './pages/ManageCatalog';
import MovieForm from './pages/MovieForm';
import TierBoard from './pages/TierBoard';



function App() {
  return (
    <MovieProvider>
      <Router>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<TierBoard />} />
            <Route path="/manage" element={<ManageCatalog />} />
            <Route path="/add" element={<MovieForm />} />
            <Route path="/edit/:id" element={<MovieForm />} />
          </Route>
        </Routes>
      </Router>
    </MovieProvider>
  )
}

export default App
