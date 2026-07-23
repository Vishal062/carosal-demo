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
        <div className="after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[linear-gradient(90deg,rgb(123_198_254/32%)_24%,rgb(183_204_219/70%)_50%,rgb(123_198_254/35%)_25%)]">
          <div className="flex items-center justify-between mb-3 pb-3">
            <h3 className="text-[16px] font-medium text-white">
              Your Insurance Guide
            </h3>
 
            <div className="flex items-center bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-full">
              <button
                onClick={() => setActiveTab("videos")}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-all ${
                  activeTab === "videos" ? "bg-[#005DAC] text-white shadow-lg" : "text-slate-300 hover:text-white"
                }`}
              >
                Videos
              </button>
 
              <button
                onClick={() => setActiveTab("articles")}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-all ${
                  activeTab === "articles" ? "bg-[#005DAC] text-white shadow-lg" : "text-slate-300 hover:text-white"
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
            className="guide-prev absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-gradient-to-br from-slate-700/80 to-slate-800/80 backdrop-blur-sm border border-slate-600/50 shadow-[0px_8px_24px_rgba(0,0,0,0.3)] flex items-center justify-center transition-all hover:from-slate-600/90 hover:to-slate-700/90 hover:border-slate-500/60 hover:shadow-[0px_12px_32px_rgba(0,0,0,0.4)] disabled:opacity-50"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="scale-x-[-1]">
              <path fillRule="evenodd" clipRule="evenodd" d="M8.46967 5.46967C8.17678 5.76256 8.17678 6.23744 8.46967 6.53033L13.9393 12L8.46967 17.4697C8.17678 17.7626 8.17678 18.2374 8.46967 18.5303C8.76256 18.8232 9.23744 18.8232 9.53033 18.5303L15.5303 12.5303C15.8232 12.2374 15.8232 11.7626 15.5303 11.4697L9.53033 5.46967C9.23744 5.17678 8.76256 5.17678 8.46967 5.46967Z" fill="#ffffff" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            className="guide-next absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-gradient-to-br from-slate-700/80 to-slate-800/80 backdrop-blur-sm border border-slate-600/50 shadow-[0px_8px_24px_rgba(0,0,0,0.3)] flex items-center justify-center transition-all hover:from-slate-600/90 hover:to-slate-700/90 hover:border-slate-500/60 hover:shadow-[0px_12px_32px_rgba(0,0,0,0.4)] disabled:opacity-50"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M8.46967 5.46967C8.17678 5.76256 8.17678 6.23744 8.46967 6.53033L13.9393 12L8.46967 17.4697C8.17678 17.7626 8.17678 18.2374 8.46967 18.5303C8.76256 18.8232 9.23744 18.8232 9.53033 18.5303L15.5303 12.5303C15.8232 12.2374 15.8232 11.7626 15.5303 11.4697L9.53033 5.46967C9.23744 5.17678 8.76256 5.17678 8.46967 5.46967Z" fill="#ffffff" />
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
              spaceBetween={-50}
              watchSlidesProgress={true}
              navigation={{
                prevEl: ".guide-prev",
                nextEl: ".guide-next",
              }}
              coverflowEffect={{
                rotate: 15,
                stretch: 0,
                depth: 200,
                modifier: 1.5,
                scale: 0.85,
                slideShadows: true,
              }}
              breakpoints={{
                0: { 
                  slidesPerView: 1.5,
                  spaceBetween: -30,
                  coverflowEffect: {
                    rotate: 12,
                    depth: 150,
                    modifier: 1.2,
                    scale: 0.9,
                    slideShadows: true,
                  }
                },
                640: { 
                  slidesPerView: 2.2,
                  spaceBetween: -40,
                  coverflowEffect: {
                    rotate: 14,
                    depth: 180,
                    modifier: 1.3,
                    scale: 0.87,
                    slideShadows: true,
                  }
                },
                768: { 
                  slidesPerView: 3,
                  spaceBetween: -50,
                  coverflowEffect: {
                    rotate: 15,
                    depth: 200,
                    modifier: 1.5,
                    scale: 0.85,
                    slideShadows: true,
                  }
                }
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