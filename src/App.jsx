import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieContext, { MovieProvider } from './context/MovieContext.jsx';
const TierBoard = () => <div><h2>Tier Board</h2></div>;
const MovieDetails = () => <div><h2>Movie Details & Edit Form</h2></div>;
const AddMovie = () => <div><h2>Add Movie Form</h2></div>;
function App() {
  return (
    <MovieProvider>
      <Router>
        <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: '1rem' }}>Tier Board</Link>
          <Link to="/add">Add New Movie</Link>
        </nav>
        <main style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<TierBoard />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/add" element={<AddMovie />} />
          </Routes>
        </main>
      </Router>
    </MovieProvider>
  )
}

export default App
