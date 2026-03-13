import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouritesReducer, initialState } from "../reducer/favouritesReducer";

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    initialState
  );

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((p) =>
      p.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  const toggleFav = (photo) => {
    dispatch({ type: "TOGGLE_FAV", payload: photo });
  };

  if (loading)
    return (
      <div className="flex justify-center mt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2"></div>
      </div>
    );
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-4">

  <input
    type="text"
    placeholder="Search by author..."
    onChange={handleSearch}
    className="border p-3 mb-6 w-full rounded-lg"
  />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {filteredPhotos.map((photo) => (
          <div key={photo.id} className="border rounded p-2">

            <img
              src={photo.download_url}
              className="w-full h-40 object-cover"
            />

            <div className="flex justify-between mt-2">

              <p className="text-sm">{photo.author}</p>

              <button onClick={() => toggleFav(photo)}>
                {favourites.some((f) => f.id === photo.id)
                  ? "❤️"
                  : "🤍"}
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}