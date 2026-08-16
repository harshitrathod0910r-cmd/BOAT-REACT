import React, { useEffect, useState } from "react";
import "../Assets/CSS/Slider1.css";
import ban1 from '../Assets/Images/corbanner.png'
import ban2 from '../Assets/Images/cor1banner.png'
import ban3 from '../Assets/Images/cor2banner.png'

export default function Slider1() {
  const images = [
    ban1,
    ban2,
    ban3,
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
      <img src={images[index]} alt="Banner" style={{height:"800px"}} />
    </div>
  );
}