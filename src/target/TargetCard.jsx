import React from "react";

const TargetCard = ({ type, elements, onEdit }) => {
  const renderElement = (el) => {
    switch (el.type) {
      case "button":
        return (
          <button
            key={el.id}
            className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
          >
            Buton
          </button>
        );
      case "coupon":
        return (
          <div
            key={el.id}
            className="border-2 border-dashed border-black px-3 py-1 rounded text-sm font-mono"
          >
            KUPON2025
          </div>
        );
      case "timer":
        return (
          <div key={el.id} className="font-bold text-sm">
            01 Gün 23 Saat 59 Dakika 59 Saniye
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`fixed top-10 left-10 shadow-lg p-4 rounded ${
        type === "popup" ? "bg-white w-[320px]" : "bg-yellow-100 w-full"
      }`}
      onClick={onEdit} // hedefe tıklanınca panel tekrar açılır
    >
      <h3 className="text-lg font-bold mb-2 capitalize">{type} içeriği</h3>

      <div className="flex flex-col gap-2">
        {elements.length === 0 && (
          <p className="text-gray-500 text-sm italic">Henüz içerik eklenmedi</p>
        )}

        {elements.map((el) => renderElement(el))}
      </div>
    </div>
  );
};

export default TargetCard;
