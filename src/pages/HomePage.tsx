import useAuthStore from "../store/authStore";

function HomePage() {
  const { userName, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-900 p-8 text-white">
      <h1 className="text-4xl font-bold">Home Page</h1>

      {userName ? (
        <>
          <p className="mt-4">Welcome, {userName}!</p>

          <button
            onClick={logout}
            className="mt-4 rounded bg-red-600 px-4 py-2"
          >
            Logout
          </button>
        </>
      ) : (
        <p className="mt-4">You are not logged in.</p>
      )}
    </div>
  );
}

export default HomePage;