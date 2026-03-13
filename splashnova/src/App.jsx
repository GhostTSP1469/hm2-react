import React, { useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([
    { id: 1, name: "Jamshed", age: 17, status: false },
    { id: 2, name: "Dash", age: 14, status: true },
    { id: 3, name: "Ineffa", age: 22, status: false },
  ]);

  const [nameEdit, setNameEdit] = useState("");
  const [ageEdit, setAgeEdit] = useState("");
  const [idx, setIdx] = useState(null);
  const [statusEdit, setStatusEdit] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleSubmit = (event) => {
    event.preventDefault();

    const obj = {
      id: idx,
      name: nameEdit,
      age: ageEdit,
      status: statusEdit,
    };

    setData(data.map((e) => (e.id === idx ? obj : e)));

    setNameEdit("");
    setAgeEdit("");
    setIdx(null);
  };

  const showEdit = (e) => {
    setAgeEdit(e.age);
    setNameEdit(e.name);
    setIdx(e.id);
    setStatusEdit(e.status);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex justify-center items-start p-10">

      <div className="w-full max-w-5xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8">

        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          User Manager 🚀
        </h1>

        <div className="flex gap-4 mb-6">

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search user..."
            className="flex-1 p-3 rounded-lg bg-white/20 text-white outline-none border border-white/20 placeholder:text-gray-300"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white border border-white/20"
          >
            <option value="all">All</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>

        </div>

        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">

          <input
            type="text"
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
            placeholder="Name"
            className="flex-1 p-3 rounded-lg bg-white/20 text-white border border-white/20 outline-none"
          />

          <input
            type="text"
            value={ageEdit}
            onChange={(e) => setAgeEdit(e.target.value)}
            placeholder="Age"
            className="w-24 p-3 rounded-lg bg-white/20 text-white border border-white/20 outline-none"
          />

          <button
            type="submit"
            className="px-6 bg-indigo-500 hover:bg-indigo-600 transition rounded-lg text-white font-semibold"
          >
            Save
          </button>

        </form>

        <table className="w-full text-white border-collapse">

          <thead>
            <tr className="bg-white/10">
              <th className="p-3">#</th>
              <th>Name</th>
              <th>Status</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {data
              .filter((e) =>
                e.name.toLowerCase().includes(search.trim().toLowerCase())
              )
              .filter((e) => {
                if (statusFilter === "all") return true;
                return String(e.status) === statusFilter;
              })
              .map((e, i) => (
                <tr
                  key={e.id}
                  className="border-b border-white/10 hover:bg-white/10 transition"
                >

                  <td className="p-3 text-center">{i + 1}</td>

                  <td>{e.name}</td>

                  <td
                    className={`font-semibold ${
                      e.status ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {e.status ? "Active" : "Inactive"}
                  </td>

                  <td>{e.age}</td>

                  <td className="flex gap-2 justify-center p-2">

                    <button
                      onClick={() => showEdit(e)}
                      className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded"
                    >
                      ⚙
                    </button>

                    <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
                      🗑
                    </button>

                    <input
                      type="checkbox"
                      checked={e.status}
                      onChange={() =>
                        setData(
                          data.map((el) =>
                            el.id === e.id
                              ? { ...el, status: !e.status }
                              : el
                          )
                        )
                      }
                    />

                  </td>

                </tr>
              ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;