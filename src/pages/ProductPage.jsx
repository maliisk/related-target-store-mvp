import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ProductPage() {
  const product = {
    name: "Macbook Pro",
    price: "₺49.999",
    rating: 4.6,
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=640&hei=640&fmt=jpeg&qlt=90&.v=1696964122967",
    shipping: "2-4 iş günü",
    description:
      "Güçlü performansı ve ince tasarımıyla öne çıkan dizüstü bilgisayar.",
    specs: {
      İşlemci: "Apple M2 Pro",
      RAM: "16 GB",
      Depolama: "512 GB SSD",
      Ekran: "14 inç Retina",
      Batarya: "70 Wh",
      Ağırlık: "1.6 kg",
    },
  };

  return (
    <>
      <Header />
      <main className="px-4 sm:px-6 py-10 bg-gradient-to-b from-[#fefefe] via-[#f7f9fc] to-[#e7ecf3] min-h-screen">
        {/* Ürün Bilgisi ve Görseli */}
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row gap-8">
          {/* Ürün Görseli */}
          <div className="flex-1 flex justify-center items-center">
            <img
              src={product.img}
              alt={product.name}
              className="w-full max-w-[400px] h-[300px] sm:h-[400px] object-contain rounded-lg border"
            />
          </div>

          {/* Ürün Detayları */}
          <div className="flex-1 space-y-5">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              {product.name}
            </h1>
            <p className="text-gray-600">{product.description}</p>

            <div className="flex items-center gap-2 text-yellow-500 text-lg">
              ⭐ <span className="text-gray-700">{product.rating}</span>
            </div>

            <p className="text-xl sm:text-2xl text-blue-600 font-semibold">
              {product.price}
            </p>
            <p className="text-sm text-gray-500">
              Tahmini kargolama süresi: <strong>{product.shipping}</strong>
            </p>

            <button className="mt-4 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
              Sepete Ekle
            </button>
          </div>
        </div>

        {/* Teknik Özellikler */}
        <div className="max-w-6xl mx-auto mt-10 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
            Teknik Özellikler
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <tbody>
                {Object.entries(product.specs).map(([key, value]) => (
                  <tr key={key} className="border-t">
                    <td className="px-4 py-3 font-medium text-gray-700 w-1/3">
                      {key}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
