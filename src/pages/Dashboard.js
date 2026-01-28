import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", description: "" });
  const [form, setForm] = useState({ title: "", description: "" });

  const fetchItems = async () => {
    const res = await api.get("/items");
    setItems(res.data);
  };

  const createItem = async () => {
    await api.post("/items", form);
    setForm({ title: "", description: "" });
    fetchItems();
  };

  const updateItem = async () => {
    await api.put(`/items/${editingId}`, editForm);
    setEditingId(null);
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Dashboard ({user.role})</h1>

      <div className="mb-4 flex gap-2">
        <input
          className="border p-2"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          className="border p-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button
          onClick={createItem}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>

      {items.map((item) => (
        <div key={item._id} className="bg-white p-4 shadow mb-2 rounded">
          {editingId === item._id ? (
            <div className="mt-2">
              <input
                className="border p-1 mr-2"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm({ ...editForm, title: e.target.value })
                }
              />
              <input
                className="border p-1 mr-2"
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({ ...editForm, description: e.target.value })
                }
              />
              <button
                onClick={updateItem}
                className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
              >
                Save
              </button>
              <button
                onClick={() => setEditingId(null)}
                className="bg-gray-400 px-2 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <h2 className="font-semibold">{item.title}</h2>
              <p>{item.description}</p>
            </>
          )}

          <div className="mt-2 flex gap-2">
            <button
              onClick={() => {
                setEditingId(item._id);
                setEditForm({
                  title: item.title,
                  description: item.description,
                });
              }}
              className="bg-yellow-400 px-3 py-1 rounded"
            >
              Edit
            </button>

            {user.role === "admin" && (
              <button
                onClick={() =>
                  api.delete(`/items/${item._id}`).then(fetchItems)
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
