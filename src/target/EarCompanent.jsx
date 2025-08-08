const EarComponent = ({ elements, onElementClick, onAddCoupon }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sideTextEl = elements.find((el) => el.type === "earSideText");
  const coupons = elements.filter((el) => el.type === "earCoupon");

  const copyToClipboard = (code) => {
    if (!code) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      alert("Kupon kodu kopyalandı!");
    }
  };

  return (
    <div
      id="vl-ear-container"
      style={{
        position: "fixed",
        right: 0,
        top: "25%",
        width: isOpen ? 340 : 40,
        height: 230,
        backgroundColor: isOpen ? "#dedfda" : "#0254cd",
        borderRadius: isOpen ? "5px 0 0 5px" : "5px",
        boxShadow: "0 0 10px rgba(0,0,0,0.15)",
        fontFamily: "'Roboto', sans-serif",
        display: "flex",
        flexDirection: "row",
        transition: "width 0.3s ease",
        overflow: "hidden",
        userSelect: "none",
        zIndex: 10000,
      }}
    >
      {/* Toggle */}
      <div
        style={{
          backgroundColor: "#0254cd",
          color: "white",
          width: 40,
          cursor: "pointer",
          writingMode: "vertical-lr",
          textAlign: "center",
          fontWeight: "700",
          fontSize: "0.85rem",
          padding: "5px 0",
          borderRadius: "5px 0 0 5px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          userSelect: "none",
          transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
          transition: "transform 0.3s",
        }}
        title={sideTextEl?.text || "Ali Sana Özel"}
        onClick={() => setIsOpen(!isOpen)}
      >
        {sideTextEl?.text || "Ali Sana Özel"}
      </div>

      {isOpen && (
        <div
          style={{
            flex: 1,
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            backgroundColor: "#dedfda",
            borderRadius: "0 5px 5px 0",
            boxSizing: "border-box",
            overflow: "hidden",
            textAlign: "center",
          }}
        >
          {coupons.length > 0 ? (
            <Swiper
              modules={[Navigation, Pagination]}
              loop={coupons.length > 1}
              navigation
              pagination={{ clickable: true }}
              style={{ height: 180 }}
            >
              {coupons.map((coupon) => (
                <SwiperSlide
                  key={coupon.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      textTransform: "uppercase",
                      marginBottom: 5,
                      color: "#0254cd",
                    }}
                  >
                    {coupon.title || "Customizable Title Text"}
                  </div>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      marginBottom: 10,
                      fontWeight: 500,
                      lineHeight: 1.3,
                      color: "#0254cd",
                    }}
                  >
                    {coupon.description || "Customizable Description text"}
                  </div>
                  <div
                    onClick={() => copyToClipboard(coupon.couponCode)}
                    title="Kupon kodunu kopyala"
                    style={{
                      border: "1.5px dashed #0254cd",
                      borderRadius: 5,
                      padding: "6px 20px",
                      fontWeight: "bold",
                      fontSize: "1.2rem",
                      cursor: "pointer",
                      userSelect: "all",
                      color: "#0254cd",
                      backgroundColor: "#e9effd",
                      marginBottom: 10,
                      width: "fit-content",
                    }}
                  >
                    {coupon.couponCode || "CUSTOM1"}
                  </div>
                  <button
                    onClick={() => copyToClipboard(coupon.couponCode)}
                    style={{
                      width: 120,
                      backgroundColor: "#0254cd",
                      color: "white",
                      fontWeight: "700",
                      borderRadius: 5,
                      padding: "8px 0",
                      cursor: "pointer",
                      border: "none",
                      userSelect: "none",
                    }}
                  >
                    KOPYALA
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div style={{ color: "#0254cd", fontWeight: 700 }}>
              Kupon bulunamadı.
            </div>
          )}

          {/* Yeni Kupon Ekle Butonu */}
          <button
            onClick={() => {
              if (onAddCoupon) onAddCoupon();
            }}
            style={{
              marginTop: 15,
              padding: "8px 0",
              backgroundColor: "#0254cd",
              color: "white",
              fontWeight: "700",
              borderRadius: 5,
              cursor: "pointer",
              border: "none",
              userSelect: "none",
            }}
          >
            Yeni Kupon Ekle
          </button>

          {/* Kapat */}
          <div
            onClick={() => setIsOpen(false)}
            style={{
              fontSize: "0.9rem",
              textAlign: "right",
              color: "#0254cd",
              cursor: "pointer",
              marginTop: 10,
              userSelect: "none",
            }}
          >
            Kapat
          </div>
        </div>
      )}
    </div>
  );
};
