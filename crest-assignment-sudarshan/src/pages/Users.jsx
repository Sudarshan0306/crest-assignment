import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser, updateUser } from "../redux/userSlice";

const Users = () => {
  const dispatch = useDispatch();
  const { list: users } = useSelector((state) => state.users);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  const handleEdit = (user) => {
    setEditUser(user._id);
    setForm({ name: user.name, email: user.email });
  };

  const handleUpdate = () => {
    dispatch(updateUser({ id: editUser, data: form }));
    setEditUser(null);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">User Management</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Role</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td className="border p-2">
                {editUser === u._id ? (
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                ) : (
                  u.name
                )}
              </td>
              <td className="border p-2">
                {editUser === u._id ? (
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                ) : (
                  u.email
                )}
              </td>
              <td className="border p-2">{u.role}</td>
              <td className="border p-2 space-x-2">
                {editUser === u._id ? (
                  <button onClick={handleUpdate} className="bg-green-500 text-white px-2">Save</button>
                ) : (
                  <button onClick={() => handleEdit(u)} className="bg-blue-500 text-white px-2">Edit</button>
                )}
                <button onClick={() => dispatch(deleteUser(u._id))} className="bg-red-500 text-white px-2">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
