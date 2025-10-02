import React, { useState, useEffect } from "react";

const Downloads = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const response = await fetch(
          "https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=daft_punk"
        );

        // Handle HTTP errors
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setAlbums(data.album || []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlbums();
  }, []);

  if (loading) {
    return <div>Loading albums...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (albums.length === 0) {
    return <div>No albums found for Daft Punk.</div>;
  }

  return (
    <div>
      <h1 className="mt-2 text-black text-3xl text-center font-bold mb-6">Albums</h1>
      <ul className="mx-auto grid grid-cols-2 w-fit mb-2 md:grid-cols-2 gap-8">
        {albums.map((album) => (  
          <li key={album.idAlbum} className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-white">{album.strAlbum}</h2>
            <p className="text-gray-400 mt-2">
              Year Released: {album.intYearReleased}
            </p>
            {album.strAlbumThumb && (
              <img
                src={album.strAlbumThumb}
                alt={`${album.strAlbum} album art`}
                className="mt-4 rounded-md w-96"
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Downloads;
