import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "./ProspectGuideMobile.css";

const guideDesk1 = "/images/guide-desk-image-1.png";
const guideDesk2 = "/images/guide-desk-image-2.png";
const guideDesk3 = "/images/guide-desk-image-3.png";
const guideDesk4 = "/images/guide-desk-image-4.png";
const guideDesk5 = "/images/guide-desk-image-5.png";

const guideDesk1Article = "/images/guide-desk-image-1-article.png";
const guideDesk2Article = "/images/guide-desk-image-2-article.png";
const guideDesk3Article = "/images/guide-desk-image-3-article.png";
const guideDesk4Article = "/images/guide-desk-image-4-article.png";
const guideDesk5Article = "/images/guide-desk-image-5-article.png";

const guideVideos = [
  { 
    id: 1,
    title: "How much should be your life cover?", 
    duration: "3:45 Min", 
    img: guideDesk1 
  },
  { 
    id: 2,
    title: "How much should be your life cover?", 
    duration: "2:30 Min", 
    img: guideDesk2 
  },
  { 
    id: 3,
    title: "How much should be your life cover?", 
    duration: "4:15 Min", 
    img: guideDesk3 
  },
  { 
    id: 4,
    title: "How much should be your life cover?", 
    duration: "3:10 Min", 
    img: guideDesk4 
  },
  { 
    id: 5,
    title: "How much should be your life cover?", 
    duration: "5:00 Min", 
    img: guideDesk5 
  },
];

const guideArticles = [
  {
    id: 1,
    title: "Is Life Insurance Good For You?",
    duration: "5 Min Read",
    img: guideDesk1Article,
  },
  {
    id: 2,
    title: "Is Life Insurance Good For You?",
    duration: "4 Min Read",
    img: guideDesk2Article,
  },
  {
    id: 3,
    title: "Is Life Insurance Good For You?",
    duration: "6 Min Read",
    img: guideDesk3Article,
  },
  {
    id: 4,
    title: "Is Life Insurance Good For You?",
    duration: "3 Min Read",
    img: guideDesk4Article,
  },
  {
    id: 5,
    title: "Is Life Insurance Good For You?",
    duration: "5 Min Read",
    img: guideDesk5Article,
  },
];

const ProspectGuideMobile = () => {
  const [activeTab, setActiveTab] = useState("videos");
  const [activeIndex, setActiveIndex] = useState(2);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const currentData = activeTab === "videos" ? guideVideos : guideArticles;

  // Handle Tab Switch
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveIndex(2); // Reset to center
  };

  // Swipe Handlers
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      // Move to next item, loop to beginning if at end
      setActiveIndex(prev => (prev + 1) % currentData.length);
    }
    if (isRightSwipe) {
      // Move to previous item, loop to end if at beginning
      setActiveIndex(prev => prev === 0 ? currentData.length - 1 : prev - 1);
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  const getCardPosition = (index) => {
    const totalItems = currentData.length;
    
    // Calculate relative position considering infinite loop
    const getRelativeIndex = (targetIndex) => {
      let diff = targetIndex - activeIndex;
      
      // Handle wrap around for shorter distance
      if (diff > totalItems / 2) {
        diff -= totalItems;
      } else if (diff < -totalItems / 2) {
        diff += totalItems;
      }
      
      return diff;
    };
    
    const relativePos = getRelativeIndex(index);
    
    if (relativePos === 0) return "active";
    if (relativePos === -1) return "left1";
    if (relativePos === -2) return "left2";
    if (relativePos === 1) return "right1";
    if (relativePos === 2) return "right2";
    return "hide";
  };

  return (
    <section className="mobile-guide-section">
      {/* Header */}
      <div className="mobile-guide-header">
        <div className="header-content">
          <h3 className="guide-title">
            Your Insurance Guide
          </h3>

          <div className="tab-switcher">
            <button
              onClick={() => handleTabChange("videos")}
              className={`tab-button ${activeTab === "videos" ? "active" : ""}`}
            >
              Videos
            </button>

            <button
              onClick={() => handleTabChange("articles")}
              className={`tab-button ${activeTab === "articles" ? "active" : ""}`}
            >
              Articles
            </button>
          </div>
        </div>
      </div>

      {/* Custom CSS 3D Carousel */}
      <div className="mobile-carousel-container">
        <div 
          className="custom-carousel"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {currentData.map((item, index) => {
            const position = getCardPosition(index);
            return (
              <div key={item.id} className={`custom-card ${position}`}>
                <img src={item.img} alt={item.title} />
                <div className={activeTab === "videos" ? "mobile-video-overlay" : "mobile-article-overlay"}></div>
                
                {position === "active" && (
                  <>
                    <div className="mobile-play-button">
                      <svg viewBox="0 0 68 48">
                        <path className="play-btn-bg" d="M66.52,7.74c-0.78-2.93-3.09-5.24-6.02-6.02C55.22,0.13,34,0.13,34,0.13s-21.22,0-26.5,1.59C4.57,2.5,2.26,4.81,1.48,7.74C0,13.01,0,24,0,24s0,10.99,1.48,16.26c0.78,2.93,3.09,5.24,6.02,6.02C12.78,47.87,34,47.87,34,47.87s21.22,0,26.5-1.59c2.93-0.78,5.24-3.09,6.02-6.02C68,34.99,68,24,68,24S68,13.01,66.52,7.74z" fill="#f00"/>
                        <polygon points="27,34 45,24 27,14" fill="#fff" />
                      </svg>
                    </div>
                    <h4 className={`mobile-slide-title ${activeTab === "articles" ? "mobile-slide-title-fr-article" : ""}`}>
                      {item.title}
                    </h4>
                  </>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Pagination dots */}
        <div className="custom-pagination">
          {currentData.map((_, idx) => (
            <span 
              key={idx} 
              className={idx === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(idx)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProspectGuideMobile;