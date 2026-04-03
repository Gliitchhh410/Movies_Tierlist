const DraggableMovie = ({ movie }) => {
    const handleDragStart = (e) => {
        e.dataTransfer.setData('text/plain', movie.id)
    }

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="w-20 h-28 flex-shrink-0 cursor-grab active:cursor-grabbing hover:scale-105 transition-transform"
            title={movie.original_title}
        >
            {movie.poster_path ? (
                <img
                    src={movie.poster_path}
                    alt={movie.original_title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
            ) : (
                <div className="w-full h-full bg-slate-800 border border-slate-600 text-[10px] flex items-center justify-center text-center p-1 rounded overflow-hidden">
                    {movie.original_title}
                </div>
            )}
        </div>
    )
}

export default DraggableMovie;