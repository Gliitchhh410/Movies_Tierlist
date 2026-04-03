import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MovieContext from '../context/MovieContext';


const MovieForm = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { movies, addMovie, updateMovie } = useContext(MovieContext)
    const [formData, setFormData] = useState({
        original_title: '',
        overview: '',
        release_date: ''
    });

    useEffect(() => {
        if (id, movies.length > 0) {
            const movieToEdit = movies.find((m) => m.id === id)
            if (movieToEdit) {
                // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
                setFormData({
                    original_title: movieToEdit.original_title || '',
                    overview: movieToEdit.overview || '',
                    release_date: movieToEdit.release_date || ''
                })
            }
        }
    }, [id, movies])

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (id) {
            await updateMovie(id, formData)
        } else {
            await addMovie(formData);
        }
        navigate('/manage')
    }


    return (
        <div className="max-w-2xl mx-auto bg-slate-700 p-6 rounded shadow mt-6">
            <h1 className="text-2xl font-bold mb-6 border-b border-slate-600 pb-2">
                {id ? 'Edit Movie' : 'Add New Movie'}
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                    <label className="block text-sm font-bold mb-1 text-gray-200">Original Title</label>
                    <input
                        type="text"
                        name="original_title"
                        value={formData.original_title}
                        onChange={handleChange}
                        required
                        className="w-full p-2.5 bg-slate-800 text-white rounded border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold mb-1 text-gray-200">Overview</label>
                    <textarea
                        name="overview"
                        value={formData.overview}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full p-2.5 bg-slate-800 text-white rounded border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-bold mb-1 text-gray-200">Release Date</label>
                    <input
                        type="text"
                        name="release_date"
                        value={formData.release_date}
                        onChange={handleChange}
                        placeholder="e.g., 2024-10-15"
                        className="w-full p-2.5 bg-slate-800 text-white rounded border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                </div>

                <div className="flex justify-end gap-3 mt-2">
                    <button
                        type="button"
                        onClick={() => navigate('/manage')}
                        className="px-5 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded font-bold transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold transition-colors"
                    >
                        {id ? 'Save Changes' : 'Add Movie'}
                    </button>
                </div>
            </form>
        </div>
    );
}
export default MovieForm;