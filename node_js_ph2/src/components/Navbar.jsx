import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-center gap-10 p-5 bg-white shadow-md text-xl font-semibold">
      <Link to="/">Home</Link>
      <Link to="/destinations">Destinations</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
