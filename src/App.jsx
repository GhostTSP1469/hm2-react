import { useState, useEffect } from "react";

const App = () => {
  const [data, setData] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [
      {
        id: 1,
        name: "Ibrohim",
        age: 17,
        job: "Student",
      },
    ]; 
  });

  const [form, setForm] = useState({
    name: "",
    age: "",
    job: "",
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(data));
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.age || !form.job) return;

    if (editId) {
      setData((prev) =>
        prev.map((user) =>
          user.id === editId ? { ...user, ...form } : user
        )
      );
      setEditId(null);
    } else {
      const newUser = {
        id: Date.now(),
        ...form,
      };

      setData((prev) => [...prev, newUser]);
    }

    setForm({
      name: "",
      age: "",
      job: "",
    });
  };

  const handleDelete = (id) => {
    setData((prev) => prev.filter((user) => user.id !== id));
  };

  const handleEdit = (user) => {
    setForm({
      name: user.name,
      age: user.age,
      job: user.job,
    });

    setEditId(user.id);
  };

  const filteredUsers = data.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-10 space-y-10">
      <h1 className="text-3xl font-bold">Users ({data.length})</h1>

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded"
      />

      <form onSubmit={handleSubmit} className="space-x-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 rounded"
        />

        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          className="border p-2 rounded"
        />

        <input
          name="job"
          value={form.job}
          onChange={handleChange}
          placeholder="Job"
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <div className="space-y-4">
        {filteredUsers.map((user, i) => (
          <div
            key={user.id}
            className="flex justify-between items-center border rounded-xl p-5"
          >
            <div>
              <p>ID: {i + 1}</p>
              <p>Name: {user.name}</p>
              <p>Age: {user.age}</p>
              <p>Job: {user.job}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(user)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(user.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;