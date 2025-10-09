import { Slider } from "../components/HomePageInfo/Slider";
import { Descr } from "../components/HomePageInfo/Descr";
import { Videos } from "../components/HomePageInfo/Videos";
import { Diagrams } from "../components/HomePageInfo/Diagrams";
import "../styles/HomePage.css";
import { useEffect } from "react";


export function HomePage() {
useEffect(() => {
      window.scroll(0, 0);
    }, [])
  
  return (
    <div className="HomePage">
      <div className="container">
        <Slider />
        <Descr />
        <Videos />
        <Diagrams />
      </div>
    </div>
  );
}