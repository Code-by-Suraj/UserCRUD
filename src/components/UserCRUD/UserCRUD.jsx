import { useEffect, useState } from "react";
import { createUser, deleteUser, getUsers, updateUser } from "../../services/api";
import "./UserCRUD.css";

function UserCRUD() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function loadUsers() {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      setError("Error");
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingId === null) {
        const response = await createUser(form);
        const newUser = {
          ...form,
          id: response.data.id
        };
        setUsers([...users, newUser]);
      } else {
        await updateUser(editingId, form);
        const updatedUsers = users.map((user) => {
          if (user.id === editingId) {
            return { ...user, ...form };
          }
          return user;
        });
        setUsers(updatedUsers);
        setEditingId(null);
      }
      setForm({
        name: "",
        username: "",
        email: ""
      });
      setError("");
    } catch (error) {
      setError("Something went wrong.");
    }
  }
  function startEdit(user) {
    setEditingId(user.id);
    setForm({
      name: user.name,
      username: user.username,
      email: user.email
    });
  }
  async function handleDelete(id) {
    try {
      await deleteUser(id);
      const updatedUsers = users.filter((user) => {
        return user.id !== id;
      });
      setUsers(updatedUsers);
    } catch (error) {
      setError("Something went wrong.");
    }
  }
  function cancelEdit() {
    setEditingId(null);
    setForm({
      name: "",
      username: "",
      email: ""
    });
  }

  return (
    <section>
      <h2>User CRUD Operations</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />
        <button type="submit">
          {editingId === null ? "Add User" : "Update User"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>
      {error && <p>{error}</p>}
      <h3>Users List</h3>
      {users.map((user) => (
        <div className="card" key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.username}</p>
          <p>{user.email}</p>
          <button onClick={() => startEdit(user)}>
            Edit
          </button>
          <button onClick={() => handleDelete(user.id)}>
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}

export default UserCRUD;