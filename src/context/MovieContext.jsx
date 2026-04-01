import React, { createContext, useState, useEffect } from 'react';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const API_URL = 'http://localhost:3001/data'

    useEffect(() => {
        fetchMovies()
    }, [])

    const fetchMovies = async () => {
        try {
            setLoading(true)
            const res = await fetch(API_URL)
            const data = await res.json()
            const processedData = data.map(movie => ({
                ...movie,
                tier: movie.tier || "UnRanked"
            }))
            setMovies(processedData)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    const addMovie = async (movieData) => {
        try {
            const payload = {
                ...movieData,
                id: crypto.randomUUID(),
                tier: "UnRanked",
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }
            const response = await fetch(API_URL,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                }
            )
            const newMovie = await response.json();
            setMovies((prev) => [...prev, newMovie]);
        } catch (error) {
            console.error(error);
        }
    }

    const updateMovie = async (Id, updatedFields) => {
        try {
            const payload = {
                ...updatedFields,
                updated_at: new Date().toISOString()
            };
            const response = await fetch(`${API_URL}/${Id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                }
            )
            const updatedMovie = await response.json();
            setMovies((prev) => prev.map((m) => (m.Id === Id ? updatedMovie : m)))
        } catch (error) {
            console.log(error);
        }
    }


    const deleteMovie = async (Id) => {
        try {
            await fetch(`${API_URL}/${Id}`, {
                method: 'DELETE',
            });
            setMovies((prev) => prev.filter((m) => m.Id !== Id))
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <MovieContext.Provider value={{ movies, loading, error, addMovie, updateMovie, deleteMovie }}>
            {children}
        </MovieContext.Provider>
    )
}


export default MovieContext;