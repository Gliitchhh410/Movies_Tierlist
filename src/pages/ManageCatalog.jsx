import { useContext } from 'react';
import { Link } from 'react-router-dom';
import MovieContext from '../context/MovieContext.jsx';


const ManageCatalog = () => {
    const { movies, deleteMovie, loading } = useContext(MovieContext)

    if (loading) {
        return <p className="text-center text-gray-400 mt-10">Loading Catalogs...</p>
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 border-b border-slate-700 pb-2"> Manage Catalog</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {movies.map((movie) => (
                    <div key={movie.id} className="bg-slate-700 p-4 rounded shadow-lg overflow-hidden flex flex-col justify-between border-1 border-slate-950">
                        {/* Movie Poster Image */}
                        {movie.poster_path ? (
                            <img
                                src={movie.poster_path}
                                alt={movie.original_title}
                                className="w-full h-80 object-cover border-b border-slate-600"
                                loading="lazy"
                            />
                        ) : (
                            <div className="w-full h-80 bg-slate-800 flex items-center justify-center text-gray-500 border-b border-slate-600">
                                No Poster Available
                            </div>
                        )}
                        <div>
                            <h2 className="text-xl font-bold text-white mb-2">{movie.original_title}</h2>
                            <p className="text-sm text-gray-300 line-clamp-3 mb-3">{movie.overview}</p>
                        </div>
                        <div className="flex gap-2 border-t border-slate-600 pt-3">
                            <Link to={`/edit/${movie.id}`} className="flex-1 text-center bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded font-semibold transition-colors">
                                Edit
                            </Link>
                            <button onClick={() => deleteMovie(movie.id)} className="flex-1 bg-red-600 hover:bg-red-500 text-white py-1.5 rounded font-semibold transition-colors">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default ManageCatalog;