import '../styles/AboutPage.css';
import { useEffect } from "react";
import { Descr } from "../components/AboutPageInfo/Descr";
import { Videos } from "../components/AboutPageInfo/Videos";
import { Diagrams } from "../components/AboutPageInfo/Diagrams";

export function AboutPage() {

  useEffect(() => {
    window.scroll(0, 0);
  }, [])

  return (  
    <div className="AboutPage">
      <div className="Container">     
        <Descr />
        <Videos />
        <Diagrams />
      </div>
    </div>
    
  );
}
