import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="fade-up flex flex-col gap-4 py-24 text-center">
      <p className="text-red">ERROR 404</p>
      <h1 className="text-2xl text-text-primary">Route not found</h1>
      <p className="text-text-muted">The path you requested doesn't resolve to a page.</p>
      <Link to="/" className="mt-2 text-green hover:underline">
        → return home
      </Link>
    </div>
  );
}
