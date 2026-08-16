import React, { useEffect, useRef } from "react";
import "../Assets/CSS/Giftingbanner.css";
import video from '../Assets/Images/giftbanner.mp4'

export default function Giftingbanner() {

  const control=useRef()

  useEffect(()=>{
        control.current.play()
    
  },[])
  return (
    <div className="banner-section">
      {/* <img src="https://www.boat-lifestyle.com/cdn/shop/files/gifting-banner-desk.png?v=1733997327" alt="Banner"  /> */}
      <video src={video}className="banner-img" ref={control} loop></video>
    </div>
  );
}
