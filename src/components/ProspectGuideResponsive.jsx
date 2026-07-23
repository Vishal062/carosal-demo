import { useState, useEffect } from "react";
import ProspectGuide from "./ProspectGuide";
import ProspectGuideMobile from "./ProspectGuideMobile";

const ProspectGuideResponsive = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      // Mobile version for screens between 344px and 991px
      setIsMobile(width >= 344 && width <= 991);
    };

    // Check on mount
    checkScreenSize();

    // Listen for resize events
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  return (
    <>
      {isMobile ? <ProspectGuideMobile /> : <ProspectGuide />}
    </>
  );
};

export default ProspectGuideResponsive;