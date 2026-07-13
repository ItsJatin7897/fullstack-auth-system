import Register from "./auth/Register";
import HomePage from "./Home/HomePage";

function Home({ user, loading }) {
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      {user ? <HomePage user={user} loading={loading} /> : <Register />}
    </div>
  );
}

export default Home;
