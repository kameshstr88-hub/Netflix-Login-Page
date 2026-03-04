import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleGetStarted = () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    navigate("/login", { state: { email } });
  };

  return (
    <div className="relative h-screen w-full text-white">

      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1505685296765-3a2736de412f"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10">

        <nav className="flex justify-between items-center px-12 py-6">
          <h1 className="text-red-600 text-4xl font-bold">NETFLIX</h1>
          <button
            onClick={() => navigate("/login")}
            className="bg-red-600 px-4 py-2 rounded"
          >
            Sign In
          </button>
        </nav>

        <div className="flex flex-col items-center text-center mt-32 px-4">

          <h1 className="text-5xl font-extrabold max-w-3xl">
            Unlimited movies, shows and more
          </h1>

          <p className="mt-6 text-xl">
            Ready to watch? Enter your email to continue.
          </p>

          <div className="flex gap-3 mt-6">
            <input
              type="email"
              placeholder="Email address"
              className="px-4 py-3 w-80 bg-black/60 border border-gray-400 rounded"
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={handleGetStarted}
              className="bg-red-600 px-6 py-3 rounded hover:bg-red-700"
            >
              Get Started
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;