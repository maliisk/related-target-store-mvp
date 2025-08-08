import React, { useState, useEffect } from "react";

export default function EditPanel({
  elements,
  selectedIndex,
  onUpdate,
  onRemove,
  onClose,
  products = [], // ürün listesi props olarak gelecek
}) {
  const [localData, setLocalData] = useState(null);

  useEffect(() => {
    if (selectedIndex !== null) {
      setLocalData(elements[selectedIndex]);
    }
  }, [selectedIndex, elements]);

  if (!localData) return null;

  const handleChange = (field, value) => {
    setLocalData({ ...localData, [field]: value });
  };

  const handleSave = () => {
    onUpdate(selectedIndex, localData);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 320,
        height: "100%",
        background: "#f5f5f5",
        padding: 20,
        zIndex: 11000,
        overflowY: "auto",
      }}
    >
      <button onClick={onClose} style={{ float: "right", fontSize: 20 }}>
        ✕
      </button>
      <h2>Düzenle: {localData.type}</h2>

      {/* Buton düzenleme */}
      {localData.type === "button" && (
        <>
          <label>Buton Adı</label>
          <input
            type="text"
            value={localData.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          <label>URL</label>
          <input
            type="text"
            value={localData.url || ""}
            onChange={(e) => handleChange("url", e.target.value)}
          />
        </>
      )}

      {/* Kupon düzenleme */}
      {localData.type === "coupon" && (
        <>
          <label>Kupon Kodu</label>
          <input
            type="text"
            value={localData.code || ""}
            onChange={(e) => handleChange("code", e.target.value)}
          />
        </>
      )}

      {/* Sayaç düzenleme */}
      {localData.type === "timer" && (
        <>
          <label>Bitiş Zamanı (ISO formatında)</label>
          <input
            type="datetime-local"
            value={localData.endTime ? localData.endTime.slice(0, 16) : ""}
            onChange={(e) =>
              handleChange("endTime", new Date(e.target.value).toISOString())
            }
          />
        </>
      )}

      {/* Badge düzenleme */}
      {localData.type === "badge" && (
        <>
          <label>Badge Metni</label>
          <input
            type="text"
            value={localData.text || ""}
            onChange={(e) => handleChange("text", e.target.value)}
          />

          <label>Ürün Seç</label>
          <select
            value={localData.productId || ""}
            onChange={(e) => handleChange("productId", e.target.value)}
          >
            <option value="">Seçiniz...</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </>
      )}

      <button
        onClick={handleSave}
        style={{
          marginTop: 20,
          backgroundColor: "green",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: 4,
        }}
      >
        Kaydet
      </button>
      <button
        onClick={() => onRemove(selectedIndex)}
        style={{
          marginTop: 10,
          backgroundColor: "red",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: 4,
        }}
      >
        Sil
      </button>
    </div>
  );
}
