import React, { useEffect, useState } from "react";
import "../Assets/CSS/Slider1.css";

export default function Slider1() {
  const images = [
    "https://www.boat-lifestyle.com/cdn/shop/files/banner_3_1.png?v=1711040655",
    "https://www.boat-lifestyle.com/cdn/shop/articles/BLOG4_fb485ac3-5b1f-4970-879d-cf283051cb1f_600x.png?v=1780386254",
    "https://www.boat-lifestyle.com/cdn/shop/files/banner_2_1.png?v=1711040655",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="slider1">
      <img src={images[index]} alt="Banner" style={{height:"700px"}} />
    </div>
  );
}