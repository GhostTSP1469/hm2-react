import { useState, useEffect } from "react";

const API = "http://localhost:3001/users";

export default function App() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortStatus, setSortStatus] = useState(false);

  const getUsers = async () => {
    const res = await fetch(API);
    const users = await res.json();
    setData(users);
  };

  useEffect(() => {
    getUsers();
  }, []);

  const addUser = async () => {
    if (!name.trim()) return;

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        status: false,
      }),
    });

    setName("");
    getUsers();
  };

  const deleteUser = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    getUsers();
  };

  const startEdit = (user) => {
    setName(user.name);
    setEditId(user.id);
  };

  const saveEdit = async () => {
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editId,
        name,
        status: false,
      }),
    });

    setEditId(null);
    setName("");
    getUsers();
  };

  const toggleStatus = async (user) => {
    await fetch(`${API}/${user.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...user,
        status: !user.status,
      }),
    });

    getUsers();
  };

  let filtered = data
    .filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) => {
      if (statusFilter === "all") return true;
      if (statusFilter === "active") return u.status;
      if (statusFilter === "inactive") return !u.status;
    });

  if (sortStatus) {
    filtered = [...filtered].sort((a, b) => b.status - a.status);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black flex justify-center items-start p-10">

      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">

        <h1 className="text-4xl font-bold text-white mb-8 text-center tracking-wide">
          ⚡ User Manager
        </h1>

        <div className="flex gap-3 mb-5">

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter username..."
            className="flex-1 p-3 rounded-xl bg-white/20 text-white outline-none placeholder:text-gray-300 focus:ring-2 focus:ring-indigo-400"
          />

          {editId ? (
            <button
              onClick={saveEdit}
              className="px-5 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-xl text-white font-semibold transition"
            >
              Save
            </button>
          ) : (
            <button
              onClick={addUser}
              className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-white font-semibold transition"
            >
              Add
            </button>
          )}

        </div>

        <div className="flex gap-3 mb-7">

          <input
            placeholder="Search user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-white/20 text-white outline-none"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-3 rounded-xl bg-white/20 text-white"
          >
            <option value="all">all</option>
            <option value="active">active</option>
            <option value="inactive">inactive</option>
          </select>

          <button
            onClick={() => setSortStatus(!sortStatus)}
            className="bg-blue-500 hover:bg-blue-600 px-5 py-3 rounded-xl text-white"
          >
            sort
          </button>

        </div>

        <div className="space-y-4">

          {filtered.map((user) => (
            <div
              key={user.id}
              className="flex justify-between items-center bg-white/10 border border-white/10 rounded-xl p-4 hover:bg-white/20 transition duration-300"
            >

              <div className="flex items-center gap-4">

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={user.status}
                    onChange={() => toggleStatus(user)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-500 rounded-full peer peer-checked:bg-green-500 transition"></div>
                </label>

                <span className="text-white text-lg font-medium">
                  {user.name}
                </span>

                <span
                  className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    user.status
                      ? "bg-green-500/80"
                      : "bg-red-500/80"
                  }`}
                >
                  {user.status ? "active" : "inactive"}
                </span>

              </div>

              <div className="flex gap-2">

                <button
                  onClick={() => startEdit(user)}
                  className="px-3 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white transition"
                >
                  edit
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
                >
                  delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}