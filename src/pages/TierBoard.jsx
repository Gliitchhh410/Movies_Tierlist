import { useContext } from 'react';
import MovieContext from '../context/MovieContext';
import TierRow from '../components/TierRow';
import DraggableMovie from '../components/DraggableMovie';


const TIER_CONFIG = [
    { tier: 'S', color: 'bg-red-500' },
    { tier: 'A', color: 'bg-orange-400' },
    { tier: 'B', color: 'bg-amber-400' },
    { tier: 'C', color: 'bg-green-400' },
    { tier: 'D', color: 'bg-blue-400' },
    { tier: 'F', color: 'bg-slate-400' },
];


const TierBoard = () => {
    const { movies, updateMovie, loading, resetAllTiers } = useContext(MovieContext)

    if (loading) {
        return <p className="text-center text-gray-400 mt-10">Loading Catalogs...</p>
    }

    const handleDropMovie = (id, newTier) => {
        const movie = movies.find((m) => m.id === id);
        // Only fire the API request if the tier actually changed
        if (movie && movie.tier !== newTier) {
            updateMovie(id, { tier: newTier });
        }
    };
    const validTiers = ['S', 'A', 'B', 'C', 'D', 'F'];
    const unrankedMovies = movies.filter((m) => !validTiers.includes(m.tier));
    console.log("All Movies:", movies);
    console.log("Unranked Movies:", unrankedMovies);
    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-end mb-4">
                <button
                    onClick={resetAllTiers}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold"
                >
                    Reset Board
                </button>
            </div>
            {/* The S-F Tier Grid */}
            <div className="border border-slate-900 rounded bg-slate-800 overflow-hidden shadow-2xl mb-8">
                {TIER_CONFIG.map(({ tier, color }) => (
                    <TierRow
                        key={tier}
                        tier={tier}
                        color={color}
                        // Pass only the movies that belong to this specific tier
                        movies={movies.filter((m) => m.tier === tier)}
                        onDropMovie={handleDropMovie}
                    />
                ))}
            </div>

            {/* The Unranked Pool (Also a drop zone to remove movies from tiers) */}
            <div
                className="bg-slate-700/50 rounded p-6 min-h-[160px] border-2 border-dashed border-slate-500"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                    e.preventDefault();
                    const movieId = e.dataTransfer.getData('text/plain');
                    handleDropMovie(movieId, 'Unranked');
                }}
            >
                <h2 className="text-xl font-bold mb-4 text-gray-300">Unranked Pool</h2>
                <div className="flex flex-wrap gap-3">
                    {unrankedMovies.map((m) => (
                        <DraggableMovie key={m.id} movie={m} />
                    ))}
                    {unrankedMovies.length === 0 && (
                        <p className="text-gray-500 italic w-full text-center mt-4">All movies ranked.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TierBoard;

