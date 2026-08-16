import React, { useEffect, useState } from "react";
import "../Assets/CSS/Slider.css";

export default function Slider() {
  const images = [
    "https://www.boat-lifestyle.com/cdn/shop/files/IPL_DESKTOP_DARK_MODE_COLLECTION_BOATHEAD_e8f55902-d2d0-4569-972c-06e14e960ca1.png?v=1778134551",
    "https://www.boat-lifestyle.com/cdn/shop/files/Artboard_1_copy_e0763942-0222-4f16-8be5-4ca4462e8971.png?v=1779281016",
    "https://www.boat-lifestyle.com/cdn/shop/files/desktop_00552338-1c8e-46c0-a163-e01d6e389f2d.png?v=1770359681"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="slider">
      <img src={images[index]} alt="Banner" />
    </div>
  );
}