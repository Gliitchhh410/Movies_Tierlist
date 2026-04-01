import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieContext, { MovieProvider } from './context/MovieContext.jsx';
const TierBoard = () => <div><h2>Tier Board (S to F) & Unranked Pool</h2></div>;
const ManageCatalog = () => <div><h2>Movie Catalog (List with Edit/Delete buttons)</h2></div>;
const MovieForm = () => <div><h2>Add / Edit Movie Form</h2></div>;
function App() {
  return (
    <MovieProvider>
      <Router>
        {/* Navigation Bar */}
        <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '1rem' }}>
          <Link to="/">Tier Board</Link>
          <Link to="/manage">Manage Catalog</Link>
          <Link to="/add">Add New Movie</Link>
        </nav>

        <main style={{ padding: '2rem' }}>
          <Routes>
            {/* The ranking interface */}
            <Route path="/" element={<TierBoard />} />

            {/* The CRUD interfaces */}
            <Route path="/manage" element={<ManageCatalog />} />
            <Route path="/add" element={<MovieForm />} />
            <Route path="/edit/:id" element={<MovieForm />} />
          </Routes>
        </main>
      </Router>
    </MovieProvider>
  );
}

export default App
