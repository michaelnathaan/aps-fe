import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="z-50 flex justify-between items-center h-16 p-4 border-b border-gray-200">
      <Link to="/" className="font-bold text-xl text-primary">Permata Senayan</Link>
      <nav className="flex gap-4">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}