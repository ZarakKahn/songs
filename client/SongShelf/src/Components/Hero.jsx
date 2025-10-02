import { useEffect, useState } from "react";
import axios from "axios";

export default function MusicLibrary() {
  const [musicFiles, setMusicFiles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMusic = async () => {
      try {
        const res = await axios.get("http://localhost:8001/api/music");
        setMusicFiles(res.data);
      } catch (error) {
        console.error("Error fetching music:", error);
      }
    };
    fetchMusic();
  }, []);

  const filtered = musicFiles.filter(
    (file) =>
      file.singer.toLowerCase().includes(search.toLowerCase()) ||
      file.song.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center p-6">
      <h1 className="text-4xl text-white font-bold mb-6">
        🎧 My Music Library
      </h1>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search songs or singers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md px-4 py-2 mb-6 rounded-lg text-black"
      />

      {/* Songs Table */}
      <div className="w-full max-w-4xl overflow-hidden rounded-lg shadow-lg">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="py-3 px-4 text-left font-bold capitalize">
                Singer
              </th>
              <th className="py-3 px-4 text-left font-bold capitalize">
                Songs
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-700 divide-y divide-gray-600">
            {filtered.map((file, index) => (
              <tr key={index} className="hover:bg-gray-600 transition">
                <td className="py-2 px-4 capitalize">{file.singer}</td>
                <td className="py-2 px-4 capitalize">{file.song}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="mt-4 text-gray-400">No songs found 😢</p>
      )}
    </div>
  );
}
