import React, { useState } from "react";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";

function App() {
  const [view, setView] = useState("");

  if (!view) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-8">Hoş Geldiniz</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setView("home")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Anasayfa
          </button>
          <button
            onClick={() => setView("product")}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Ürün Sayfası
          </button>
        </div>
      </div>
    );
  }

  return view === "home" ? <HomePage /> : <ProductPage />;
}

export default App;
