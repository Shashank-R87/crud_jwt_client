import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="bg-gray-800 text-white p-4 flex justify-between">
      <span>CRUD Dashboard</span>
      {user && (
        <div className="flex gap-4">
          <span>{user.role}</span>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}