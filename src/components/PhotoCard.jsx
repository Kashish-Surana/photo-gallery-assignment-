export default function PhotoCard({ photo, toggleFav, isFav }) {
    return (
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
  
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-48 object-cover rounded-t-lg"
        />
  
        <div className="flex justify-between items-center p-3">
  
          <p className="text-sm font-medium">{photo.author}</p>
  
          <button
            onClick={() => toggleFav(photo)}
            className="text-xl"
          >
            {isFav ? "❤️" : "🤍"}
          </button>
  
        </div>
  
      </div>
    );
  }
  