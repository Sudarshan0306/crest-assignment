import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { updateUser } from "../redux/userSlice";

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    if (user) setForm({ name: user.name, email: user.email });
  }, [user]);

  console.log('user', user);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ id: user.id, data: form }));
    alert("Profile updated!");
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">My Profile</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-2 border"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="p-2 border"
        />
        <button type="submit" className="bg-blue-600 text-white py-2">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
