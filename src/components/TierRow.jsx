import { useState } from 'react';
import DraggableMovie from './DraggableMovie';


const TierRow = ({ tier, color, movies, onDropMovie }) => {
    const [isOver, setIsOver] = useState(false)

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsOver(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        setIsOver(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        const movieId = e.dataTransfer.getData('text/plain')
        onDropMovie(movieId, tier)
        setIsOver(false)
    }

    return (
        <div
            className={`flex border-b border-slate-900 min-h-[120px] transition-colors duration-200 ${isOver ? 'bg-slate-700' : 'bg-slate-800'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {/* Tier Label Block */}
            <div className={`w-24 flex-shrink-0 flex items-center justify-center text-4xl font-black text-slate-900 border-r border-slate-900 ${color}`}>
                {tier}
            </div>

            {/* Movie Cards Container */}
            <div className="flex-1 p-3 flex gap-3 overflow-x-auto items-center">
                {movies.map((m) => (
                    <DraggableMovie key={m.id} movie={m} />
                ))}
            </div>
        </div>
    );
}

export default TierRow;

