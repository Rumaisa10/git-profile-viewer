import {  useState } from "react";
import UserProfile from "./UserProfile";

export default function App() {
  const [username, setUsername] = useState("");
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (username.trim()) setSearch(username.trim());
  };

  return (
    <div className="max-w-xl mx-auto mt-10 px-5 font-sans">
      <h1 className="text-3xl font-bold mb-6">GitHub Profile Viewer</h1>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 px-3 py-2 text-base border border-gray-300 rounded"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 text-base bg-black text-white rounded cursor-pointer hover:bg-gray-800"
        >
          Search
        </button>
      </div>

      {search && (
        <p className="mt-4 text-gray-600">
          Searching for: <strong className="text-black">{search}</strong>
        </p>

      )}
      {search && <UserProfile username={username}></UserProfile>}
    </div>
  );
}