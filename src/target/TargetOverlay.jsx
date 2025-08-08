import React, { useState } from "react";

export default function TargetOverlay({ onSelect }) {
  const [selectedTarget, setSelectedTarget] = useState("popup");
  const [options, setOptions] = useState({
    button: false,
    coupon: false,
    countdown: false,
  });

  const handleComplete = () => {
    if (onSelect) {
      const selectedOptions = Object.entries(options)
        .filter(([_, value]) => value)
        .map(([key]) => {
          if (key === "countdown") return { type: "timer" };
          return { type: key };
        });

      onSelect(selectedTarget, selectedOptions);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 9999,
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "24px",
          width: "320px",
          borderRadius: "12px",
          marginLeft: "30px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        }}
      >
        <h2 className="text-xl font-bold mb-4">Hedef Seç</h2>

        <div className="mb-5 space-y-2">
          <label className="block">
            <input
              type="radio"
              name="target"
              value="popup"
              checked={selectedTarget === "popup"}
              onChange={() => setSelectedTarget("popup")}
              className="mr-2"
            />
            Popup
          </label>

          <label className="block">
            <input
              type="radio"
              name="target"
              value="banner"
              checked={selectedTarget === "banner"}
              onChange={() => setSelectedTarget("banner")}
              className="mr-2"
            />
            Banner
          </label>
        </div>

        <h3 className="text-md font-semibold mb-2">İçerik Ekle</h3>
        <div className="mb-6 space-y-2">
          <label className="block">
            <input
              type="checkbox"
              checked={options.button}
              onChange={(e) =>
                setOptions({ ...options, button: e.target.checked })
              }
              className="mr-2"
            />
            Buton
          </label>
          <label className="block">
            <input
              type="checkbox"
              checked={options.coupon}
              onChange={(e) =>
                setOptions({ ...options, coupon: e.target.checked })
              }
              className="mr-2"
            />
            Kupon
          </label>
          <label className="block">
            <input
              type="checkbox"
              checked={options.countdown}
              onChange={(e) =>
                setOptions({ ...options, countdown: e.target.checked })
              }
              className="mr-2"
            />
            Sayaç
          </label>
        </div>

        <button
          onClick={handleComplete}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition w-full"
        >
          Tamamla
        </button>
      </div>
    </div>
  );
}
