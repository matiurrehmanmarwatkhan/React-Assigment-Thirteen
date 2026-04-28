import { useEffect, useRef, useState } from "react";
import { fetchUsers } from "./FetchApi";

const Api = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const inputRef = useRef(null);
  const topRef = useRef(null);

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div ref={topRef} className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-cyan-400 drop-shadow-[0_0_10px_#00ffff]">
        API Fetching Assigent
      </h1>

      <div className="flex gap-3 justify-center mb-6">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-cyan-400 bg-black text-white p-2 rounded 
          focus:outline-none focus:ring-2 focus:ring-cyan-400
          shadow-[0_0_10px_#00ffff]"
        />

        <button
          onClick={() => inputRef.current.focus()}
          className="bg-cyan-500 text-black px-4 py-2 rounded 
          shadow-[0_0_15px_#00ffff] hover:shadow-[0_0_25px_#00ffff] transition"
        >
          Focus Input
        </button>
      </div>

      {loading && (
        <p className="text-center text-cyan-300 animate-pulse">Loading...</p>
      )}

      <div className="grid md:grid-cols-1 gap-4">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-black border border-cyan-400 p-4 rounded 
            shadow-[0_0_15px_rgba(0,255,255,0.4)]"
          >
            <h2 className="font-bold text-lg text-cyan-300">{user.name}</h2>
            <p className="text-gray-300">{user.email}</p>
            <p className="text-green-400">{user.address.city}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => topRef.current.scrollIntoView({ behavior: "smooth" })}
        className="bg-green-500 text-black px-4 py-2 rounded mt-3 
        shadow-[0_0_15px_#00ff88] hover:shadow-[0_0_25px_#00ff88] transition"
      >
        Scroll to Top
      </button>
    </div>
  );
};

export default Api;
