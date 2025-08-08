import React, { useState } from "react";
import PopupAction from "./PopupAction";
import BannerAction from "./BannerAction";
import TargetCard from "./TargetCard";
import { BasicTargetsData } from "./BasicTargetsData";
import TargetMenu from "./TargetMenu";

const TargetActions = () => {
  const [selectedTarget, setSelectedTarget] = useState("popup");
  const [elements, setElements] = useState([]);
  const [showTarget, setShowTarget] = useState(false);

  const handleSelect = (e) => {
    setSelectedTarget(e.target.value);
  };

  const handleComplete = (targetType, selectedElements) => {
    setSelectedTarget(targetType);
    setElements(selectedElements);
    setShowTarget(true);
  };

  const showButton = elements.some((el) => el.type === "button");
  const showCoupon = elements.some((el) => el.type === "coupon");
  const showCounter = elements.some((el) => el.type === "timer");

  return (
    <div className="relative min-h-screen">
      {/* Sağdaki Menü Paneli */}
      {!showTarget && (
        <div className="fixed top-0 left-0 h-full w-72 bg-white border-r shadow-lg z-40">
          <TargetMenu onComplete={handleComplete} />
        </div>
      )}

      {/* İçerik Alanı */}
      <div className="ml-72 p-4">
        <div className="flex gap-4 mb-6">
          {BasicTargetsData.targetCards.map((card) => (
            <TargetCard
              key={card.value}
              targetCard={card}
              onSelect={handleSelect}
              isSelected={selectedTarget === card.value}
            />
          ))}
        </div>

        {/* Hedefler */}
        {showTarget && selectedTarget === "popup" && (
          <PopupAction
            show={true}
            showButton={showButton}
            showCoupon={showCoupon}
            showCountdown={showCounter}
          />
        )}

        {showTarget && selectedTarget === "banner" && <BannerAction />}
      </div>
    </div>
  );
};

export default TargetActions;
