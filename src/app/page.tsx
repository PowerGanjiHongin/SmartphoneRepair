"use client";

import { useEffect, useState } from "react";
// 모든 components 경로를 uniform하게 맞춰줍니다!
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import Trust from "@/components/Trust";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Recipt from "@/components/Recipt";

interface PriceItem {
  src: string;
  alt: string;
  title: string;
}

const PRICE_IMAGES: PriceItem[] = [
  {
    src: "/images/price-screen.png",
    alt: "아이폰 액정 단가표",
    title: "아이폰 액정 단가표",
  },
  {
    src: "/images/price-parts.png",
    alt: "아이폰 배터리, 후면유리, 독커넥터 수리 단가표",
    title: "배터리 · 후면유리 · 충전단자 단가표",
  },
  {
    src: "/images/price-camera.png",
    alt: "아이폰 카메라 수리 단가표",
    title: "아이폰 카메라 수리 단가표",
  },
];

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<PriceItem | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  // 스크롤 리빌 애니메이션
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ESC 키로 확대 모달 닫기 및 배경 스크롤 방지
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
        setIsZoomed(false);
      }
    };

    if (selectedImage) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  const openModal = (item: PriceItem) => {
    setSelectedImage(item);
    setIsZoomed(false);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setIsZoomed(false);
  };

  return (
    <>
      <Hero />
      <Recipt />

      {/* 수리 단가표 섹션 (중앙 배치) */}
      <section className="w-full py-16 px-4 bg-[#0b131e] text-white flex flex-col items-center justify-center">
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
          <div className="text-center mb-10 reveal max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">
              투명한 아이폰 수리 단가표
            </h2>
            <p className="text-sm md:text-base text-slate-400 text-center">
              단가표를 클릭하시면 큰 화면으로 자세히 확인하실 수 있습니다.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 place-items-center reveal">
            {PRICE_IMAGES.map((item, idx) => (
              <div
                key={idx}
                onClick={() => openModal(item)}
                className="group relative w-full max-w-sm cursor-zoom-in overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/50 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-cyan-500/10"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto mx-auto object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {/* 호버 시 확대 안내 뱃지 */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end justify-center p-4">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/75 text-cyan-300 text-xs font-medium px-3.5 py-1.5 rounded-full backdrop-blur-sm border border-cyan-400/30">
                    🔍 클릭하여 크게 보기
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Location />
      <BrandStory />
      <Trust />
      <Reviews />

      {/* 이미지 확대 모달 (라이트박스 중앙 배치) */}
      {selectedImage && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
        >
          {/* 상단 컨트롤 바 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed top-4 right-4 z-50 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setIsZoomed((prev) => !prev)}
              className="px-4 py-2 rounded-full bg-slate-800/90 hover:bg-slate-700 text-white text-sm font-medium border border-slate-600 transition"
            >
              {isZoomed ? "화면 맞춤 (-)" : "원본 확대 (+)"}
            </button>
            <button
              type="button"
              onClick={closeModal}
              aria-label="닫기"
              className="w-10 h-10 rounded-full bg-slate-800/90 hover:bg-red-600 text-white text-lg font-bold border border-slate-600 flex items-center justify-center transition"
            >
              ✕
            </button>
          </div>

          {/* 확대 이미지 영역 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] max-w-[95vw] overflow-auto rounded-xl flex items-center justify-center ${
              isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              onClick={() => setIsZoomed((prev) => !prev)}
              className={`transition-all duration-200 mx-auto rounded-lg shadow-2xl ${
                isZoomed
                  ? "w-[900px] max-w-none h-auto"
                  : "max-h-[88vh] w-auto object-contain"
              }`}
            />
          </div>
        </div>
      )}
    </>
  );
}