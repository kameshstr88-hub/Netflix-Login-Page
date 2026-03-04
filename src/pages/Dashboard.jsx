import React from "react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>
        <button
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            window.location.href = "/";
          }}
          className="bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>
      </nav>

      <div className="flex flex-1 items-center justify-center text-4xl font-bold">
        Welcome to Netflix 🎬🔥
      </div>

    </div>
  );
}

export default Dashboard;