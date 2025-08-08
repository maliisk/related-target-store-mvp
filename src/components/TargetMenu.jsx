import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Megaphone,
  LayoutPanelTop,
  PanelRight,
  Bell,
  Tag as TagIcon,
  Trash2,
  X,
} from "lucide-react";

/* ------------------------------------------------
   HEDEF / TİP SEÇENEKLERİ
--------------------------------------------------*/
const TARGETS = [
  { key: "popup", label: "Popup", icon: Megaphone },
  { key: "banner", label: "Banner", icon: LayoutPanelTop },
  { key: "ear", label: "Ear", icon: PanelRight },
  { key: "notification", label: "Notification", icon: Bell },
  { key: "badge", label: "Badge", icon: TagIcon },
];

const contentOptions = {
  popup: [
    { type: "button", label: "Buton" },
    { type: "coupon", label: "Kupon" },
    { type: "timer", label: "Sayaç" },
  ],
  banner: [
    { type: "bannerButton", label: "Buton" },
    { type: "bannerCoupon", label: "Kupon" },
    { type: "bannerTimer", label: "Sayaç" },
  ],
  ear: [
    { type: "earSideText", label: "Kulakçık Side Text" },
    { type: "earCoupon", label: "Kulakçık Kupon" },
  ],
  notification: [{ type: "notificationItem", label: "Bildirim" }],
  badge: [{ type: "badgeItem", label: "Badge" }],
};

const SectionTitle = ({ children }) => (
  <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
    {children}
  </h3>
);

const Chip = ({ active, onChange, children }) => (
  <button
    onClick={onChange}
    className={`h-9 px-3 rounded-lg border text-sm transition
      ${
        active
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-white text-gray-700 hover:bg-gray-50"
      }`}
  >
    {children}
  </button>
);

export default function TargetMenu({
  onChange,
  onClose,
  elements = [],
  selectedTarget,
  products = [],
}) {
  const [localElements, setLocalElements] = useState(elements);

  // sayaç
  const notificationCount = useMemo(
    () =>
      selectedTarget === "notification"
        ? localElements.filter((el) => el.type === "notificationItem").length
        : 0,
    [localElements, selectedTarget]
  );

  // form state
  const [newButtonName, setNewButtonName] = useState("");
  const [newButtonUrl, setNewButtonUrl] = useState("");
  const [newCouponCode, setNewCouponCode] = useState("");
  const [newTimerDays, setNewTimerDays] = useState(0);
  const [newTimerHours, setNewTimerHours] = useState(0);
  const [newTimerMinutes, setNewTimerMinutes] = useState(0);
  const [newTimerSeconds, setNewTimerSeconds] = useState(0);

  const [newEarSideText, setNewEarSideText] = useState("");
  const [newEarButtonName, setNewEarButtonName] = useState("");
  const [newEarButtonUrl, setNewEarButtonUrl] = useState("");
  const [newEarCouponTitle, setNewEarCouponTitle] = useState("");
  const [newEarCouponDescription, setNewEarCouponDescription] = useState("");
  const [newEarCouponCode, setNewEarCouponCode] = useState("");

  const [newNotifTitle, setNewNotifTitle] = useState("");
  const [newNotifUrl, setNewNotifUrl] = useState("");

  const [newBadgeText, setNewBadgeText] = useState("");
  const [newBadgeColor, setNewBadgeColor] = useState("#ff1744");
  const [newBadgeProductId, setNewBadgeProductId] = useState("");

  // visible forms
  const [visibleTypes, setVisibleTypes] = useState(new Set());

  useEffect(() => {
    if (selectedTarget === "ear" && (!elements || elements.length === 0)) {
      const defaults = [
        { id: "defaultSideText", type: "earSideText", text: "Ali Sana Özel" },
        // {
        //   id: "defaultButton",
        //   type: "earButton",
        //   name: "Özel Buton",
        //   url: "https://example.com",
        // },
        {
          id: "defaultCoupon",
          type: "earCoupon",
          title: "Customizable Title Text 1",
          description: "Customizable Description text 1",
          couponCode: "Customizable1",
        },
      ];
      setLocalElements(defaults);
      onChange("ear", defaults);
    } else {
      setLocalElements(elements);
    }
    // already existing types open
    const next = new Set(elements.map((e) => e.type));
    setVisibleTypes(next);
  }, [elements, selectedTarget, onChange]);

  const openType = (type, open) => {
    const next = new Set(visibleTypes);
    open ? next.add(type) : next.delete(type);
    setVisibleTypes(next);
    if (!open) {
      const filtered = localElements.filter((el) => el.type !== type);
      setLocalElements(filtered);
      onChange(selectedTarget, filtered);
    }
  };

  const handleTargetSelect = (key) => {
    setLocalElements([]);
    setVisibleTypes(new Set());
    onChange(key, []);
  };

  // helpers
  const convertToSeconds = (d, h, m, s) => d * 86400 + h * 3600 + m * 60 + s;

  // adds
  const upsert = (type, payload) => {
    const exists = localElements.some(
      (el) =>
        el.type === type &&
        (!payload.productId || el.productId === payload.productId)
    );
    const updated = exists
      ? localElements.map((el) =>
          el.type === type &&
          (!payload.productId || el.productId === payload.productId)
            ? { ...el, ...payload }
            : el
        )
      : [...localElements, { id: Date.now(), type, ...payload }];
    setLocalElements(updated);
    onChange(selectedTarget === "badge" ? "badge" : selectedTarget, updated);
  };

  const handleAddButton = () => {
    if (!newButtonName.trim() || !newButtonUrl.trim()) return;
    const type = selectedTarget === "popup" ? "button" : "bannerButton";
    upsert(type, { name: newButtonName, url: newButtonUrl });
    setNewButtonName("");
    setNewButtonUrl("");
  };

  const handleAddCoupon = () => {
    if (!newCouponCode.trim()) return;
    const type = selectedTarget === "popup" ? "coupon" : "bannerCoupon";
    upsert(type, { code: newCouponCode });
    setNewCouponCode("");
  };

  const handleAddTimer = () => {
    const durationSeconds = convertToSeconds(
      +newTimerDays,
      +newTimerHours,
      +newTimerMinutes,
      +newTimerSeconds
    );
    if (durationSeconds <= 0) return alert("Lütfen geçerli bir süre giriniz.");
    const type = selectedTarget === "popup" ? "timer" : "bannerTimer";
    upsert(type, { durationSeconds });
    setNewTimerDays(0);
    setNewTimerHours(0);
    setNewTimerMinutes(0);
    setNewTimerSeconds(0);
  };

  const handleAddEarSideText = () => {
    if (!newEarSideText.trim()) return;
    upsert("earSideText", { text: newEarSideText });
    setNewEarSideText("");
  };
  const handleAddEarButton = () => {
    if (!newEarButtonName.trim() || !newEarButtonUrl.trim()) return;
    upsert("earButton", { name: newEarButtonName, url: newEarButtonUrl });
    setNewEarButtonName("");
    setNewEarButtonUrl("");
  };
  const handleAddEarCoupon = () => {
    if (
      !newEarCouponTitle.trim() ||
      !newEarCouponDescription.trim() ||
      !newEarCouponCode.trim()
    )
      return;
    upsert("earCoupon", {
      title: newEarCouponTitle,
      description: newEarCouponDescription,
      couponCode: newEarCouponCode,
    });
    setNewEarCouponTitle("");
    setNewEarCouponDescription("");
    setNewEarCouponCode("");
  };

  const handleAddNotification = () => {
    if (!newNotifTitle.trim() && !newNotifUrl.trim()) return;
    const updated = [
      ...localElements,
      {
        id: Date.now(),
        type: "notificationItem",
        title: newNotifTitle.trim(),
        url: newNotifUrl.trim() || undefined,
      },
    ];
    setLocalElements(updated);
    onChange("notification", updated);
    setNewNotifTitle("");
    setNewNotifUrl("");
  };

  const handleAddBadge = () => {
    if (!newBadgeText.trim() || !newBadgeProductId) return;
    upsert("badgeItem", {
      text: newBadgeText,
      color: newBadgeColor,
      productId: Number(newBadgeProductId),
    });
    setNewBadgeText("");
    setNewBadgeProductId("");
  };

  // edit / remove
  const handleElementUpdate = (index, data) => {
    const updated = [...localElements];
    updated[index] = { ...updated[index], ...data };
    setLocalElements(updated);
    onChange(selectedTarget, updated);
  };
  const handleElementRemove = (index) => {
    const updated = [...localElements];
    updated.splice(index, 1);
    setLocalElements(updated);
    onChange(selectedTarget, updated);
  };
  const handleClearNotifications = () => {
    const updated = localElements.filter(
      (el) => el.type !== "notificationItem"
    );
    setLocalElements(updated);
    onChange("notification", updated);
  };

  return (
    <aside className="fixed top-0 left-0 z-[10000] h-screen w-[450px] bg-white shadow-2xl border-r">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b px-5 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Hedef Seç</h2>
          <p className="text-xs text-gray-500">
            Kampanya içeriklerini buradan ekleyip düzenleyebilirsin.
          </p>
        </div>
        <button
          onClick={() => onClose?.()}
          className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          aria-label="Sidebar Kapat"
        >
          <X size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="h-[calc(100vh-56px-56px)] overflow-y-auto px-5 py-4 space-y-6">
        {/* Target segmented */}
        <div className="grid grid-cols-5 gap-2 bg-gray-100 p-1 rounded-lg">
          {TARGETS.map(({ key, label, icon: Icon }) => {
            const active = selectedTarget === key;
            return (
              <button
                key={key}
                onClick={() => handleTargetSelect(key)}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition flex flex-col items-center
                ${
                  active
                    ? "bg-white shadow text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon size={18} className="mb-1" />
                <span className="capitalize">{label}</span>
                {key === "notification" && (
                  <span className="absolute -top-2 -right-2 inline-flex min-w-[20px] h-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-semibold text-white">
                    {notificationCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* İçerik türleri */}
        {selectedTarget && (
          <div className="space-y-3">
            <SectionTitle>İçerik Türleri</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {contentOptions[selectedTarget]?.map(({ type, label }) => {
                const active = visibleTypes.has(type);
                return (
                  <Chip
                    key={type}
                    active={active}
                    onChange={() => openType(type, !active)}
                  >
                    {label}
                  </Chip>
                );
              })}
            </div>
          </div>
        )}

        {/* FORMLAR */}
        <AnimatePresence initial={false} mode="popLayout">
          {/* Button */}
          {visibleTypes.has("button") || visibleTypes.has("bannerButton") ? (
            <motion.div
              key="form-button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">Buton</span>
                <span className="text-xs text-gray-500">Popup/Banner</span>
              </div>
              <div className="grid gap-2">
                <input
                  className="px-3 py-2 border rounded-md"
                  placeholder="Buton Adı"
                  value={newButtonName}
                  onChange={(e) => setNewButtonName(e.target.value)}
                />
                <input
                  className="px-3 py-2 border rounded-md"
                  placeholder="Buton Linki"
                  value={newButtonUrl}
                  onChange={(e) => setNewButtonUrl(e.target.value)}
                />
                <div className="text-right">
                  <button
                    onClick={handleAddButton}
                    className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Ekle
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* Coupon */}
          {visibleTypes.has("coupon") || visibleTypes.has("bannerCoupon") ? (
            <motion.div
              key="form-coupon"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">Kupon</span>
                <span className="text-xs text-gray-500">Popup/Banner</span>
              </div>
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Kupon Kodu"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value)}
              />
              <div className="text-right">
                <button
                  onClick={handleAddCoupon}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
              </div>
            </motion.div>
          ) : null}

          {/* Timer */}
          {visibleTypes.has("timer") || visibleTypes.has("bannerTimer") ? (
            <motion.div
              key="form-timer"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">Sayaç</span>
                <span className="text-xs text-gray-500">Popup/Banner</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <input
                  type="number"
                  min={0}
                  className="px-2 py-2 border rounded-md"
                  placeholder="Gün"
                  value={newTimerDays}
                  onChange={(e) => setNewTimerDays(+e.target.value)}
                />
                <input
                  type="number"
                  min={0}
                  max={23}
                  className="px-2 py-2 border rounded-md"
                  placeholder="Saat"
                  value={newTimerHours}
                  onChange={(e) => setNewTimerHours(+e.target.value)}
                />
                <input
                  type="number"
                  min={0}
                  max={59}
                  className="px-2 py-2 border rounded-md"
                  placeholder="Dakika"
                  value={newTimerMinutes}
                  onChange={(e) => setNewTimerMinutes(+e.target.value)}
                />
                <input
                  type="number"
                  min={0}
                  max={59}
                  className="px-2 py-2 border rounded-md"
                  placeholder="Saniye"
                  value={newTimerSeconds}
                  onChange={(e) => setNewTimerSeconds(+e.target.value)}
                />
              </div>
              <div className="text-right mt-2">
                <button
                  onClick={handleAddTimer}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
              </div>
            </motion.div>
          ) : null}

          {/* Ear */}
          {visibleTypes.has("earSideText") ? (
            <motion.div
              key="form-earSide"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="font-medium text-gray-800 mb-2">
                Kulakçık — Side Text
              </div>
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Side Text"
                value={newEarSideText}
                onChange={(e) => setNewEarSideText(e.target.value)}
              />
              <div className="text-right">
                <button
                  onClick={handleAddEarSideText}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
              </div>
            </motion.div>
          ) : null}

          {visibleTypes.has("earButton") ? (
            <motion.div
              key="form-earBtn"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="font-medium text-gray-800 mb-2">
                Kulakçık — Buton
              </div>
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Buton Adı"
                value={newEarButtonName}
                onChange={(e) => setNewEarButtonName(e.target.value)}
              />
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Buton Linki"
                value={newEarButtonUrl}
                onChange={(e) => setNewEarButtonUrl(e.target.value)}
              />
              <div className="text-right">
                <button
                  onClick={handleAddEarButton}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
              </div>
            </motion.div>
          ) : null}

          {visibleTypes.has("earCoupon") ? (
            <motion.div
              key="form-earCpn"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="font-medium text-gray-800 mb-2">
                Kulakçık — Kupon
              </div>
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Kupon Başlığı"
                value={newEarCouponTitle}
                onChange={(e) => setNewEarCouponTitle(e.target.value)}
              />
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Kupon Açıklaması"
                value={newEarCouponDescription}
                onChange={(e) => setNewEarCouponDescription(e.target.value)}
              />
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Kupon Kodu"
                value={newEarCouponCode}
                onChange={(e) => setNewEarCouponCode(e.target.value)}
              />
              <div className="text-right">
                <button
                  onClick={handleAddEarCoupon}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
              </div>
            </motion.div>
          ) : null}

          {/* Notification */}
          {visibleTypes.has("notificationItem") &&
          selectedTarget === "notification" ? (
            <motion.div
              key="form-notif"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">Bildirim</span>
                <span className="inline-flex min-w-[22px] h-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-semibold text-white">
                  {notificationCount}
                </span>
              </div>
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Başlık (HTML desteklenir)"
                value={newNotifTitle}
                onChange={(e) => setNewNotifTitle(e.target.value)}
              />
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Bağlantı (opsiyonel)"
                value={newNotifUrl}
                onChange={(e) => setNewNotifUrl(e.target.value)}
              />
              <div className="flex items-center justify-between">
                <button
                  onClick={handleAddNotification}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
                {notificationCount > 0 && (
                  <button
                    onClick={handleClearNotifications}
                    className="text-xs px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Tümünü Temizle
                  </button>
                )}
              </div>
            </motion.div>
          ) : null}

          {/* Badge */}
          {visibleTypes.has("badgeItem") && selectedTarget === "badge" ? (
            <motion.div
              key="form-badge"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-xl border bg-white shadow-sm p-4"
            >
              <div className="font-medium text-gray-800 mb-2">Badge</div>
              <input
                className="w-full px-3 py-2 border rounded-md mb-2"
                placeholder="Badge Metni"
                value={newBadgeText}
                onChange={(e) => setNewBadgeText(e.target.value)}
              />
              <div className="mb-2">
                <label className="block text-xs text-gray-500 mb-1">Ürün</label>
                <select
                  className="w-full px-3 py-2 border rounded-md"
                  value={newBadgeProductId}
                  onChange={(e) => setNewBadgeProductId(e.target.value)}
                >
                  <option value="">Bir ürün seçin</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      #{p.id} — {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <label className="text-xs text-gray-500">Renk</label>
                <input
                  type="color"
                  value={newBadgeColor}
                  onChange={(e) => setNewBadgeColor(e.target.value)}
                  className="w-10 h-9 p-0 border rounded"
                />
                <input
                  type="text"
                  value={newBadgeColor}
                  onChange={(e) => setNewBadgeColor(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-md"
                  placeholder="#ff1744"
                />
              </div>
              <div className="text-right">
                <button
                  onClick={handleAddBadge}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Ekle
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* DÜZENLE */}
        {localElements.length > 0 && (
          <div className="space-y-2">
            <SectionTitle>İçerik Düzenle</SectionTitle>
            {localElements.map((el, index) => (
              <motion.div
                key={el.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border bg-gray-50 overflow-hidden"
              >
                <div className="flex items-center justify-between px-3 py-2 border-b">
                  <span className="text-sm font-medium">
                    {el.type.charAt(0).toUpperCase() + el.type.slice(1)}
                  </span>
                  <button
                    className="text-red-600 text-sm font-semibold"
                    onClick={() => handleElementRemove(index)}
                  >
                    Sil
                  </button>
                </div>
                <div className="p-3 space-y-2">
                  {(el.type === "button" || el.type === "bannerButton") && (
                    <>
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Buton Adı"
                        value={el.name || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { name: e.target.value })
                        }
                      />
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Buton Linki"
                        value={el.url || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { url: e.target.value })
                        }
                      />
                    </>
                  )}

                  {(el.type === "coupon" || el.type === "bannerCoupon") && (
                    <input
                      className="w-full px-3 py-2 border rounded-md"
                      placeholder="Kupon Kodu"
                      value={el.code || ""}
                      onChange={(e) =>
                        handleElementUpdate(index, { code: e.target.value })
                      }
                    />
                  )}

                  {(el.type === "timer" || el.type === "bannerTimer") && (
                    <div className="grid grid-cols-4 gap-2">
                      <input
                        type="number"
                        className="px-2 py-2 border rounded-md"
                        min={0}
                        placeholder="Gün"
                        value={Math.floor((el.durationSeconds || 0) / 86400)}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            durationSeconds:
                              Math.max(0, Number(e.target.value)) * 86400 +
                              ((el.durationSeconds || 0) % 86400),
                          })
                        }
                      />
                      <input
                        type="number"
                        className="px-2 py-2 border rounded-md"
                        min={0}
                        max={23}
                        placeholder="Saat"
                        value={Math.floor(
                          ((el.durationSeconds || 0) % 86400) / 3600
                        )}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            durationSeconds:
                              Math.floor((el.durationSeconds || 0) / 86400) *
                                86400 +
                              Math.max(0, Number(e.target.value)) * 3600 +
                              ((el.durationSeconds || 0) % 3600),
                          })
                        }
                      />
                      <input
                        type="number"
                        className="px-2 py-2 border rounded-md"
                        min={0}
                        max={59}
                        placeholder="Dakika"
                        value={Math.floor(
                          ((el.durationSeconds || 0) % 3600) / 60
                        )}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            durationSeconds:
                              Math.floor((el.durationSeconds || 0) / 86400) *
                                86400 +
                              Math.floor(
                                ((el.durationSeconds || 0) % 3600) / 60
                              ) *
                                60 +
                              Math.max(0, Number(e.target.value)),
                          })
                        }
                      />
                      <input
                        type="number"
                        className="px-2 py-2 border rounded-md"
                        min={0}
                        max={59}
                        placeholder="Saniye"
                        value={(el.durationSeconds || 0) % 60}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            durationSeconds:
                              Math.floor((el.durationSeconds || 0) / 86400) *
                                86400 +
                              Math.floor(
                                ((el.durationSeconds || 0) % 3600) / 60
                              ) *
                                60 +
                              Math.max(0, Number(e.target.value)),
                          })
                        }
                      />
                    </div>
                  )}

                  {el.type === "earSideText" && (
                    <input
                      className="w-full px-3 py-2 border rounded-md"
                      placeholder="Kulakçık Side Text"
                      value={el.text || ""}
                      onChange={(e) =>
                        handleElementUpdate(index, { text: e.target.value })
                      }
                    />
                  )}

                  {el.type === "earButton" && (
                    <>
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Buton Adı"
                        value={el.name || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { name: e.target.value })
                        }
                      />
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Buton Linki"
                        value={el.url || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { url: e.target.value })
                        }
                      />
                    </>
                  )}

                  {el.type === "earCoupon" && (
                    <>
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Kupon Başlığı"
                        value={el.title || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { title: e.target.value })
                        }
                      />
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Kupon Açıklaması"
                        value={el.description || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            description: e.target.value,
                          })
                        }
                      />
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Kupon Kodu"
                        value={el.couponCode || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            couponCode: e.target.value,
                          })
                        }
                      />
                    </>
                  )}

                  {el.type === "notificationItem" && (
                    <>
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Bildirim Başlığı (HTML desteklenir)"
                        value={el.title || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { title: e.target.value })
                        }
                      />
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Bağlantı (opsiyonel)"
                        value={el.url || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { url: e.target.value })
                        }
                      />
                    </>
                  )}

                  {el.type === "badgeItem" && (
                    <>
                      <input
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Badge Metni"
                        value={el.text || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, { text: e.target.value })
                        }
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          className="w-10 h-9 p-0 border rounded"
                          value={el.color || "#ff1744"}
                          onChange={(e) =>
                            handleElementUpdate(index, {
                              color: e.target.value,
                            })
                          }
                        />
                        <input
                          className="flex-1 px-3 py-2 border rounded-md"
                          value={el.color || "#ff1744"}
                          onChange={(e) =>
                            handleElementUpdate(index, {
                              color: e.target.value,
                            })
                          }
                        />
                      </div>
                      <select
                        className="w-full px-3 py-2 border rounded-md"
                        value={el.productId || ""}
                        onChange={(e) =>
                          handleElementUpdate(index, {
                            productId: Number(e.target.value),
                          })
                        }
                      >
                        <option value="">Bir ürün seçin</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            #{p.id} — {p.name}
                          </option>
                        ))}
                      </select>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky action bar */}
      <div className="sticky bottom-0 bg-white border-t px-5 py-3 flex items-center justify-between">
        <button
          onClick={() => {
            setLocalElements([]);
            onChange(selectedTarget, []);
          }}
          className="text-sm px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center gap-2"
        >
          <Trash2 size={16} /> Tümünü Temizle
        </button>
        <button
          onClick={() => onClose?.()}
          className="text-sm px-3 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
        >
          Kapat
        </button>
      </div>
    </aside>
  );
}
