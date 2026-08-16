import Slider from "../Components/Slider";
import Product from "../Components/Product";
import Featuredroduct from "../Components/Featuredproduct";
import Homeaudio from "../Components/Homeaudio";
import Banner from "../Components/Banner";
import Banner1 from "../Components/Banner1";

export default function Home() {
  return (
    <>
     
      <Slider />
      <Product />
      <Banner/>
      <Featuredroduct/>
      <Banner1/>
      <Homeaudio/>
     
    </>
  );
}