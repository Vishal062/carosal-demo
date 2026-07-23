import React, { useState } from "react";
 
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
 
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "./ProspectGuide.css";
 
const guideDesk1 = "/images/guide-desk-image-1.png";
const guideDesk2 = "/images/guide-desk-image-2.png";
const guideDesk3 = "/images/guide-desk-image-3.png";
const guideDesk4 = "/images/guide-desk-image-4.png";
const guideDesk5 = "/images/guide-desk-image-5.png";

const guideDesk1Article = "/images/guide-desk-image-1-article.png"
const guideDesk2Article = "/images/guide-desk-image-2-article.png"
const guideDesk3Article = "/images/guide-desk-image-3-article.png"
const guideDesk4Article = "/images/guide-desk-image-4-article.png"
const guideDesk5Article = "/images/guide-desk-image-5-article.png"

const guideVideos = [
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "3:45 Min", img: guideDesk1 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "2:30 Min", img: guideDesk2 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "4:15 Min", img: guideDesk3 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "3:10 Min", img: guideDesk4 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "5:00 Min", img: guideDesk5 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "3:45 Min", img: guideDesk1 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "2:30 Min", img: guideDesk2 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "4:15 Min", img: guideDesk3 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "3:10 Min", img: guideDesk4 },
  { title: (
      <>
       How much should be your <br /> life cover?
      </>
    ), duration: "5:00 Min", img: guideDesk5 },
];
 
const guideArticles = [
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "5 Min Read",
    img: guideDesk1Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "4 Min Read",
    img: guideDesk2Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "6 Min Read",
    img: guideDesk3Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "3 Min Read",
    img: guideDesk4Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "5 Min Read",
    img: guideDesk5Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "5 Min Read",
    img: guideDesk1Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "4 Min Read",
    img: guideDesk2Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "6 Min Read",
    img: guideDesk3Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "3 Min Read",
    img: guideDesk4Article,
  },
  {
    title: (
      <>
        Is Life Insurance Good For <br /> You?
      </>
    ),
    duration: "5 Min Read",
    img: guideDesk5Article,
  },
];
 
const ProspectGuide = () => {
  const [activeTab, setActiveTab] = useState("videos");
  const currentData = activeTab === "videos" ? guideVideos : guideArticles;
 
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="relative">
        <div className="after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[linear-gradient(90deg,rgb(123_198_254/32%)_24%,rgb(183_204_219/70%)_50%,rgb(123_198_254/35%)_25%)]">
          <div className="flex items-center justify-between mb-3 pb-3">
            <h3 className="text-[16px] font-medium text-[#1E2938]">
              Your Insurance Guide
            </h3>
 
            <div className="flex items-center bg-white border border-[#E5E7EB] rounded-full">
              <button
                onClick={() => setActiveTab("videos")}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-all ${
                  activeTab === "videos" ? "bg-[#005DAC] text-white" : "text-[#5B6B7C]"
                }`}
              >
                Videos
              </button>
 
              <button
                onClick={() => setActiveTab("articles")}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-all ${
                  activeTab === "articles" ? "bg-[#005DAC] text-white" : "text-[#5B6B7C]"
                }`}
              >
                Articles
              </button>
            </div>
          </div>
        </div>
      </div>
 
      {/* Carousel */}
      <div className="carousel-wrapper">
          {/* Left Arrow */}
          <button
            className="guide-prev absolute left-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[linear-gradient(140.48deg,#F0F7FF_15.73%,#D6E8FD_86.57%)] border border-[#005DAC] shadow-[0px_4px_16px_rgba(64,64,64,0.08)] flex items-center justify-center transition  disabled:opacity-50"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="scale-x-[-1]">
              <path fillRule="evenodd" clipRule="evenodd" d="M8.46967 5.46967C8.17678 5.76256 8.17678 6.23744 8.46967 6.53033L13.9393 12L8.46967 17.4697C8.17678 17.7626 8.17678 18.2374 8.46967 18.5303C8.76256 18.8232 9.23744 18.8232 9.53033 18.5303L15.5303 12.5303C15.8232 12.2374 15.8232 11.7626 15.5303 11.4697L9.53033 5.46967C9.23744 5.17678 8.76256 5.17678 8.46967 5.46967Z" fill="#005DAC" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            className="guide-next absolute right-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[linear-gradient(140.48deg,#F0F7FF_15.73%,#D6E8FD_86.57%)] border border-[#005DAC] shadow-[0px_4px_16px_rgba(64,64,64,0.08)] flex items-center justify-center transition  disabled:opacity-50"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M8.46967 5.46967C8.17678 5.76256 8.17678 6.23744 8.46967 6.53033L13.9393 12L8.46967 17.4697C8.17678 17.7626 8.17678 18.2374 8.46967 18.5303C8.76256 18.8232 9.23744 18.8232 9.53033 18.5303L15.5303 12.5303C15.8232 12.2374 15.8232 11.7626 15.5303 11.4697L9.53033 5.46967C9.23744 5.17678 8.76256 5.17678 8.46967 5.46967Z" fill="#005DAC" />
            </svg>
          </button>

          <section className="carousel-3D-swiper-section">
            <Swiper
              modules={[Navigation, EffectCoverflow]}
              effect="coverflow"
              centeredSlides={true}
              loop={true}
              grabCursor={true}
              slidesPerView={3}
              spaceBetween={0}
              watchSlidesProgress={true}
              navigation={{
                prevEl: ".guide-prev",
                nextEl: ".guide-next",
              }}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 180,
                modifier: 1.4,
                // Swiper 14 applies coverflow `scale` more aggressively than the
                // demo's Swiper 4 (where scale 0.85 rendered near-full-size peeks).
                // scale 1.0 here reproduces the demo's 2-stacked-cards-per-side look.
                scale: 1.0,
                slideShadows: false,
              }}
              breakpoints={{
                0: { slidesPerView: 2 },
                768: { slidesPerView: 3 }
              }}
              className="carousel-3D-swiper"
            >
              {currentData.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="image-wrapper aspect-video">
                    <div className="video-container">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="aspect-video"
                      />
                      <div
                        className={
                          activeTab === "videos"
                            ? "video-overlay"
                            : "article-overlay"
                        }
                      ></div>
                      <div className="play-button">
                        <svg viewBox="0 0 68 48">
                          <path className="play-btn-bg" d="M66.52,7.74c-0.78-2.93-3.09-5.24-6.02-6.02C55.22,0.13,34,0.13,34,0.13s-21.22,0-26.5,1.59C4.57,2.5,2.26,4.81,1.48,7.74C0,13.01,0,24,0,24s0,10.99,1.48,16.26c0.78,2.93,3.09,5.24,6.02,6.02C12.78,47.87,34,47.87,34,47.87s21.22,0,26.5-1.59c2.93-0.78,5.24-3.09,6.02-6.02C68,34.99,68,24,68,24S68,13.01,66.52,7.74z" fill="#f00"></path>
                          <polygon points="27,34 45,24 27,14" fill="#fff"></polygon>
                        </svg>
                      </div>
                      <h4
                        className={`slide-title ${activeTab === "articles" ? "slide-title-fr-article" : ""}`}
                      >
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
      </div>
    </section>
  );
};
 
export default ProspectGuide;