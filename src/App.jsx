import React, { useState } from "react";
import HomePage from "./pages/HomePage";

function App() {
  const [view, setView] = useState("");

  if (!view) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-8">Target Store'a Hoş Geldiniz</h1>
        <div className="flex flex-wrap gap-4 justify-center">
          {/* Basic Targets */}
          <button
            onClick={() => setView("basic")}
            className="px-6 py-3 bg-[#F9A825] text-white rounded-lg hover:opacity-90"
          >
            Basic Targets
          </button>
          {/* Custom Targets */}
          <button
            onClick={() => {}}
            className="px-6 py-3 bg-[#D32F2F] text-white rounded-lg hover:opacity-90"
          >
            Custom Targets
          </button>
          {/* Gamifications */}
          <button
            onClick={() => {}}
            className="px-6 py-3 bg-[#7B1FA2] text-white rounded-lg hover:opacity-90"
          >
            Gamifications
          </button>
          {/* Recommendations */}
          <button
            onClick={() => {}}
            className="px-6 py-3 bg-[#0288D1] text-white rounded-lg hover:opacity-90"
          >
            Recommendations
          </button>
          {/* Target News */}
          <button
            onClick={() => {}}
            className="px-6 py-3 bg-[#388E3C] text-white rounded-lg hover:opacity-90"
          >
            Target News
          </button>
        </div>
      </div>
    );
  }

  return view === "basic" ? <HomePage /> : null;
}

export default App;
