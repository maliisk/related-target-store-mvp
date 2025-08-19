import React, { useMemo } from "react";
import { FaInfoCircle, FaTimes, FaQuestionCircle } from "react-icons/fa";
import { MdMenuOpen } from "react-icons/md";

const SECTION_COPY = {
  popup: {
    title: "Popup",
    desc: "Popup; kampanya, kupon ve sayaç gibi öğeleri tek bir modal içinde kullanıcıya gösterir. Görünürlük tetikleyicisi senin akışına bağlıdır.",
    items: [
      {
        key: "button",
        label: "Buton",
        help: "Ziyaretçiyi istediğin sayfaya yönlendirir.",
      },
      {
        key: "coupon",
        label: "Kupon",
        help: "Tıklanınca kupon kodu kopyalanır.",
      },
      {
        key: "timer",
        label: "Sayaç",
        help: "Sona kalan süre ile aciliyet hissi oluşturur.",
      },
    ],
  },
  banner: {
    title: "Banner",
    desc: "Banner; sayfa üstünde sabit bir alan. Popup içeriğiyle benzer tipte öğeler ekleyebilirsin.",
    items: [
      { key: "bannerButton", label: "Buton", help: "Harekete geçirici mesaj." },
      { key: "bannerCoupon", label: "Kupon", help: "Kopyalanabilir kupon." },
      { key: "bannerTimer", label: "Sayaç", help: "Geri sayım." },
    ],
  },
  ear: {
    title: "Ear (Kulakçık)",
    desc: "Kulakçık; sayfanın sağında dikey bir sekme. Açılınca başlık, açıklama ve kupon alanı gösterir.",
    items: [
      {
        key: "earSideText",
        label: "Side Text",
        help: "Sekme üzerindeki metin.",
      },
      { key: "earButton", label: "Buton", help: "Kulakçık içinde CTA." },
      {
        key: "earCoupon",
        label: "Kupon",
        help: "Başlık, açıklama, kod alanları.",
      },
    ],
  },
  notification: {
    title: "Notification",
    desc: "Navbar bölgesine kısa bildirimler ekle. Her satır bir bildirimdir; istersen link ekleyebilirsin.",
    items: [
      {
        key: "notificationItem",
        label: "Bildirim",
        help: "HTML başlık + opsiyonel link.",
      },
    ],
  },
  badge: {
    title: "Badge (Ürün Rozeti)",
    desc: "Ürün kartlarının üzerinde rozet gösterir. Rozeti bir ürünle eşleştirmen gerekir.",
    items: [
      { key: "badgeItem", label: "Badge", help: "Metin + renk + ürün seçimi." },
    ],
  },
};

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
      {children}
    </span>
  );
}

export default function DocumentSidebar({
  open,
  onToggle,
  selectedTarget,
  elements,
  products,
}) {
  const copy = SECTION_COPY[selectedTarget] ?? null;

  const stats = useMemo(() => {
    if (!selectedTarget) return null;
    const list =
      selectedTarget === "popup" || selectedTarget === "banner"
        ? elements.popup // popupElements’i veriyoruz; banner zaten içinden filtreleniyor
        : elements[selectedTarget] || [];

    const counts = {};
    (list || []).forEach((el) => {
      counts[el.type] = (counts[el.type] || 0) + 1;
    });
    return counts;
  }, [selectedTarget, elements]);

  return (
    <aside
      className={`fixed top-0 right-0 h-screen w-96 transition-transform duration-300 z-50 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="h-full bg-white shadow-lg border-l flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="flex items-center gap-2">
            <FaInfoCircle className="text-blue-600" />
            <h2 className="font-semibold">Doküman</h2>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!selectedTarget && (
            <div className="text-sm text-gray-600">
              <p className="mb-2">
                Soldan bir <b>Target</b> seçtiğinde bu alanda hedefin nasıl
                kullanıldığı, içerik tipleri ve ekleme/düzenleme adımları
                gösterilir.
              </p>
              <div className="mt-3 space-x-2">
                <Pill>Popup</Pill>
                <Pill>Banner</Pill>
                <Pill>Ear</Pill>
                <Pill>Notification</Pill>
                <Pill>Badge</Pill>
              </div>
            </div>
          )}

          {selectedTarget && copy && (
            <>
              <div>
                <h3 className="text-lg font-semibold">{copy.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{copy.desc}</p>
              </div>

              <div className="bg-gray-50 border rounded-md p-3">
                <h4 className="font-medium mb-2 text-sm">İçerik Tipleri</h4>
                <ul className="space-y-2">
                  {copy.items.map((it) => (
                    <li key={it.key} className="text-sm text-gray-700">
                      <div className="flex items-center gap-2">
                        <Pill>{it.label}</Pill>
                        {stats?.[it.key] > 0 && (
                          <span className="text-xs text-gray-500">
                            {stats[it.key]} adet eklendi
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 ml-1 mt-0.5">
                        {it.help}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rehber / Yol Haritası */}
              <div className="bg-white border rounded-md p-3">
                <h4 className="font-medium mb-2 text-sm flex items-center gap-2">
                  <FaQuestionCircle className="text-blue-600" />
                  Nasıl Kullanırım?
                </h4>
                {selectedTarget === "badge" ? (
                  <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                    <li>
                      Soldaki panelden <b>Badge</b> hedefini seç.
                    </li>
                    <li>
                      “İçerik Ekle” bölümünde <b>Badge</b> kutucuğunu aç.
                    </li>
                    <li>Rozet metni ve rengi gir.</li>
                    <li>Ürün dropdown’ından bir ürün seç.</li>
                    <li>
                      <b>Ekle</b> butonuna bas — rozet, seçilen ürün kartının
                      üzerinde görünür.
                    </li>
                  </ol>
                ) : selectedTarget === "ear" ? (
                  <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                    <li>
                      <b>Ear</b> hedefini seç.
                    </li>
                    <li>
                      Side Text / Buton / Kupon öğelerini açıp içeriklerini
                      doldur.
                    </li>
                    <li>
                      Kullanıcı kulakçığı tıklayınca kupon başlığı, açıklaması
                      ve kodu gösterilir.
                    </li>
                  </ol>
                ) : selectedTarget === "notification" ? (
                  <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                    <li>
                      <b>Notification</b> hedefini seç.
                    </li>
                    <li>
                      “Bildirim Ekle” ile başlık (HTML destekli) ve opsiyonel
                      link gir.
                    </li>
                    <li>
                      Birden çok satır ekleyebilirsin; sayaç otomatik
                      güncellenir.
                    </li>
                  </ol>
                ) : (
                  <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                    <li>Hedefi seç (Popup/Banner).</li>
                    <li>
                      Buton / Kupon / Sayaç öğelerini aktif edip verilerini gir.
                    </li>
                    <li>
                      Popup için modal, banner için sayfa üst şeridinde içerik
                      gösterilir.
                    </li>
                  </ol>
                )}
              </div>

              {/* Bağlamsal özet (Badge için ürün eşleşmeleri) */}
              {selectedTarget === "badge" &&
                (elements.badge?.length ?? 0) > 0 && (
                  <div className="bg-gray-50 border rounded-md p-3">
                    <h4 className="font-medium mb-2 text-sm">Aktif Rozetler</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {(elements.badge || [])
                        .filter((b) => b.type === "badgeItem")
                        .map((b) => {
                          const p = products.find(
                            (x) => x.id === Number(b.productId)
                          );
                          return (
                            <li
                              key={b.id}
                              className="flex items-center justify-between"
                            >
                              <span>
                                <b>{b.text}</b>{" "}
                                <span className="text-gray-500">
                                  —{" "}
                                  {p ? `#${p.id} ${p.name}` : "Ürün seçilmemiş"}
                                </span>
                              </span>
                              <span
                                className="inline-block w-4 h-4 rounded"
                                style={{
                                  backgroundColor: b.color || "#ff1744",
                                }}
                                title={b.color}
                              />
                            </li>
                          );
                        })}
                    </ul>
                  </div>
                )}
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
