import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold mb-4">404</h1>

      <p className="mb-6">
        Page not found.
      </p>

      <Link
        to="/"
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;