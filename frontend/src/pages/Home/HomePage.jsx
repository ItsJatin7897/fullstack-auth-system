import { useState } from "react";
import api from "../../utils/axios";

function HomePage({ user, loading }) {
  const [error, setError] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setError("");
      setLogoutLoading(true);

      await api.post("/user/logout");

      window.location.reload();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLogoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600 text-lg font-medium">
          Loading your account...
        </p>
      </div>
    );
  }

  const currentUser = user?.data;

  return (
    <div className="min-h-screen bg-slate-50 py-4 sm:py-8 px-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-800 px-5 sm:px-8 py-8 sm:py-10 text-white">
            <h1 className="text-2xl sm:text-3xl font-bold">Welcome Back 👋</h1>

            <p className="text-slate-300 mt-2 text-sm sm:text-base">
              You're successfully logged in.
            </p>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-8">
            {/* Profile */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 text-center sm:text-left">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-800 text-white flex items-center justify-center text-xl sm:text-2xl font-bold">
                {currentUser?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {currentUser?.name || "User"}
                </h2>

                <p className="text-slate-500 break-all">{currentUser?.email}</p>

                <span className="inline-block mt-2 px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-700 rounded-full">
                  {currentUser?.role || "User"}
                </span>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50">
                <p className="text-sm text-slate-500">Full Name</p>
                <h3 className="font-semibold text-slate-900 mt-1">
                  {currentUser?.name || "N/A"}
                </h3>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50">
                <p className="text-sm text-slate-500">Email Address</p>
                <h3 className="font-semibold text-slate-900 mt-1 break-all text-sm sm:text-base">
                  {currentUser?.email || "N/A"}
                </h3>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50">
                <p className="text-sm text-slate-500">Role</p>
                <h3 className="font-semibold text-slate-900 mt-1">
                  {currentUser?.role || "User"}
                </h3>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 text-center text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleLogout}
                disabled={logoutLoading}
                className="w-full sm:w-auto px-6 py-3 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition cursor-pointer disabled:opacity-70 disabled:pointer-events-none"
              >
                {logoutLoading ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
